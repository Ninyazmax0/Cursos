# El lector: cuando algo falla, mira el arbol del programa y explica que esta pasando.
#
# Dos reglas:
#   1. Si no reconoce el patron, se calla.
#   2. Si es una sospecha y no una certeza, la prueba antes de decirla: cambia esa
#      linea por dentro, vuelve a pasar las pruebas y solo habla si mejoran.
#
# Nunca entrega el codigo corregido. Cuenta que pasa; arreglarlo es cosa del alumno.
import ast
import builtins
import copy
import difflib
import re
import time

ANTES_DE_RENDIRSE = 4.0   # segundos para probar sospechas
MAXIMO_PRUEBAS = 14       # sospechas que se llegan a ejecutar

FUNCIONES = (ast.FunctionDef, ast.AsyncFunctionDef)
BUCLES = (ast.For, ast.AsyncFor, ast.While)
MODULOS = {
    "math": "import math", "random": "import random", "json": "import json", "re": "import re",
    "os": "import os", "csv": "import csv", "shutil": "import shutil", "hashlib": "import hashlib",
    "Path": "from pathlib import Path", "datetime": "from datetime import datetime",
    "date": "from datetime import date", "timedelta": "from datetime import timedelta",
}
SIN_CAMBIAR_ORIGINAL = {"sort", "reverse", "shuffle", "append", "extend", "insert", "remove", "add", "update"}
DE_TEXTO = {"upper", "lower", "strip", "lstrip", "rstrip", "replace", "title", "capitalize"}
CAMBIAN = SIN_CAMBIAR_ORIGINAL | {"pop", "popitem", "discard", "clear", "popleft"}


def dicho(clave, titulo, texto, linea=None, comprobado=""):
    return {"clave": clave, "titulo": titulo, "texto": texto, "linea": linea, "comprobado": comprobado}


# ---------------------------------------------------------------- recorrer el arbol

def funciones(arbol):
    return [n for n in ast.walk(arbol) if isinstance(n, FUNCIONES)]


def propios(nodo):
    """Recorre el cuerpo de una funcion sin meterse en las funciones que tenga dentro."""
    pila = list(ast.iter_child_nodes(nodo))
    while pila:
        n = pila.pop()
        yield n
        if not isinstance(n, FUNCIONES + (ast.Lambda, ast.ClassDef)):
            pila.extend(ast.iter_child_nodes(n))


def nombres_creados(arbol):
    creados = set()
    for n in ast.walk(arbol):
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store):
            creados.add(n.id)
        elif isinstance(n, FUNCIONES + (ast.ClassDef,)):
            creados.add(n.name)
        elif isinstance(n, ast.arg):
            creados.add(n.arg)
        elif isinstance(n, ast.alias):
            creados.add((n.asname or n.name).split(".")[0])
        elif isinstance(n, ast.ExceptHandler) and n.name:
            creados.add(n.name)
    return creados


def llama_a(nodo):
    """Nombre de lo que se llama: f(...) o x.f(...)."""
    if not isinstance(nodo, ast.Call):
        return ""
    if isinstance(nodo.func, ast.Name):
        return nodo.func.id
    if isinstance(nodo.func, ast.Attribute):
        return nodo.func.attr
    return ""


def texto_de(nodo):
    try:
        return ast.unparse(nodo)
    except Exception:
        return ""


# ---------------------------------------------------------------- errores de escritura

