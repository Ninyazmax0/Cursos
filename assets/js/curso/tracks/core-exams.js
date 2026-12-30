/**
 * Pruebas situacionales del Tronco Común (niveles 10 y 20).
 * Modo examen: sin teoría, sin pistas, verificación real con ast y casos borde.
 * @module curso/tracks/core-exams
 */

const SANDBOX = '/tmp/academia/core';

function sandboxSetup(levelId) {
  return `from pathlib import Path
import shutil

BASE = Path("${SANDBOX}/${levelId}")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
`;
}

function sandboxCleanup(levelId) {
  return `from pathlib import Path
import shutil

BASE = Path("${SANDBOX}/${levelId}")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`;
}

export const CORE_EXAMS = {
  'core-10': {
    exam: {
      scenario:
        'La coordinadora de la academia recibe las notas de sus alumnos en un formato que nunca es limpio: hay filas con la lista de notas vacía y filas donde alguien escribió "N/A" en vez de un número. El programa actual revienta con el primer dato sucio y deja a la coordinadora sin reporte. Necesitas dos funciones que aguanten el caos: una que diga quién aprueba y otra que resuma el grupo sin que ningún dato corrupto tumbe todo el proceso.',
      criteria: [
        'Define la función aprobados(estudiantes) que recibe una lista de diccionarios {"nombre": ..., "notas": [...]} y devuelve la lista de nombres cuyo promedio es >= 6, en el mismo orden de entrada.',
        'Las filas con "notas" vacía o con valores no numéricos se ignoran: no entran ni en aprobados ni cuentan como suspensos y el programa no puede romperse.',
        'Define la función resumen(estudiantes) que devuelve un diccionario con las claves "aprobados" (número), "suspensos" (número de filas válidas no aprobadas) y "promedio_general" (promedio de todas las notas numéricas válidas, 0.0 si no hay ninguna).',
        'Con una lista vacía, aprobados devuelve [] y resumen devuelve {"aprobados": 0, "suspensos": 0, "promedio_general": 0.0}.'
      ],
      restrictions: [
        'Debes usar try/except para blindar el procesamiento de cada fila (se comprueba con el módulo ast).',
        'Las funciones aprobados y resumen deben existir con esos nombres exactos y un único parámetro llamado estudiantes.',
        'Prohibido usar eval() o exec().',
        'Prohibido escribir nombres de alumnos dentro del código: la lista de aprobados tiene que salir de los datos.'
      ],
      referenceSolution: `def aprobados(estudiantes):
    resultado = []
    for est in estudiantes:
        try:
            notas = est["notas"]
            if not notas:
                continue
            valores = [float(nota) for nota in notas]
        except (TypeError, ValueError, KeyError):
            continue
        if sum(valores) / len(valores) >= 6:
            resultado.append(est["nombre"])
    return resultado


def resumen(estudiantes):
    aprobados_count = 0
    suspensos_count = 0
    todas_notas = []
    for est in estudiantes:
        try:
            notas = est["notas"]
            if not notas:
                continue
            valores = [float(nota) for nota in notas]
        except (TypeError, ValueError, KeyError):
            continue
        todas_notas.extend(valores)
        if sum(valores) / len(valores) >= 6:
            aprobados_count += 1
        else:
            suspensos_count += 1
    promedio_general = sum(todas_notas) / len(todas_notas) if todas_notas else 0.0
    return {
        "aprobados": aprobados_count,
        "suspensos": suspensos_count,
        "promedio_general": promedio_general,
    }
`,
      trapSolution: `def aprobados(estudiantes):
    return ["Ana", "Steven", "Zoe"]


def resumen(estudiantes):
    return {"aprobados": 3, "suspensos": 1, "promedio_general": 6.9}
`
    },
    challenge: {
      title: 'Examen · Coordinator de notas con datos sucios',
      prompt:
        'Situación: la coordinadora te pasa las notas del semestre y el sistema revienta con la primera fila corrupta. Resuelve el problema real: (1) function aprobados(estudiantes) devuelve los nombres de quien promedio >= 6, ignorando filas con "notas" vacías o no numéricas; (2) function resumen(estudiantes) devuelve {"aprobados": n, "suspensos": n, "promedio_general": float} usando solo las notas numéricas válidas (0.0 si no hay ninguna). Con lista vacía: aprobados -> [] y resumen -> {"aprobados": 0, "suspensos": 0, "promedio_general": 0.0}. Requisitos técnicos: try/except obligatorio (se comprueba con ast), los dos nombres de función exactos con un solo parámetro llamado estudiantes, nada de eval()/exec() y ningún nombre de alumno escrito a mano en el código.',
      starter: `def aprobados(estudiantes):
    # Devuelve los nombres aprobados con promedio >= 6, saltando filas corruptas
    pass


def resumen(estudiantes):
    # Devuelve {"aprobados": n, "suspensos": n, "promedio_general": float}
    pass
`,
      hints: [],
      setupCode: sandboxSetup('core-10'),
      cleanupCode: sandboxCleanup('core-10'),
      testCode: `_src = __USER_SOURCE__
_aprobados = locals().get("aprobados")
_resumen = locals().get("resumen")

__TEST_RESULTS__.append({
    "label": "Restricción: defines function aprobados(estudiantes)",
    "ok": academy_defines_function(_src, "aprobados", ["estudiantes"]),
    "detail": "Debe existir def aprobados(estudiantes): con ese nombre y ese único parámetro"
})
__TEST_RESULTS__.append({
    "label": "Restricción: defines function resumen(estudiantes)",
    "ok": academy_defines_function(_src, "resumen", ["estudiantes"]),
    "detail": "Debe existir def resumen(estudiantes): con ese nombre y ese único parámetro"
})
__TEST_RESULTS__.append({
    "label": "Restricción: usas try/except para blindar las filas",
    "ok": academy_has_try(_src) and academy_has_except(_src),
    "detail": "El enunciado pide try/except: se verifica con ast"
})
__TEST_RESULTS__.append({
    "label": "Restricción: sin eval() ni exec()",
    "ok": not academy_uses_calls(_src, ["eval", "exec"]),
    "detail": "eval y exec están prohibidos en este examen"
})
__TEST_RESULTS__.append({
    "label": "Restricción: no escribes nombres de alumnos a mano",
    "ok": ("Ana" not in _src) and ("Steven" not in _src) and ("Zoe" not in _src),
    "detail": "La lista de aprobados tiene que salir de los datos, no de una lista escrita"
})

_datos = [
    {"nombre": "Ana", "notas": [8, 9, 7]},
    {"nombre": "Luis", "notas": [4, 5, 5]},
    {"nombre": "Steven", "notas": [7, 6, 8]},
    {"nombre": "Kira", "notas": []},
    {"nombre": "Nico", "notas": ["N/A"]},
    {"nombre": "Zoe", "notas": [10]},
]

_aprobados_ok = callable(_aprobados) and _aprobados(_datos) == ["Ana", "Steven", "Zoe"]
__TEST_RESULTS__.append({
    "label": "Criterio: aprobados con datos mixtos -> [Ana, Steven, Zoe]",
    "ok": _aprobados_ok,
    "detail": "Debe ignorar filas vacías o no numéricas y sacar solo las aprobadas"
})

_resumen_datos = callable(_resumen) and _resumen(_datos)
_resumen_ok = (
    isinstance(_resumen_datos, dict)
    and _resumen_datos.get("aprobados") == 3
    and _resumen_datos.get("suspensos") == 1
    and abs(float(_resumen_datos.get("promedio_general", -1)) - 6.9) < 1e-9
)
__TEST_RESULTS__.append({
    "label": "Criterio: resumen con datos mixtos -> 3 aprobados, 1 suspenso, 6.9 de media",
    "ok": _resumen_ok,
    "detail": f"Obtenido: {_resumen_datos}"
})

_vacia_ok = (
    callable(_aprobados)
    and callable(_resumen)
    and _aprobados([]) == []
    and _resumen([]) == {"aprobados": 0, "suspensos": 0, "promedio_general": 0.0}
)
__TEST_RESULTS__.append({
    "label": "Caso borde: lista vacía -> [] y resumen a cero",
    "ok": _vacia_ok,
    "detail": "Con [] no puede romperse ni devolver None"
})

_todo_corto_ok = (
    callable(_aprobados)
    and callable(_resumen)
    and _aprobados([{"nombre": "Kira", "notas": []}, {"nombre": "Nico", "notas": ["N/A"]}]) == []
    and _resumen([{"nombre": "Kira", "notas": []}, {"nombre": "Nico", "notas": ["N/A"]}]) == {
        "aprobados": 0,
        "suspensos": 0,
        "promedio_general": 0.0,
    }
)
__TEST_RESULTS__.append({
    "label": "Caso borde: todas las filas corruptas -> cero y sin romper",
    "ok": _todo_corto_ok,
    "detail": "Si no hay ni una nota válida, el resumen va a cero"
})
`
    }
  },

  'core-20': {
    exam: {
      scenario:
        'Última prueba del Tronco Común: el taller de reparación cierra el mes y necesita facturar sus pedidos. Cada pedido llega con cliente y total, pero los discounts llegan mal escritos (negativos o de 150 %) y de vez en cuando aparece un pedido con total "N/A" que hay que descartar sin que el proceso se caiga. El jefe no quiere ni una línea en blanco en el informe final.',
      criteria: [
        'Define la clase Pedido con __init__(self, cliente, total) que guarde self.cliente y self.total tal cual llegan.',
        'El método aplicar_descuento(self, porcentaje) devuelve el total con el descuento aplicado y nunca devuelve un valor menor que 0.',
        'Si el porcentaje está fuera del rango 0-100 (por ejemplo -10 o 150), el descuento se ignora y el método devuelve el total original.',
        'Define la función resumen_pedidos(pedidos) que devuelve {"total_facturado": float, "pedidos_validos": int, "clientes": [...]}, ignorando los pedidos cuyo total no es numérico y anotando cada cliente una sola vez, en el orden en que aparece.'
      ],
      restrictions: [
        'La clase Pedido debe existir y tener los métodos __init__ y aplicar_descuento (se comprueba con ast).',
        'La función resumen_pedidos debe existir con ese nombre exacto y un único parámetro llamado pedidos.',
        'El método aplicar_descuento debe usar if/else para decidir el descuento (se comprueba con ast).',
        'Prohibido usar sorted() y max(): la lógica debe ser tuya.'
      ],
      referenceSolution: `class Pedido:
    def __init__(self, cliente, total):
        self.cliente = cliente
        self.total = total

    def aplicar_descuento(self, porcentaje):
        if porcentaje < 0 or porcentaje > 100:
            return self.total
        nuevo = self.total * (1 - porcentaje / 100)
        if nuevo < 0:
            nuevo = 0
        return nuevo


def resumen_pedidos(pedidos):
    total_facturado = 0.0
    validos = 0
    clientes = []
    for pedido in pedidos:
        total = pedido.total
        if isinstance(total, bool) or not isinstance(total, (int, float)):
            continue
        total_facturado += float(total)
        validos += 1
        if pedido.cliente not in clientes:
            clientes.append(pedido.cliente)
    return {
        "total_facturado": total_facturado,
        "pedidos_validos": validos,
        "clientes": clientes,
    }
`,
      trapSolution: `class Pedido:
    def __init__(self, cliente, total):
        self.cliente = cliente
        self.total = total

    def aplicar_descuento(self, porcentaje):
        return self.total * (1 - porcentaje / 100)


def resumen_pedidos(pedidos):
    total_facturado = 0.0
    validos = 0
    clientes = []
    for pedido in pedidos:
        total = pedido.total
        if isinstance(total, bool) or not isinstance(total, (int, float)):
            continue
        total_facturado += float(total)
        validos += 1
        if pedido.cliente not in clientes:
            clientes.append(pedido.cliente)
    return {
        "total_facturado": total_facturado,
        "pedidos_validos": validos,
        "clientes": clientes,
    }
`
    },
    challenge: {
      title: 'Examen · Facturación del taller de reparación',
      prompt:
        'Situación: el taller tiene que facturar el mes. (1) Define la clase Pedido con __init__(self, cliente, total). (2) El método aplicar_descuento(self, porcentaje) devuelve el total con el descuento aplicado, nunca por debajo de 0; si el porcentaje está fuera de 0-100 el descuento se ignora y devuelve el total original. (3) Define la función resumen_pedidos(pedidos) que devuelve {"total_facturado": float, "pedidos_validos": int, "clientes": [...]}, descartando los pedidos con total no numérico y repitiendo cada cliente una sola vez, en el orden de aparición. Requisitos técnicos: la clase debe tener __init__ y aplicar_descuento (se comprueba con ast), aplicar_descuento debe decidir con if/else, y están prohibidos sorted() y max().',
      starter: `class Pedido:
    def __init__(self, cliente, total):
        self.cliente = cliente
        self.total = total

    # Añade aquí el método aplicar_descuento(self, porcentaje)


def resumen_pedidos(pedidos):
    # Devuelve {"total_facturado": float, "pedidos_validos": int, "clientes": [...]}
    pass
`,
      hints: [],
      setupCode: sandboxSetup('core-20'),
      cleanupCode: sandboxCleanup('core-20'),
      testCode: `_src = __USER_SOURCE__
_cls = locals().get("Pedido")
_fn = locals().get("resumen_pedidos")

__TEST_RESULTS__.append({
    "label": "Restricción: defines la clase Pedido",
    "ok": isinstance(_cls, type),
    "detail": "Debe existir class Pedido:"
})
__TEST_RESULTS__.append({
    "label": "Restricción: Pedido tiene __init__ y aplicar_descuento",
    "ok": isinstance(_cls, type) and ("__init__" in academy_class_methods(_src, "Pedido")) and ("aplicar_descuento" in academy_class_methods(_src, "Pedido")),
    "detail": "La clase necesita ambos métodos"
})
__TEST_RESULTS__.append({
    "label": "Restricción: defines function resumen_pedidos(pedidos)",
    "ok": academy_defines_function(_src, "resumen_pedidos", ["pedidos"]),
    "detail": "Debe existir def resumen_pedidos(pedidos):"
})
__TEST_RESULTS__.append({
    "label": "Restricción: aplicar_descuento decide con if/else",
    "ok": academy_function_has_if(_src, "aplicar_descuento"),
    "detail": "El método debe usar if/else para validar el porcentaje (se comprueba con ast)"
})
__TEST_RESULTS__.append({
    "label": "Restricción: sin sorted() ni max()",
    "ok": not academy_uses_calls(_src, ["sorted", "max"]),
    "detail": "sorted y max están prohibidos en este examen"
})

_pedidos = [_cls("Ana", 100), _cls("Luis", 50), _cls("Ana", 25)] if isinstance(_cls, type) else []
_resumen = callable(_fn) and _fn(_pedidos)
_resumen_ok = (
    isinstance(_resumen, dict)
    and abs(float(_resumen.get("total_facturado", -1)) - 175.0) < 1e-9
    and _resumen.get("pedidos_validos") == 3
    and _resumen.get("clientes") == ["Ana", "Luis"]
)
__TEST_RESULTS__.append({
    "label": "Criterio: resumen_pedidos con 3 pedidos -> 175.0, 3 válidos, [Ana, Luis]",
    "ok": _resumen_ok,
    "detail": f"Obtenido: {_resumen}"
})

_con_malo = list(_pedidos) + [_cls("Nico", "N/A")] if isinstance(_cls, type) else []
_resumen_malo = callable(_fn) and _fn(_con_malo)
_resumen_malo_ok = (
    isinstance(_resumen_malo, dict)
    and abs(float(_resumen_malo.get("total_facturado", -1)) - 175.0) < 1e-9
    and _resumen_malo.get("pedidos_validos") == 3
    and _resumen_malo.get("clientes") == ["Ana", "Luis"]
)
__TEST_RESULTS__.append({
    "label": "Criterio: el pedido con total N/A se descarta sin romper nada",
    "ok": _resumen_malo_ok,
    "detail": f"Obtenido: {_resumen_malo}"
})

_descuento_ok = (
    isinstance(_cls, type)
    and _pedidos[0].aplicar_descuento(50) == 50
    and _pedidos[0].aplicar_descuento(0) == 100
    and _pedidos[0].aplicar_descuento(100) == 0
)
__TEST_RESULTS__.append({
    "label": "Criterio: descuento del 50 %, del 0 % y del 100 %",
    "ok": _descuento_ok,
    "detail": "100 con 50 % da 50, con 0 % da 100 y con 100 % da 0"
})

_rango_ok = (
    isinstance(_cls, type)
    and _pedidos[0].aplicar_descuento(150) == 100
    and _pedidos[0].aplicar_descuento(-10) == 100
)
__TEST_RESULTS__.append({
    "label": "Caso borde: porcentaje fuera de 0-100 se ignora",
    "ok": _rango_ok,
    "detail": "Con 150 o -10 debe devolver el total original (100)"
})

_cero_ok = (
    isinstance(_cls, type)
    and callable(_fn)
    and _fn([]) == {"total_facturado": 0.0, "pedidos_validos": 0, "clientes": []}
)
__TEST_RESULTS__.append({
    "label": "Caso borde: sin pedidos -> total 0.0, 0 válidos y lista de clientes vacía",
    "ok": _cero_ok,
    "detail": "La función no puede devolver None ni reventar con lista vacía"
})
`
    }
  }
};
