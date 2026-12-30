/**
 * Retos prácticos reales (evaluados en Pyodide) para los 20 niveles de Python.
 * @module curso/code-challenges
 */

export const CODE_CHALLENGES = [
  // Nivel 1: Variables y print
  {
    levelIndex: 0,
    title: 'Tu primera ficha en memoria',
    prompt: 'Crea una variable llamada nombre con un texto (entre comillas), otra llamada nivel con el número 10, e imprime ambas con print().',
    starter: '# Crea tus dos variables abajo\n',
    hints: [
      'Para texto usa comillas: nombre = "Steven". Para número sin comillas: nivel = 10.',
      'Luego muestra las variables con print(nombre) y print(nivel).'
    ],
    testCode: `
_has_nombre = isinstance(locals().get("nombre"), str) and len(locals().get("nombre", "").strip()) > 0
_has_nivel = locals().get("nivel") == 10 and type(locals().get("nivel")) is int
_uses_print = "print" in __USER_SOURCE__
__TEST_RESULTS__.append({"label": "Variable nombre (texto)", "ok": _has_nombre, "detail": "nombre debe ser un string no vacío"})
__TEST_RESULTS__.append({"label": "Variable nivel = 10", "ok": _has_nivel, "detail": "nivel debe valer el entero 10"})
__TEST_RESULTS__.append({"label": "Mostrar con print()", "ok": _uses_print, "detail": "Usa print() para mostrar el resultado"})
`
  },

  // Nivel 2: Matemáticas y Casting
  {
    levelIndex: 1,
    title: 'Conversión y módulo (%)',
    prompt: 'Convierte precio_texto = "25" a entero en una variable precio, calcula el residuo de 17 entre 5 en sobra usando %, y guarda total = precio + sobra.',
    starter: 'precio_texto = "25"\n# Convierte a int, calcula 17 % 5 y suma ambos\n',
    hints: [
      'Usa int(precio_texto) para convertir el texto "25" a número.',
      'El operador % devuelve el residuo: sobra = 17 % 5 (vale 2). Luego total = precio + sobra.'
    ],
    testCode: `
_p = locals().get("precio")
_s = locals().get("sobra")
_t = locals().get("total")
__TEST_RESULTS__.append({"label": "precio convertido a int (25)", "ok": type(_p) is int and _p == 25, "detail": "Usa int(precio_texto)"})
__TEST_RESULTS__.append({"label": "sobra = 17 % 5 (2)", "ok": _s == 2 and "%" in __USER_SOURCE__, "detail": "Calcula el residuo con 17 % 5"})
__TEST_RESULTS__.append({"label": "total = precio + sobra (27)", "ok": _t == 27, "detail": "Suma precio + sobra en total"})
`
  },

  // Nivel 3: if / elif / else (probado con 3 energías distintas)
  {
    levelIndex: 2,
    title: 'Detector de estado (if / elif / else)',
    prompt: 'Escribe un if / elif / else que revise la variable energia y guarde en estado: "Fuerte" si energia >= 70, "Medio" si energia >= 30, o "Bajo" en otro caso. Se probará con 3 energías distintas.',
    starter: 'energia = 80\n# Escribe tu bloque if / elif / else para definir estado\n',
    hints: [
      'Empieza con: if energia >= 70: y debajo con 4 espacios: estado = "Fuerte".',
      'Sigue con elif energia >= 30: para "Medio" y else: para "Bajo". No borres la variable energia = 80 arriba (las pruebas la cambian automáticamente).'
    ],
    testCode: `
import ast as _ast
_has_if = "if " in __USER_SOURCE__ and ("elif" in __USER_SOURCE__ or "else:" in __USER_SOURCE__)
def _eval_with(val):
    _src_lines = []
    for _ln in __USER_SOURCE__.splitlines():
        if _ln.strip().startswith("energia") and "=" in _ln and not _ln.strip().startswith(("if ", "elif ")):
            continue
        _src_lines.append(_ln)
    _env = {"energia": val}
    try:
        exec("\\n".join(_src_lines), {"__builtins__": __builtins__}, _env)
        return _env.get("estado")
    except Exception:
        return None
__TEST_RESULTS__.append({"label": "Usa estructura if / elif / else", "ok": _has_if, "detail": "Debes usar condicionales"})
__TEST_RESULTS__.append({"label": "energia = 80 -> 'Fuerte'", "ok": _eval_with(80) == "Fuerte", "detail": "Con 80 debe dar 'Fuerte'"})
__TEST_RESULTS__.append({"label": "energia = 35 -> 'Medio'", "ok": _eval_with(35) == "Medio", "detail": "Con 35 debe dar 'Medio'"})
__TEST_RESULTS__.append({"label": "energia = 10 -> 'Bajo'", "ok": _eval_with(10) == "Bajo", "detail": "Con 10 debe dar 'Bajo'"})
`
  },

  // Nivel 4: while + contador
  {
    levelIndex: 3,
    title: 'Cuenta regresiva con while',
    prompt: 'Usa un bucle while para llenar la lista pasos con los números del 5 al 1 en orden descendente ([5, 4, 3, 2, 1]).',
    starter: 'pasos = []\nn = 5\n# Usa while para agregar n a pasos y restarle 1 en cada vuelta\n',
    hints: [
      'La condición del bucle puede ser: while n >= 1:',
      'Dentro del while pon: pasos.append(n) y en la siguiente línea n -= 1.'
    ],
    testCode: `
_ok_while = "while " in __USER_SOURCE__
_pasos = locals().get("pasos")
__TEST_RESULTS__.append({"label": "Usa ciclo while", "ok": _ok_while, "detail": "Debes resolverlo con while"})
__TEST_RESULTS__.append({"label": "pasos == [5, 4, 3, 2, 1]", "ok": _pasos == [5, 4, 3, 2, 1], "detail": f"Obtenido: {_pasos}"})
`
  },

  // Nivel 5: for + range()
  {
    levelIndex: 4,
    title: 'Suma acumulada con for y range()',
    prompt: 'Usa un ciclo for con range() para sumar los números del 1 al 5 dentro de la variable total (debe terminar valiendo 15).',
    starter: 'total = 0\n# Usa for i in range(1, 6): para sumar en total\n',
    hints: [
      'Recuerda que range(1, 6) genera 1, 2, 3, 4 y 5 (el límite 6 no se incluye).',
      'Dentro del for escribe: total += i (o total = total + i).'
    ],
    testCode: `
_ok_for = "for " in __USER_SOURCE__ and "range(" in __USER_SOURCE__
_t = locals().get("total")
__TEST_RESULTS__.append({"label": "Usa for con range()", "ok": _ok_for, "detail": "Emplea for ... in range(...)"})
__TEST_RESULTS__.append({"label": "total == 15", "ok": _t == 15, "detail": f"total terminó en {_t}, debe ser 15"})
`
  },

  // Nivel 6: Funciones básicas def
  {
    levelIndex: 5,
    title: 'Tu primer comando con def',
    prompt: 'Define una función llamada saludar() que imprima "¡Hola, Lumen!" usando print(), y luego llámala al menos una vez.',
    starter: '# Define saludar() y llámala abajo\n',
    hints: [
      'Escribe: def saludar(): y en la línea siguiente con 4 espacios: print("¡Hola, Lumen!").',
      'Fuera de la función (sin espacios), escribe saludar() para ejecutarla.'
    ],
    testCode: `
import io as _io, contextlib as _cl
_fn = locals().get("saludar")
_is_fn = callable(_fn)
_out = ""
if _is_fn:
    _buf = _io.StringIO()
    with _cl.redirect_stdout(_buf):
        _fn()
    _out = _buf.getvalue().strip()
__TEST_RESULTS__.append({"label": "Define def saludar():", "ok": _is_fn, "detail": "Falta definir la función saludar"})
__TEST_RESULTS__.append({"label": "Imprime '¡Hola, Lumen!'", "ok": "Hola, Lumen" in _out, "detail": f"Tu función imprimió: {repr(_out)}"})
`
  },

  // Nivel 7: Parámetros y return
  {
    levelIndex: 6,
    title: 'Función calculadora con return',
    prompt: 'Define sumar_doble(a, b) que reciba dos números y devuelva con return el doble de su suma: (a + b) * 2.',
    starter: '# Define sumar_doble(a, b) usando return\n',
    hints: [
      'Cabecera: def sumar_doble(a, b):',
      'Dentro usa return (a + b) * 2 (no uses solo print, usa return).'
    ],
    testCode: `
_fn = locals().get("sumar_doble")
_ok_fn = callable(_fn)
__TEST_RESULTS__.append({"label": "Función sumar_doble definida", "ok": _ok_fn, "detail": "Define def sumar_doble(a, b):"})
__TEST_RESULTS__.append({"label": "sumar_doble(2, 3) == 10", "ok": _ok_fn and _fn(2, 3) == 10, "detail": "Debe devolver 10"})
__TEST_RESULTS__.append({"label": "sumar_doble(5, 7) == 24", "ok": _ok_fn and _fn(5, 7) == 24, "detail": "Debe devolver 24"})
`
  },

  // Nivel 8: Listas
  {
    levelIndex: 7,
    title: 'Mochila dinámica (Listas)',
    prompt: 'Partiendo de inventario = ["pocion", "llave"], agrega "gema" al final con .append() y guarda en total la cantidad de objetos usando len().',
    starter: 'inventario = ["pocion", "llave"]\n# Agrega "gema" y guarda su tamaño en total\n',
    hints: [
      'Usa inventario.append("gema") para añadir el nuevo elemento.',
      'Usa total = len(inventario) para contar los elementos.'
    ],
    testCode: `
_inv = locals().get("inventario")
_tot = locals().get("total")
__TEST_RESULTS__.append({"label": '"gema" añadida al final', "ok": _inv == ["pocion", "llave", "gema"], "detail": f"inventario = {_inv}"})
__TEST_RESULTS__.append({"label": "total == 3 con len()", "ok": _tot == 3 and "len(" in __USER_SOURCE__, "detail": "Usa len(inventario)"})
`
  },

  // Nivel 9: For + Listas
  {
    levelIndex: 8,
    title: 'Filtro acumulador en listas',
    prompt: 'Recorre la lista puntos con un ciclo for y suma en bonus únicamente los números mayores que 15.',
    starter: 'puntos = [10, 25, 15, 30, 8, 20]\nbonus = 0\n# Recorre puntos y suma los mayores a 15\n',
    hints: [
      'Escribe: for p in puntos: y dentro pregunta if p > 15:',
      'Si cumple, ejecuta bonus += p (debe dar 25 + 30 + 20 = 75).'
    ],
    testCode: `
_ok_for = "for " in __USER_SOURCE__ and "if " in __USER_SOURCE__
_b = locals().get("bonus")
__TEST_RESULTS__.append({"label": "Usa for + if", "ok": _ok_for, "detail": "Combina for e if para filtrar"})
__TEST_RESULTS__.append({"label": "bonus == 75", "ok": _b == 75, "detail": f"bonus terminó en {_b}, debe ser 75"})
`
  },

  // Nivel 10: Diccionarios
  {
    levelIndex: 9,
    title: 'Perfil con Diccionario',
    prompt: 'Actualiza el valor de "nivel" en perfil a 6 y añade una nueva llave "activo" con valor booleano True.',
    starter: 'perfil = {"nombre": "Steven", "nivel": 5}\n# Actualiza nivel y agrega activo\n',
    hints: [
      'Para modificar una llave existente: perfil["nivel"] = 6',
      'Para agregar una llave nueva: perfil["activo"] = True (sin comillas en True).'
    ],
    testCode: `
_p = locals().get("perfil")
__TEST_RESULTS__.append({"label": 'perfil["nivel"] == 6', "ok": isinstance(_p, dict) and _p.get("nivel") == 6, "detail": "Cambia el nivel a 6"})
__TEST_RESULTS__.append({"label": 'perfil["activo"] is True', "ok": isinstance(_p, dict) and _p.get("activo") is True, "detail": "Agrega activo: True"})
`
  },

  // Nivel 11: Strings y f-strings
  {
    levelIndex: 10,
    title: 'Limpieza de texto y f-string',
    prompt: 'Limpia crudo = "  python genial  " quitando espacios y pasándolo a MAYÚSCULAS en limpio, luego arma etiqueta = f"Curso: {limpio}".',
    starter: 'crudo = "  python genial  "\n# Limpia espacios y convierte a mayúsculas\n',
    hints: [
      'Encadena .strip().upper(): limpio = crudo.strip().upper()',
      'Luego crea etiqueta = f"Curso: {limpio}"'
    ],
    testCode: `
_l = locals().get("limpio")
_e = locals().get("etiqueta")
__TEST_RESULTS__.append({"label": 'limpio == "PYTHON GENIAL"', "ok": _l == "PYTHON GENIAL", "detail": f"limpio = {repr(_l)}"})
__TEST_RESULTS__.append({"label": 'etiqueta == "Curso: PYTHON GENIAL"', "ok": _e == "Curso: PYTHON GENIAL", "detail": f"etiqueta = {repr(_e)}"})
`
  },

  // Nivel 12: Tuplas y Sets
  {
    levelIndex: 11,
    title: 'Eliminar repetidos con Set y Tupla',
    prompt: 'Convierte datos = [1, 2, 2, 3, 3, 3] a un set llamado unicos, y crea una tupla inmutable coords con los valores (10, 20).',
    starter: 'datos = [1, 2, 2, 3, 3, 3]\n# Crea unicos (set) y coords (tuple)\n',
    hints: [
      'Usa set(datos) para eliminar duplicados automáticamente.',
      'Una tupla usa paréntesis: coords = (10, 20).'
    ],
    testCode: `
_u = locals().get("unicos")
_c = locals().get("coords")
__TEST_RESULTS__.append({"label": "unicos es un set {1, 2, 3}", "ok": isinstance(_u, set) and _u == {1, 2, 3}, "detail": "Usa set(datos)"})
__TEST_RESULTS__.append({"label": "coords es tupla (10, 20)", "ok": isinstance(_c, tuple) and _c == (10, 20), "detail": "Usa (10, 20)"})
`
  },

  // Nivel 13: try / except
  {
    levelIndex: 12,
    title: 'División blindada (try / except)',
    prompt: 'Define dividir_seguro(a, b) usando try / except ZeroDivisionError: debe devolver a / b, o el texto "No se puede dividir entre cero" si b es 0.',
    starter: '# Define dividir_seguro(a, b) con try y except\n',
    hints: [
      'Dentro del try: return a / b',
      'En except ZeroDivisionError: return "No se puede dividir entre cero"'
    ],
    testCode: `
_fn = locals().get("dividir_seguro")
_ok_try = "try:" in __USER_SOURCE__ and "except" in __USER_SOURCE__
__TEST_RESULTS__.append({"label": "Usa try / except", "ok": _ok_try, "detail": "Debe proteger con try/except"})
__TEST_RESULTS__.append({"label": "dividir_seguro(10, 2) == 5", "ok": callable(_fn) and _fn(10, 2) == 5, "detail": "Debe devolver 5.0"})
__TEST_RESULTS__.append({"label": "dividir_seguro(10, 0) controlado", "ok": callable(_fn) and isinstance(_fn(10, 0), str), "detail": "Con 0 debe devolver el texto sin explotar"})
`
  },

  // Nivel 14: Clases POO
  {
    levelIndex: 13,
    title: 'Tu primera Clase: Jugador',
    prompt: 'Crea la clase Jugador con __init__(self, nombre, vida=100) que guarde self.nombre y self.vida. Luego instancia heroe = Jugador("Lumen", 120).',
    starter: '# Define class Jugador: con __init__\n',
    hints: [
      'Recuerda el parámetro self siempre primero: def __init__(self, nombre, vida=100):',
      'Asigna self.nombre = nombre y self.vida = vida, y crea heroe = Jugador("Lumen", 120).'
    ],
    testCode: `
_cls = locals().get("Jugador")
_h = locals().get("heroe")
_ok_cls = isinstance(_cls, type)
_test_inst = _cls("Test", 80) if _ok_cls else None
__TEST_RESULTS__.append({"label": "Clase Jugador con __init__", "ok": _ok_cls and getattr(_test_inst, "nombre", None) == "Test" and getattr(_test_inst, "vida", None) == 80, "detail": "Guarda self.nombre y self.vida"})
__TEST_RESULTS__.append({"label": 'heroe = Jugador("Lumen", 120)', "ok": _ok_cls and isinstance(_h, _cls) and _h.nombre == "Lumen" and _h.vida == 120, "detail": "Crea el objeto heroe"})
`
  },

  // Nivel 15: Métodos de clase
  {
    levelIndex: 14,
    title: 'Métodos que modifican estado',
    prompt: 'Completa la clase Jugador añadiendo el método recibir_dano(self, dano) que reste dano a self.vida sin dejar que baje de 0.',
    starter: 'class Jugador:\n    def __init__(self, nombre, vida=100):\n        self.nombre = nombre\n        self.vida = vida\n\n    # Añade def recibir_dano(self, dano):\n',
    hints: [
      'Resta self.vida -= dano y luego revisa: if self.vida < 0: self.vida = 0 (o usa max(0, self.vida - dano)).'
    ],
    testCode: `
_cls = locals().get("Jugador")
_ok = isinstance(_cls, type) and callable(getattr(_cls, "recibir_dano", None))
_j1 = _cls("A", 50) if _ok else None
if _j1:
    _j1.recibir_dano(20)
    _v1 = _j1.vida
    _j1.recibir_dano(99)
    _v2 = _j1.vida
else:
    _v1 = _v2 = None
__TEST_RESULTS__.append({"label": "Método recibir_dano definido", "ok": _ok, "detail": "Define def recibir_dano(self, dano):"})
__TEST_RESULTS__.append({"label": "50 - 20 == 30", "ok": _v1 == 30, "detail": f"Vida quedó en {_v1}"})
__TEST_RESULTS__.append({"label": "No baja de 0 (30 - 99 == 0)", "ok": _v2 == 0, "detail": f"Vida quedó en {_v2}, debe topar en 0"})
`
  },

  // Nivel 16: Herencia y super()
  {
    levelIndex: 15,
    title: 'Herencia con super()',
    prompt: 'Crea la subclase Mago(Jugador) cuyo __init__(self, nombre, vida, mana) llame a super().__init__(nombre, vida) y guarde self.mana = mana.',
    starter: 'class Jugador:\n    def __init__(self, nombre, vida=100):\n        self.nombre = nombre\n        self.vida = vida\n\n# Define class Mago(Jugador):\n',
    hints: [
      'Escribe class Mago(Jugador): y en su __init__ llama super().__init__(nombre, vida).',
      'Después añade self.mana = mana.'
    ],
    testCode: `
_J = locals().get("Jugador")
_M = locals().get("Mago")
_sub = isinstance(_M, type) and isinstance(_J, type) and issubclass(_M, _J)
_m = _M("Merlin", 90, 200) if _sub else None
__TEST_RESULTS__.append({"label": "Mago hereda de Jugador", "ok": _sub and "super()" in __USER_SOURCE__, "detail": "Usa class Mago(Jugador): y super()"})
__TEST_RESULTS__.append({"label": "Atributos nombre, vida y mana", "ok": _m is not None and _m.nombre == "Merlin" and _m.vida == 90 and _m.mana == 200, "detail": "Verifica nombre, vida y mana"})
`
  },

  // Nivel 17: Módulos import
  {
    levelIndex: 16,
    title: 'Usar el módulo math',
    prompt: 'Importa math y define area_circulo(r) devolviendo math.pi * (r ** 2).',
    starter: '# Importa math y define area_circulo(r)\n',
    hints: [
      'Primera línea: import math',
      'Dentro de def area_circulo(r): devuelve return math.pi * (r ** 2).'
    ],
    testCode: `
import math as _m
_fn = locals().get("area_circulo")
_ok_imp = "math" in __USER_SOURCE__
__TEST_RESULTS__.append({"label": "Importa math", "ok": _ok_imp, "detail": "Usa import math"})
__TEST_RESULTS__.append({"label": "area_circulo(3) ≈ 28.27", "ok": callable(_fn) and abs(_fn(3) - (_m.pi * 9)) < 1e-6, "detail": "Devuelve math.pi * (r ** 2)"})
`
  },

  // Nivel 18: Archivos reales con open()
  {
    levelIndex: 17,
    title: 'Escribir y leer un archivo real',
    prompt: 'Abre "bitacora.txt" en modo escritura ("w") con with open(...), escribe "Mision cumplida", luego ábrelo en modo lectura ("r") y guarda su texto en contenido.',
    starter: '# Escribe y luego lee "bitacora.txt"\n',
    hints: [
      'Escritura: with open("bitacora.txt", "w") as f: f.write("Mision cumplida")',
      'Lectura: with open("bitacora.txt", "r") as f: contenido = f.read()'
    ],
    testCode: `
_c = locals().get("contenido")
__TEST_RESULTS__.append({"label": 'Usa with open("bitacora.txt", ...)', "ok": "open(" in __USER_SOURCE__ and "bitacora.txt" in __USER_SOURCE__, "detail": "Abre bitacora.txt con open()"})
__TEST_RESULTS__.append({"label": 'contenido == "Mision cumplida"', "ok": isinstance(_c, str) and _c.strip() == "Mision cumplida", "detail": f"contenido = {repr(_c)}"})
`
  },

  // Nivel 19: Algoritmos (búsqueda lineal sin max)
  {
    levelIndex: 18,
    title: 'Algoritmo: encontrar el mayor sin max()',
    prompt: 'Define encontrar_mayor(numeros) recorriendo la lista con un ciclo for (sin usar la función integrada max()) para devolver el número más grande.',
    starter: '# Define encontrar_mayor(numeros) usando un bucle for\n',
    hints: [
      'Empieza guardando mayor = numeros[0].',
      'Recorre con for n in numeros: si n > mayor: mayor = n. Al final return mayor.'
    ],
    testCode: `
_fn = locals().get("encontrar_mayor")
_no_builtin = "max(" not in __USER_SOURCE__
__TEST_RESULTS__.append({"label": "Sin usar max()", "ok": _no_builtin, "detail": "Impleméntalo con ciclo e if, sin max()"})
__TEST_RESULTS__.append({"label": "encontrar_mayor([4, 19, 7, 2]) == 19", "ok": callable(_fn) and _fn([4, 19, 7, 2]) == 19, "detail": "Debe devolver 19"})
__TEST_RESULTS__.append({"label": "encontrar_mayor([-5, -2, -9]) == -2", "ok": callable(_fn) and _fn([-5, -2, -9]) == -2, "detail": "Debe funcionar también con negativos"})
`
  },

  // Nivel 20: Boss Final
  {
    levelIndex: 19,
    title: 'Boss Final: Filtro de aprobados',
    prompt: 'Define aprobados(estudiantes) que reciba una lista de diccionarios {"nombre": ..., "notas": [...]} y devuelva una lista con los nombres cuyo promedio sea >= 6.',
    starter: 'def aprobados(estudiantes):\n    # Devuelve la lista de nombres con promedio >= 6\n',
    hints: [
      'Crea lista = []. Por cada est in estudiantes calcula prom = sum(est["notas"]) / len(est["notas"]).',
      'Si prom >= 6: lista.append(est["nombre"]). Al final return lista.'
    ],
    testCode: `
_fn = locals().get("aprobados")
_sample = [
    {"nombre": "Ana", "notas": [8, 9, 7]},
    {"nombre": "Luis", "notas": [4, 5, 5]},
    {"nombre": "Steven", "notas": [7, 6, 8]}
]
_res = _fn(_sample) if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Función aprobados definida", "ok": callable(_fn), "detail": "Define aprobados(estudiantes)"})
__TEST_RESULTS__.append({"label": 'Devuelve ["Ana", "Steven"]', "ok": _res == ["Ana", "Steven"], "detail": f"Obtenido: {_res}"})
`
  }
];

export function getChallengeForLevel(levelIndex) {
  return CODE_CHALLENGES[levelIndex] ?? CODE_CHALLENGES[0];
}