def por_sintaxis(codigo, e):
    m, linea = (e.msg or ""), e.lineno
    lineas = codigo.split("\n")
    esta = lineas[linea - 1].strip() if linea and 0 < linea <= len(lineas) else ""

    def uno(titulo, texto):
        return [dicho("sintaxis", titulo, texto, linea)]

    if "expected ':'" in m:
        return uno("Falta un «:»", f"La línea {linea} abre un bloque y tiene que terminar en `:`. Así Python sabe que lo de abajo le pertenece.")
    cerrar = re.search(r"'(.)' was never closed", m)
    if cerrar:
        return uno("Quedó algo abierto", f"En la línea {linea} abriste `{cerrar.group(1)}` y nunca lo cerraste.")
    if re.search(r"unmatched '(.)'", m) or "does not match opening" in m:
        return uno("Los signos no hacen pareja", f"En la línea {linea} hay un paréntesis, corchete o llave que sobra o no es el que toca.")
    if "unterminated" in m and "string" in m:
        return uno("Las comillas no cierran", f"El texto que empieza en la línea {linea} abre comillas y no las cierra.")
    if "Maybe you meant '=='" in m or ("cannot assign to" in m and re.match(r"(if|elif|while)\b", esta)):
        return uno("«=» no pregunta", f"En la línea {linea} hay un `=` donde estás preguntando algo. `=` guarda un valor; `==` compara dos.")
    if "cannot assign to" in m:
        return uno("A la izquierda va un nombre", f"En `{esta}` se intenta guardar dentro de algo que no es un nombre. Lo que recibe va a la izquierda del `=`.")
    if "expected an indented block" in m:
        return uno("Falta la sangría", f"Lo que va dentro del bloque se escribe corrido hacia la derecha (4 espacios). Mira la línea {linea}.")
    if "unindent does not match" in m or "unexpected indent" in m:
        return uno("La sangría no cuadra", f"La línea {linea} no está alineada con ningún bloque de arriba. En Python los espacios del principio importan.")
    if "Missing parentheses in call to 'print'" in m:
        return uno("print lleva paréntesis", f"En la línea {linea}, lo que quieres mostrar va entre los paréntesis de print.")
    if "invalid decimal literal" in m:
        return uno("Un nombre no empieza con número", f"En la línea {linea} hay algo como `2cosas`. Los nombres empiezan con letra o guion bajo.")
    return []


# ---------------------------------------------------------------- errores al correr

def datos_del_error(resultado):
    """(nombre, mensaje, linea). Tambien los que reventaron dentro de las pruebas."""
    e = resultado.get("error")
    if e:
        return e.get("nombre", ""), e.get("mensaje", ""), e.get("linea")
    for p in resultado.get("pruebas", []):
        m = re.match(r"^(\w+Error): (.*)$", p.get("detail") or "", re.S)
        if not p.get("ok") and m:
            return m.group(1), m.group(2), None
    return "", "", None


def metodo_sin_self(arbol, nombre):
    for c in ast.walk(arbol):
        if isinstance(c, ast.ClassDef):
            for f in c.body:
                if isinstance(f, FUNCIONES) and f.name == nombre:
                    args = f.args.posonlyargs + f.args.args
                    estatico = any(texto_de(d) in ("staticmethod", "classmethod") for d in f.decorator_list)
                    if not estatico and (not args or args[0].arg != "self"):
                        return f
    return None


def usa_input(arbol):
    llamadas = {llama_a(n) for n in ast.walk(arbol) if isinstance(n, ast.Call)}
    return "input" in llamadas and not ({"int", "float"} & llamadas)


def bucle_sin_salida(arbol):
    for w in ast.walk(arbol):
        if isinstance(w, ast.While):
            dentro = [n for s in w.body for n in ast.walk(s)]
            if any(isinstance(n, (ast.Break, ast.Return, ast.Raise)) for n in dentro):
                continue
            if isinstance(w.test, ast.Constant) and w.test.value:
                return dicho("bucle", "El bucle no tiene salida", "`while True` solo termina con un `break`, y dentro no hay ninguno.", w.lineno)
            llamadas = {llama_a(n) for n in ast.walk(w.test) if isinstance(n, ast.Call)}
            if llamadas - {"len"}:
                continue
            vigiladas = {n.id for n in ast.walk(w.test) if isinstance(n, ast.Name)} - llamadas
            if not vigiladas:
                continue
            cambia = False
            for n in dentro:
                if isinstance(n, ast.Name) and isinstance(n.ctx, (ast.Store, ast.Del)) and n.id in vigiladas:
                    cambia = True
                if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr in CAMBIAN:
                    cambia = cambia or bool(vigiladas & {x.id for x in ast.walk(n.func.value) if isinstance(x, ast.Name)})
                if isinstance(n, (ast.Subscript, ast.Attribute)) and isinstance(n.ctx, (ast.Store, ast.Del)):
                    cambia = cambia or bool(vigiladas & {x.id for x in ast.walk(n) if isinstance(x, ast.Name)})
                if isinstance(n, ast.Call) and isinstance(n.func, ast.Name):
                    cambia = cambia or n.func.id in {f.name for f in funciones(arbol)}
            if not cambia:
                cuales = " ni ".join(f"`{v}`" for v in sorted(vigiladas))
                return dicho("bucle", "La condición nunca cambia", f"El `while` pregunta por {cuales}, y dentro del bucle no cambia. Si la respuesta empieza siendo sí, sigue siendo sí para siempre.", w.lineno)
        if isinstance(w, ast.For) and isinstance(w.iter, ast.Name):
            for n in (x for s in w.body for x in ast.walk(s)):
                if llama_a(n) == "append" and isinstance(n.func, ast.Attribute) and isinstance(n.func.value, ast.Name) and n.func.value.id == w.iter.id:
                    return dicho("bucle", "La lista crece mientras la recorres", f"Recorres `{w.iter.id}` y a la vez le agregas cosas: nunca llegas al final.", n.lineno)
    return None


