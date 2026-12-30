import { T, M, E, R, A, Q } from './formato.js';

export default {
  'D-01': [
    Q('Cuando un archivo crece, se parte en **módulos**.', '¿Qué es una señal de que hay que partir?', ['Cuesta encontrar las cosas', 'Tiene comentarios'], 0, 'Un archivo, un tema.'),
    M('Importar enlaza con lo que otro archivo definió.', 'with open("calculos.py", "w") as f:\n    f.write("def sumar(a, b):\\n    return a + b\\n")\n\nimport calculos\nfrom calculos import sumar\nprint(calculos.sumar(2, 3))\nprint(sumar(10, 5))', 'Suma otros dos números.', ['sumar(10, 5)', 'sumar(100, 250)'])
  ],
  'D-02': [
    Q('La **API pública** es lo que otros deben usar. Lo demás es cocina interna.', 'Un nombre que empieza con `_` significa…', ['«No lo uses desde fuera»', '«Es importante»'], 0, 'Es un acuerdo entre programadores.'),
    M('Una función interna y otra pública que la usa.', 'def _limpiar(t):\n    return t.strip().lower()\n\ndef contar(texto):\n    return len(_limpiar(texto).split())\n\nprint(contar("  Hola mundo cruel  "))', 'Cuenta las palabras de tu propia frase.', ['"  Hola mundo cruel  "', '"hoy aprendí a leer código ajeno"'])
  ],
  'D-03': [
    Q('Un **paquete** es una carpeta de módulos.', '¿Qué archivo marca la carpeta como paquete?', ['`__init__.py`', '`main.txt`'], 0, 'Puede estar vacío.'),
    E('Se importa con `from carpeta import modulo`.', 'from pathlib import Path\nPath("inventario").mkdir()\nPath("inventario/__init__.py").write_text("")\nPath("inventario/producto.py").write_text("nombre = \'pan\'\\nstock = 4\\n")\n\nfrom inventario import producto\nprint(producto.nombre)', 'Muestra también el `stock`.', '+print(producto.stock)', { prueba: '+4' })
  ],
  'D-04': [
    Q('**Absoluto**: desde la raíz del proyecto. **Relativo**: con un punto.', '`from . import ayuda` busca…', ['En el mismo paquete', 'En internet'], 0, 'El punto es «aquí».'),
    Q('Lo absoluto se lee mejor y falla menos al mover cosas.', 'En un proyecto nuevo, por defecto:', ['Absolutos', 'Relativos con muchos puntos'], 0, '`from ...` de tres puntos es difícil de seguir.')
  ],
  'D-05': [
    Q('`__name__` vale `"__main__"` solo en el archivo que **ejecutas**.', 'Si otro lo importa, lo del `if`…', ['No se ejecuta', 'Se ejecuta dos veces'], 0, 'Por eso existe el guardián.'),
    M('El bloque de entrada protege lo que no debe correr al importar.', 'def saludar(n):\n    return f"Hola, {n}"\n\nif __name__ == "__main__":\n    print(saludar("mundo"))', 'Saluda a otro dentro del bloque.', ['"mundo"', '"equipo"'])
  ],
  'D-06': [
    Q('Lo que escribes tras el programa llega como una **lista** de textos.', 'En `app.py datos.csv`, `argv[1]` es…', ['`"datos.csv"`', '`"app.py"`'], 0, '`argv[0]` es el propio programa.'),
    A('Antes de usar un argumento, se mira si está.', 'def ejecutar(argv):\n    return "leyendo " + argv[1]\n\nprint(ejecutar(["app.py", "a.csv"]))\nprint(ejecutar(["app.py"]))', 'La segunda revienta. Añade `if len(argv) < 2: return "falta el archivo"`.', ['    return "leyendo "', '    if len(argv) < 2:\n        return "falta el archivo"\n    return "leyendo "'])
  ],
  'D-07': [
    Q('Las opciones se escriben `--salida=archivo.txt`.', '¿Cómo se separa nombre y valor?', ['`split("=", 1)`', '`split(" ")`'], 0, 'El `1` corta solo en el primer `=`.'),
    M('Se quitan los guiones y se parte por el `=`.', 'opciones = {}\nfor t in ["--salida=r.txt", "--modo=rapido"]:\n    clave, valor = t[2:].split("=", 1)\n    opciones[clave] = valor\nprint(opciones)', 'Añade la opción `--copias=3` a la lista.', ['"--modo=rapido"]', '"--modo=rapido", "--copias=3"]'])
  ],
  'D-08': [
    Q('`argparse` lee los argumentos, valida y escribe la ayuda solo.', '¿Qué opción regala?', ['`--help`', '`--borrar`'], 0, 'Sin escribir una línea.'),
    M('Se declara cada opción y se pide el resultado.', 'import argparse\np = argparse.ArgumentParser(prog="inventario")\np.add_argument("--archivo", required=True)\np.add_argument("--veces", type=int, default=1)\nargs = p.parse_args(["--archivo", "a.csv"])\nprint(args.archivo, args.veces)', 'Pásale también `--veces 3`.', ['"a.csv"]', '"a.csv", "--veces", "3"]'])
  ],
  'D-09': [
    Q('Un programa puede tener **subcomandos**: `git commit`, `git push`.', '¿Cuál es el subcomando en `inventario agregar pan`?', ['`agregar`', '`pan`'], 0, '`pan` es su argumento.'),
    M('Cada subcomando declara sus propios argumentos.', 'import argparse\np = argparse.ArgumentParser(prog="inv")\nsub = p.add_subparsers(dest="comando")\nsub.add_parser("agregar").add_argument("nombre")\nsub.add_parser("listar")\na = p.parse_args(["agregar", "pan"])\nprint(a.comando, a.nombre)', 'Agrega otro producto.', ['"agregar", "pan"', '"agregar", "miel"'])
  ],
  'D-10': [
    Q('Examen: una herramienta de facturas por consola.', '¿Qué decides primero?', ['Los comandos y sus argumentos', 'Los colores'], 0, 'La interfaz manda sobre el resto.')
  ],
  'D-11': [
    Q('Al terminar, un programa devuelve un **código**: 0 es bien.', 'Otro programa sabe que fallaste porque…', ['El código no es 0', 'Imprimiste «error»'], 0, 'Las máquinas leen el número.'),
    M('Cada final devuelve su código.', 'def ejecutar(argv):\n    if not argv:\n        return 1\n    if argv[0] == "--version":\n        return 0\n    return 2\n\nprint(ejecutar([]))', 'Haz que devuelva 0.', ['print(ejecutar([]))', 'print(ejecutar(["--version"]))'])
  ],
  'D-12': [
    Q('Hay dos salidas: **stdout** (resultado) y **stderr** (avisos).', '¿Por qué separarlas?', ['Para guardar el resultado sin ensuciarlo', 'Por el color'], 0, 'Puedes mandar cada una a un sitio.'),
    A('El aviso va por `sys.stderr`.', 'import sys\nprint("cargando…")\nprint("total=42")', 'El aviso se mezcla con el resultado. Mándalo con `file=sys.stderr`.', ['print("cargando…")', 'print("cargando…", file=sys.stderr)'], { prueba: '/file\\s*=\\s*sys\\.stderr/' })
  ],
  'D-13': [
    Q('Lo que responde la persona es texto y puede ser cualquier cosa.', '¿Qué haces con él?', ['Validarlo antes de usarlo', 'Confiar'], 0, 'Siempre.'),
    M('Se intenta convertir; si no, se dice.', 'def pedir(texto):\n    try:\n        n = int(texto)\n    except ValueError:\n        return "Escribe un número"\n    return n * 2\n\nprint(pedir("diez"))', 'Responde con un número de verdad.', ['pedir("diez")', 'pedir("10")']),
    M('Una **máquina de estados**: según dónde estás, cada orden hace una cosa.', 'estado = "menu"\nfor orden in ["jugar", "pausa", "salir"]:\n    if estado == "menu" and orden == "jugar":\n        estado = "jugando"\n    elif estado == "jugando" and orden == "pausa":\n        estado = "pausado"\n    elif orden == "salir":\n        estado = "fin"\n    print(orden, "->", estado)', 'Pide `pausa` antes que `jugar`.', ['["jugar", "pausa", "salir"]', '["pausa", "jugar", "salir"]'])
  ],
  'D-14': [
    Q('Un buen error dice **qué** pasó y **cómo** arreglarlo.', '¿Cuál ayuda más?', ['«Error»', '«Falta el nombre: usa --nombre Ana»'], 1, 'El mensaje es parte del programa.'),
    E('Junta todos los errores y dilos de una vez.', 'def validar(d):\n    errores = []\n    if not d.get("nombre"):\n        errores.append("Falta el nombre")\n\n    return errores\n\nprint(validar({"edad": -3}))', 'En la línea vacía: si `d.get("edad", 0) < 0`, añade `"La edad no puede ser negativa"`.', ['nombre")\n\n', 'nombre")\n    if d.get("edad", 0) < 0:\n        errores.append("La edad no puede ser negativa")\n'])
  ],
  'D-15': [
    Q('Un **pipeline**: la salida de un paso entra en el siguiente.', '¿Qué facilita?', ['Probar cada paso por separado', 'Escribir todo en una línea'], 0, 'Piezas pequeñas.'),
    M('Leer, filtrar, contar.', 'def leer(t):\n    return t.splitlines()\n\ndef filtrar(ls):\n    return [l for l in ls if l.startswith("ERROR")]\n\ndef contar(ls):\n    return len(ls)\n\nprint(contar(filtrar(leer("ERROR a\\nINFO b\\nERROR c"))))', 'Cuenta los `INFO`.', ['startswith("ERROR")', 'startswith("INFO")'])
  ],
  'D-16': [
    Q('La **configuración** se separa del código para cambiarla sin tocarlo.', 'Si falta una opción…', ['Se usa un valor por defecto', 'El programa se cae'], 0, 'Lo normal debe funcionar sin configurar.'),
    M('`setdefault` pone el valor solo si no estaba.', 'def aplicar(config):\n    c = dict(config)\n    c.setdefault("limite", 10)\n    c.setdefault("modo", "normal")\n    return c\n\nprint(aplicar({}))', 'Pásale un límite propio.', ['aplicar({})', 'aplicar({"limite": 99})'])
  ],
  'D-17': [
    Q('Un **log** es el diario del programa: qué pasó y cuándo.', 'Algo falló anoche. ¿Qué miras?', ['El log', 'La memoria'], 0, 'La memoria ya no existe.'),
    M('Cada línea lleva un **nivel**: INFO, WARN, ERROR.', 'lineas = []\ndef registrar(msg, nivel="INFO"):\n    lineas.append(f"{nivel}: {msg}")\n\nregistrar("arrancó")\nregistrar("sin red", "ERROR")\nprint("\\n".join(lineas))', 'Registra un aviso con nivel `WARN`.', ['registrar("sin red", "ERROR")', 'registrar("sin red", "ERROR")\nregistrar("disco casi lleno", "WARN")'])
  ],
  'D-18': [
    Q('Es fácil probar lo que **recibe datos y devuelve resultado**.', '¿Cuál se prueba mejor?', ['`calcular(precios)` que devuelve el total', 'Una que pide por teclado, calcula e imprime'], 0, 'Separa calcular de hablar.'),
    A('La parte que calcula no imprime: **devuelve**.', 'def total(precios):\n    print(sum(precios))\n\nresultado = total([2, 3])\nprint("con impuesto:", resultado * 1.1)', 'Revienta: `total` no devuelve nada. Usa `return`.', ['print(sum(precios))', 'return sum(precios)']),
    R('`assert` comprueba: si es falso, detiene todo.', 'def doble(n):\n    return n * 2\n\nassert doble(2) == 4\nassert doble(0) == 0\nprint("todo bien")', 'Estropea la función: cambia `n * 2` por `n + 2`.', ['return n * 2', 'return n + 2'], { prueba: '!AssertionError' }),
    Q('Un **traceback** se lee **de abajo arriba**: primero qué pasó.', '¿Qué dice la última línea?', ['El tipo de error y su mensaje', 'Dónde empezó el programa'], 0, 'Encima está el camino hasta ahí.')
  ],
  'D-19': [
    Q('Un **docstring** explica la función desde dentro, entre comillas triples.', '¿Qué debe contar?', ['Qué recibe, qué devuelve, un ejemplo', 'Cada línea del código'], 0, 'Para quien la usa, no para repetirla.'),
    E('`help()` lo muestra.', 'def dividir(a, b):\n\n    return a / b\n\nprint(dividir(10, 2))\nprint(dividir.__doc__)', 'En la línea vacía escribe el docstring `"""Divide a entre b."""`.', ['b):\n\n', 'b):\n    """Divide a entre b."""\n'])
  ],
  'D-20': [
    Q('Proyecto integrador: módulos, argumentos, errores y pruebas.', '¿Cuándo pruebas?', ['A cada paso', 'El último día'], 0, 'Y con datos malos, no solo buenos.')
  ]
};