def por_error(arbol, resultado):
    nombre, mensaje, linea = datos_del_error(resultado)
    if not nombre:
        return []
    creados = nombres_creados(arbol)

    def uno(clave, titulo, texto, donde=linea):
        return [dicho(clave, titulo, texto, donde)]

    if nombre == "NameError":
        m = re.search(r"name '(\w+)' is not defined", mensaje)
        if not m:
            return []
        falta = m.group(1)
        if falta in MODULOS and falta not in creados:
            return uno("import", f"Falta traer «{falta}»", f"`{falta}` no viene puesto: hay que pedirlo arriba con `{MODULOS[falta]}`.")
        for f in funciones(arbol):
            suyos = {n.id for n in propios(f) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
            fuera = any(isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store) and n.id == falta for n in propios(arbol))
            if falta in suyos and not fuera:
                return uno("alcance", f"«{falta}» vive dentro de {f.name}()", f"Lo que se crea dentro de una función desaparece al terminarla. Si fuera necesitas `{falta}`, la función tiene que entregarlo con `return`.")
        parecido = difflib.get_close_matches(falta, sorted(creados - {falta}), 1, 0.75)
        if parecido:
            return uno("parecido", "Dos nombres casi iguales", f"Escribiste `{falta}`, pero lo que creaste se llama `{parecido[0]}`. Para Python son dos cosas distintas.")
        if falta in creados:
            return uno("antes", f"«{falta}» todavía no existía", f"Usas `{falta}` antes de crearlo. Python lee de arriba hacia abajo.")
        return []

    if nombre == "UnboundLocalError":
        m = re.search(r"variable '(\w+)'", mensaje)
        if m:
            v = m.group(1)
            return uno("local", f"«{v}» se volvió local", f"Como dentro de la función le asignas algo a `{v}`, Python la trata como propia de la función, y ahí todavía está vacía. Recíbela como parámetro y entrega el resultado.")

    if nombre == "TypeError":
        mezcla = re.search(r"concatenate str \(not \"(\w+)\"\)", mensaje) or re.search(r"(?:for \S+|between instances of) *:? *'(int|float)' and '(str)'", mensaje) or re.search(r"(?:for \S+|between instances of) *:? *'(str)' and '(int|float)'", mensaje)
        if mezcla:
            if usa_input(arbol):
                return uno("texto", "input() siempre entrega texto", "Aunque se escriban números, `input()` devuelve letras. Antes de hacer cuentas o comparar, conviértelo con `int()` o `float()`.")
            return uno("texto", "Texto mezclado con número", "Python no adivina si quieres juntar letras o sumar cantidades. Para un mensaje usa `f\"...{numero}\"`; para sumar, convierte el texto con `int()`.")
        m = re.search(r"(\w+)\(\) takes (?:from \d+ to )?(\d+) positional arguments? but (\d+)", mensaje)
        if m:
            f, pide, llegan = m.group(1).split(".")[-1], int(m.group(2)), int(m.group(3))
            nodo = metodo_sin_self(arbol, f)
            if nodo:
                return uno("self", f"A «{f}» le falta self", f"Cuando llamas un método, Python le pasa el propio objeto como primer dato. Como `{f}` no tiene `self`, le sobra uno.", nodo.lineno)
            return uno("args", f"«{f}» recibe datos de más", f"`{f}` está preparada para {pide} y le llegan {llegan}. Compara lo que pusiste entre paréntesis con lo que pide el enunciado.")
        m = re.search(r"(\w+)\(\) missing (\d+) required", mensaje)
        if m:
            return uno("args", f"A «{m.group(1)}» le faltan datos", f"`{m.group(1)}` pide más datos de los que le llegan. Compara sus parámetros con lo que pide el enunciado.")
        m = re.search(r"'(\w+)' object is not callable", mensaje)
        if m:
            tapadas = sorted(n for n in creados if n in dir(builtins) and not n.startswith("_"))
            if tapadas:
                t = tapadas[0]
                return uno("tapada", f"Tapaste la función {t}()", f"Llamaste `{t}` a algo tuyo, y desde ahí `{t}` ya no es la función de Python. Ponle otro nombre.")
        if "'int' object is not iterable" in mensaje:
            return uno("rango", "Un número no se recorre", "Para repetir algo N veces no se recorre el número: se recorre `range(N)`.")

    if nombre == "IndexError":
        for n in ast.walk(arbol):
            if isinstance(n, ast.Subscript) and llama_a(n.slice) == "len" and n.slice.args and texto_de(n.slice.args[0]) == texto_de(n.value):
                s = texto_de(n.value)
                return uno("indice", "La última posición es len - 1", f"`{s}[len({s})]` pide una posición después de la última: las posiciones empiezan en 0.", n.lineno)
            if llama_a(n) == "range" and len(n.args) == 1 and isinstance(n.args[0], ast.BinOp) and isinstance(n.args[0].op, ast.Add) and llama_a(n.args[0].left) == "len":
                return uno("indice", "range da una vuelta de más", "`range(len(...) + 1)` llega hasta una posición que no existe.", n.lineno)
        if linea:
            return uno("indice", "Esa posición no existe", f"En la línea {linea} pides un elemento que la lista no tiene. La primera posición es 0 y la última es `len(lista) - 1`.")

    if nombre == "KeyError":
        llave = mensaje.strip().strip("'\"")
        literales = {k.value for d in ast.walk(arbol) if isinstance(d, ast.Dict) for k in d.keys if isinstance(k, ast.Constant) and isinstance(k.value, str)}
        parecido = difflib.get_close_matches(llave, sorted(literales - {llave}), 1, 0.6)
        if parecido:
            return uno("llave", "La llave se escribe distinto", f"Buscas `'{llave}'` y la llave que guardaste es `'{parecido[0]}'`. Las mayúsculas cuentan.")
        if llave:
            return uno("llave", f"No existe la llave «{llave}»", "Si una llave puede faltar, `diccionario.get(llave, valor)` devuelve ese valor en vez de romper el programa.")

    if nombre == "AttributeError":
        m = re.search(r"'(\w+)' object has no attribute '(\w+)'", mensaje)
        if m and m.group(1) != "NoneType":
            tipo, attr = m.group(1), m.group(2)
            clase = getattr(builtins, tipo, None)
            nombres = {"str": "Los textos", "list": "Las listas", "dict": "Los diccionarios", "int": "Los números", "tuple": "Las tuplas", "set": "Los conjuntos"}
            if clase and tipo in nombres:
                if tipo == "str" and attr in ("append", "pop", "sort", "extend"):
                    return uno("tipo", "Es un texto, no una lista", f"`.{attr}()` es de las listas, y aquí tienes un texto. Revisa de dónde salió ese valor.")
                parecido = difflib.get_close_matches(attr, [x for x in dir(clase) if not x.startswith("_")], 1, 0.6)
                if parecido:
                    return uno("metodo", f"«{attr}» no existe", f"{nombres[tipo]} no tienen `.{attr}()`. ¿Querías `.{parecido[0]}()`? Las IA se inventan nombres así a menudo.")

    if nombre == "RecursionError":
        for f in funciones(arbol):
            if any(llama_a(n) == f.name for n in propios(f)) and not any(isinstance(n, (ast.If, ast.IfExp, ast.While, ast.For)) for n in propios(f)):
                return uno("base", "Falta cuándo detenerse", f"`{f.name}` se llama a sí misma y nada la frena. Necesita un caso en el que responda sin volver a llamarse.", f.lineno)

    if nombre == "TimeoutError":
        h = bucle_sin_salida(arbol)
        return [h] if h else []

    if nombre == "ZeroDivisionError":
        for n in ast.walk(arbol):
            if isinstance(n, ast.BinOp) and isinstance(n.op, (ast.Div, ast.FloorDiv, ast.Mod)) and llama_a(n.right) == "len":
                return uno("cero", "Una lista vacía mide 0", f"`{texto_de(n)}` divide entre el tamaño, y con nada dentro ese tamaño es cero. Atiende ese caso antes de dividir.", n.lineno)

    if nombre == "FileNotFoundError":
        hace = {llama_a(n) for n in ast.walk(arbol) if isinstance(n, ast.Call)}
        if hace & {"rename", "replace", "move", "copy", "copy2", "write_text", "write_bytes"} and not hace & {"mkdir", "makedirs"}:
            return uno("carpeta", "La carpeta de destino no existe", "Para mover o escribir algo dentro de una carpeta, primero tiene que existir: créala con `mkdir(exist_ok=True)`.")
    return []


# ---------------------------------------------------------------- nombres que piden las pruebas

def por_nombre(arbol, pruebas):
    pedidos = []
    for m in re.finditer(r"(?:locals|globals)\(\)\.get\(\s*['\"](\w+)['\"]", pruebas or ""):
        if not m.group(1).startswith("_") and m.group(1) not in pedidos:
            pedidos.append(m.group(1))
    creados = {n.id for n in propios(arbol) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
    creados |= {n.name for n in propios(arbol) if isinstance(n, FUNCIONES + (ast.ClassDef,))}
    for p in pedidos:
        if p in creados:
            continue
        otros = sorted(creados - set(pedidos))
        parecido = [o for o in otros if o.lower().replace("_", "") == p.lower().replace("_", "")] or difflib.get_close_matches(p, otros, 1, 0.8)
        if parecido:
            linea = next((n.lineno for n in ast.walk(arbol) if getattr(n, "name", getattr(n, "id", None)) == parecido[0]), None)
            return [dicho("nombre", "El nombre no coincide", f"Las pruebas buscan `{p}` y tú escribiste `{parecido[0]}`. Tiene que ser letra por letra.", linea)]
    return []


# ---------------------------------------------------------------- cosas seguras, sin ejecutar nada

def seguros(arbol):
    halla = []
    nombres_f = {f.name for f in funciones(arbol)}
    for n in ast.walk(arbol):
        if isinstance(n, ast.Assign) and isinstance(n.value, ast.Call) and isinstance(n.value.func, ast.Attribute):
            met = n.value.func.attr
            quien = n.value.func.value
            if met in SIN_CAMBIAR_ORIGINAL and isinstance(quien, ast.Name) and met != "remove":
                destino = texto_de(n.targets[0])
                halla.append(dicho("vacio", f"{met}() no entrega nada", f"`.{met}()` cambia `{quien.id}` ahí mismo y devuelve `None`. Por eso en `{destino}` queda la nada.", n.lineno))
        if isinstance(n, ast.Expr):
            v = n.value
            if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and v.func.attr in DE_TEXTO and not (v.func.attr == "replace" and len(v.args) < 2):
                halla.append(dicho("texto-nuevo", "El cambio se pierde", f"Un texto no se modifica: `.{v.func.attr}()` entrega uno nuevo. Esa línea lo crea y no lo guarda en ningún sitio.", n.lineno))
            elif isinstance(v, ast.Compare) and len(v.ops) == 1 and isinstance(v.ops[0], ast.Eq):
                halla.append(dicho("compara", "Esa línea solo compara", f"`{texto_de(v)}` pregunta si son iguales y tira la respuesta. Para guardar un valor es un solo `=`.", n.lineno))
            elif isinstance(v, ast.Name) and v.id in nombres_f:
                halla.append(dicho("sin-llamar", "Falta llamar la función", f"Escribir `{v.id}` solo la nombra. Para que haga su trabajo: `{v.id}()`.", n.lineno))
    for f in funciones(arbol):
        defectos = f.args.defaults
        con = (f.args.posonlyargs + f.args.args)[len(f.args.posonlyargs + f.args.args) - len(defectos):]
        for arg, d in zip(con, defectos):
            if isinstance(d, (ast.List, ast.Dict, ast.Set)) and any(llama_a(x) in CAMBIAN and isinstance(x.func, ast.Attribute) and texto_de(x.func.value) == arg.arg for x in propios(f) if isinstance(x, ast.Call)):
                halla.append(dicho("compartida", "La lista se comparte", f"El valor por defecto de `{arg.arg}` se crea una sola vez: todas las llamadas usan la misma. Usa `None` y créala dentro.", f.lineno))
    return halla


# ---------------------------------------------------------------- sospechas que se prueban

def numerados(arbol):
    for i, n in enumerate(ast.walk(arbol)):
        n._n = i
    return arbol


def cambiado(arbol, numero, hacer):
    """Copia del arbol con `hacer(nodo)` aplicado al nodo numero `numero`."""
    nuevo = copy.deepcopy(arbol)
    for n in ast.walk(nuevo):
        if getattr(n, "_n", None) == numero:
            hacer(n)
            break
    return ast.unparse(ast.fix_missing_locations(nuevo))


def devuelve_algo(f):
    return any(isinstance(n, ast.Return) and n.value is not None or isinstance(n, (ast.Yield, ast.YieldFrom)) for n in propios(f))


def bloques(nodo):
    for campo in ("body", "orelse", "finalbody"):
        lista = getattr(nodo, campo, None)
        if isinstance(lista, list) and lista and isinstance(lista[0], ast.stmt):
            yield campo, lista


def sospechas(arbol):
    """Cada una: (fuerte, dicho, codigo_de_prueba). Fuerte = basta con que mejore algo."""
    for f in funciones(arbol):
        if f.name.startswith("__") or devuelve_algo(f):
            continue
        prints = [n for n in propios(f) if isinstance(n, ast.Expr) and llama_a(n.value) == "print" and len(n.value.args) == 1]
        if prints:
            def poner(nodo):
                for x in list(propios(nodo)) + [nodo]:
                    for campo, lista in bloques(x):
                        setattr(x, campo, [ast.Return(value=s.value.args[0]) if isinstance(s, ast.Expr) and llama_a(s.value) == "print" and len(s.value.args) == 1 else s for s in lista])
            yield True, dicho("print", "Mostrar no es entregar", f"`{f.name}()` **enseña** el resultado con `print`, pero no lo **entrega**: quien la llama recibe `None`. Para entregar un valor existe `return`.", prints[-1].lineno), cambiado(arbol, f._n, poner)
        else:
            guardados = [s for s in ast.walk(f) if isinstance(s, (ast.Assign, ast.AugAssign)) and isinstance(getattr(s, "target", None) or s.targets[0], ast.Name)]
            if guardados:
                ultimo = max(guardados, key=lambda s: s.lineno)
                v = (getattr(ultimo, "target", None) or ultimo.targets[0]).id
                primero = min(guardados, key=lambda s: s.col_offset)
                v2 = (getattr(primero, "target", None) or primero.targets[0]).id
                for cual in dict.fromkeys([v, v2]):
                    yield True, dicho("sin-return", "Calcula y no entrega", f"`{f.name}()` hace la cuenta y la guarda en `{cual}`, pero al terminar no la entrega: falta un `return`.", f.lineno), cambiado(arbol, f._n, lambda nodo, c=cual: nodo.body.append(ast.Return(value=ast.Name(id=c, ctx=ast.Load()))))

    for nodo in ast.walk(arbol):
        for campo, lista in bloques(nodo):
            for k, bucle in enumerate(lista):
                if not isinstance(bucle, BUCLES):
                    continue
                num = nodo._n
                ultimo = bucle.body[-1]
                if isinstance(ultimo, ast.Return) and len(bucle.body) > 1:
                    def sacar(x, c=campo, i=k):
                        b = getattr(x, c)[i]
                        getattr(x, c).insert(i + 1, b.body.pop())
                    yield True, dicho("sale-pronto", "Se va en la primera vuelta", "Ese `return` está **dentro** del bucle: la función termina ahí y no mira lo demás.", ultimo.lineno), cambiado(arbol, num, sacar)
                if isinstance(ultimo, ast.If) and ultimo.orelse and isinstance(ultimo.orelse[-1], ast.Return) and isinstance(ultimo.body[-1], ast.Return):
                    def sacar_else(x, c=campo, i=k):
                        si = getattr(x, c)[i].body[-1]
                        fin = si.orelse.pop()
                        getattr(x, c).insert(i + 1, fin)
                    yield True, dicho("sale-pronto", "Decide con el primero", "Con ese `else`, la función responde según el **primer** elemento y nunca llega a mirar el resto.", ultimo.orelse[-1].lineno), cambiado(arbol, num, sacar_else)
                iniciados = {s.targets[0].id for s in lista[:k] if isinstance(s, ast.Assign) and isinstance(s.targets[0], ast.Name)}
                for j, s in enumerate(bucle.body):
                    if not (isinstance(s, ast.Assign) and len(s.targets) == 1 and isinstance(s.targets[0], ast.Name)):
                        continue
                    v = s.targets[0].id
                    vacio = isinstance(s.value, ast.Constant) and s.value.value in (0, "") or isinstance(s.value, (ast.List, ast.Dict)) and not (getattr(s.value, "elts", None) or getattr(s.value, "keys", None))
                    if vacio and len(bucle.body) > 1:
                        def antes(x, c=campo, i=k, h=j):
                            getattr(x, c).insert(i, getattr(x, c)[i].body.pop(h))
                        yield True, dicho("reinicia", "Se borra en cada vuelta", f"`{texto_de(s)}` está dentro del bucle, así que `{v}` empieza de cero una y otra vez.", s.lineno), cambiado(arbol, num, antes)
                    elif v in iniciados and not any(isinstance(x, ast.Name) and x.id == v for x in ast.walk(s.value)):
                        def sumar(x, c=campo, i=k, h=j):
                            b = getattr(x, c)[i]
                            viejo = b.body[h]
                            b.body[h] = ast.AugAssign(target=viejo.targets[0], op=ast.Add(), value=viejo.value)
                        yield True, dicho("pisa", "Reemplaza en vez de sumar", f"`{texto_de(s)}` **cambia** lo que había en `{v}`. Al final del bucle solo queda lo de la última vuelta.", s.lineno), cambiado(arbol, num, sumar)

    bajadas = {id(n.value) for n in ast.walk(arbol) if isinstance(n, ast.Attribute) and n.attr in ("lower", "casefold", "upper")}
    for n in ast.walk(arbol):
        if isinstance(n, ast.Attribute) and n.attr == "suffix" and id(n) not in bajadas:
            yield False, dicho("mayusculas", "La extensión puede venir en mayúsculas", "Para Python, `.JPG` y `.jpg` son dos textos distintos. ¿Qué pasa con una foto cuya extensión viene en mayúsculas?", n.lineno), cambiado(arbol, n._n, lambda x: setattr(x, "attr", "suffix.lower()"))
        if isinstance(n, ast.Compare) and len(n.ops) == 1 and isinstance(n.ops[0], ast.In) and not any(llama_a(x) in ("lower", "casefold", "upper") for x in (n.left, n.comparators[0])):
            def bajar(x):
                igualar = lambda v: ast.Call(func=ast.Attribute(value=v, attr="lower", ctx=ast.Load()), args=[], keywords=[])
                x.left, x.comparators = igualar(x.left), [igualar(x.comparators[0])]
            yield False, dicho("mayusculas", "Las mayúsculas cuentan", f"`{texto_de(n)}` distingue mayúsculas de minúsculas. ¿Debería encontrar «Bucle» cuando se busca «bucle»?", n.lineno), cambiado(arbol, n._n, bajar)
        if isinstance(n, ast.Compare) and len(n.ops) == 1:
            otro = {ast.Lt: ast.LtE, ast.LtE: ast.Lt, ast.Gt: ast.GtE, ast.GtE: ast.Gt}.get(type(n.ops[0]))
            if otro:
                yield False, dicho("borde", "Mira el borde exacto", f"En `{texto_de(n)}`: ¿qué debe pasar cuando los dos valores son **exactamente iguales**?", n.lineno), cambiado(arbol, n._n, lambda x, o=otro: x.ops.__setitem__(0, o()))
        if llama_a(n) == "range" and n.args:
            fin = 0 if len(n.args) == 1 else 1
            for delta in (1, -1):
                def mover(x, i=fin, d=delta):
                    x.args[i] = ast.BinOp(left=x.args[i], op=ast.Add() if d > 0 else ast.Sub(), right=ast.Constant(value=1))
                yield False, dicho("range", "range se detiene antes", f"`{texto_de(n)}` llega hasta justo **antes** del último número. Revisa dónde debe parar.", n.lineno), cambiado(arbol, n._n, mover)
            if len(n.args) >= 2 and isinstance(n.args[0], ast.Constant) and n.args[0].value == 1:
                yield False, dicho("range", "Te saltas el primero", "Las posiciones empiezan en **0**: con `range(1, ...)` la primera nunca se mira.", n.lineno), cambiado(arbol, n._n, lambda x: x.args.__setitem__(0, ast.Constant(value=0)))
        de_rutas = lambda x: llama_a(x) == "Path" or isinstance(x, ast.JoinedStr) or isinstance(x, ast.Constant) and isinstance(x.value, str)
        if isinstance(n, ast.BinOp) and isinstance(n.op, ast.Div) and not (de_rutas(n.left) or de_rutas(n.right)):
            yield False, dicho("division", "«/» siempre da decimales", "`7 / 2` es `3.5` y `6 / 2` es `3.0`. Si necesitas un entero, la división es `//`.", n.lineno), cambiado(arbol, n._n, lambda x: setattr(x, "op", ast.FloorDiv()))


def puntos(r):
    return sum(1 for p in r.get("pruebas", []) if p.get("ok"))


def comprobar_sospechas(arbol, resultado, correr):
    base = puntos(resultado)
    inicio, gastadas, vistos = time.monotonic(), 0, set()
    for fuerte, hallazgo, codigo in sospechas(arbol):
        if gastadas >= MAXIMO_PRUEBAS or time.monotonic() - inicio > ANTES_DE_RENDIRSE:
            break
        if hallazgo["clave"] in vistos:
            continue
        gastadas += 1
        r = correr(codigo)
        if r.get("error"):
            continue
        nuevos = puntos(r)
        todas = nuevos == len(r.get("pruebas", [])) and nuevos > 0
        sirve = todas or (fuerte and (nuevos > base or (resultado.get("error") and nuevos > 0)))
        if sirve:
            vistos.add(hallazgo["clave"])
            cuantas = len(r.get("pruebas", []))
            hallazgo["comprobado"] = f"Lo probé: cambiando solo eso, {'pasan todas las pruebas' if todas else f'pasan {nuevos} de {cuantas} pruebas en vez de {base}'}."
            yield hallazgo
            if todas:
                return


# ---------------------------------------------------------------- entrada

def leer(codigo, resultado, pruebas="", correr=None):
    malas = [p for p in resultado.get("pruebas", []) if not p.get("ok")]
    if not resultado.get("error") and not malas:
        return []
    try:
        arbol = numerados(ast.parse(codigo))
    except SyntaxError as e:
        return por_sintaxis(codigo, e)
    if not codigo.strip():
        return []

    halla = por_error(arbol, resultado)
    if malas:
        halla += por_nombre(arbol, pruebas)
    halla += seguros(arbol)
    nombre = datos_del_error(resultado)[0]
    if not halla and correr and pruebas.strip() and nombre != "TimeoutError":
        halla += list(comprobar_sospechas(arbol, resultado, correr))

    vistos, unicos = set(), []
    for h in halla:
        if h["clave"] not in vistos:
            vistos.add(h["clave"])
            unicos.append(h)
    return unicos[:2]
