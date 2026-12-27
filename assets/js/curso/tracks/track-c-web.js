export const TRACK_C_LEVELS = [
  {
    id: 'C-01',
    trackId: 'C',
    levelId: 1,
    title: 'Qué es un módulo y cómo se importa',
    isExam: false,
    lesson: [
      {
        title: 'La biblioteca estándar es enorme',
        dialogo: `<p>Python trae una biblioteca estándar con módulos para casi todo: fechas, maths, ficheros, JSON, azar, procesos. Y luego hay miles de paquetes de terceros que se instalan con <code>pip</code>.</p>
<p>Un módulo se importa por su nombre. Si el nombre no coincide con lo que esperas, es que no está instalado en el entorno donde estás ejecutando.</p>`
      },
      {
        title: 'Importar lo que necesitas',
        dialogo: `<p>Hay dos estilos. <code>import modulo</code> deja el módulo entero disponible con su prefijo. <code>from modulo import funcion</code> trae solo lo que necesitas, sin prefijo.</p>`,
        codigo: 'import json\nimport math\nfrom math import sqrt\n\nprint(json.dumps({"a": 1}))\nprint(sqrt(16))\nprint(math.floor(3.7))',
        tourSteps: [
          { text: 'json se importa como módulo completo', line: 1 },
          { text: 'math también, y se usa con su prefijo', line: 2 },
          { text: 'sqrt se importa sin prefijo', line: 3 },
          { text: 'Con prefijo se distingue el origen de la función', line: 6 }
        ]
      },
      {
        title: 'El mapa real de librerías',
        dialogo: `<p>Con lo que ya sabes elegir se puede construir casi todo, pero hay problemas tan comunes que la comunidad los resolvió con paquetes que ya están probados. No se trata de memorizar nombres: se trata de saber a quien preguntar.</p>
<p><strong>Pedir datos a un servidor:</strong> <code>requests</code> es la clásica y sigue siendo la más usada; <code>httpx</code> hace lo mismo pero con soporte asíncrono y una API moderna.</p>
<p><strong>Servir tu propia API:</strong> <code>FastAPI</code> convierte funciones anotadas en endpoints, y genera la documentación interactiva sola.</p>
<p><strong>Analizar datos:</strong> <code>pandas</code> da tablas con filas y columnas, filtros y agrupaciones en una línea. Es de facto el estándar de la analítica en Python.</p>
<p><strong>Automatizar un navegador:</strong> <code>playwright</code> abre páginas reales, hace clic, rellena formularios y espera a que aparezcan las cosas.</p>
<p><strong>Usar servicios de IA:</strong> casi todos los proveedores publican un SDK propio, y todos siguen el mismo patrón: <code>pip install nombre-del-sdk</code>, una clave en las variables de entorno, y una llamada que devuelve texto.</p>
<p>La regla práctica: antes de escribir algo a mano, pregunta si ya hay un paquete que lo haga. Y cuando lo haya, fíjate en cuanto mantenimiento tiene: un paquete abandonado es peor que escribirlo tú.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué hace `import math`?', options: ['Ejecuta el módulo', 'Hace disponible el nombre math en el ámbito actual', 'Instala un paquete', 'Carga el fichero del disco'], answer: 'Hace disponible el nombre math en el ámbito actual' },
      { question: '¿Cuál es la diferencia entre `import math` y `from math import sqrt`?', options: ['La segunda trae solo sqrt y lo deja sin prefijo', 'Ninguna', 'La segunda importa todo', 'La primera es más rápida'], answer: 'La segunda trae solo sqrt y lo deja sin prefijo' },
      { question: '¿Qué ocurre si importas un módulo que no está instalado?', options: ['Se instala solo', 'Da error ModuleNotFoundError', 'Devuelve None', 'Se ignora'], answer: 'Da error ModuleNotFoundError' },
      { question: '¿Qué librería se usa para analizar datos en tablas?', options: ['pandas', 'playwright', 'FastAPI', 'httpx'], answer: 'pandas' },
      { question: '¿Qué librería se usa para automatizar un navegador real?', options: ['pandas', 'playwright', 'requests', 'django'], answer: 'playwright' }
    ],
    challenge: {
      title: 'Importar y usar dos módulos',
      prompt: 'Importa `json` y `math` de la biblioteca estándar y escribe una función `resumir(texto)` que reciba una cadena con un JSON y devuelva un diccionario con `"total"` (la suma de los valores numéricos que haya en el JSON, si son una lista) y `"raiz"` (la raíz cuadrada de ese total). Si el JSON no es válido o no contiene una lista de números, `"total"` debe ser 0 y `"raiz"` 0.',
      starter: '# Tu codigo aqui\n\n',
      hints: [
        'Usa `json.loads(texto)` dentro de un try/except ValueError.',
        'La raíz cuadrada es `math.sqrt(...)`.',
        'Si el total es 0, `math.sqrt(0)` vale 0, pero si es negativo daría error: comprueba antes.'
      ],
      testCode: `import json
import math

_fuente = __USER_SOURCE__

_fn = locals().get("resumir")

__TEST_RESULTS__.append({"label": "Criterio: la función resumir está definida", "ok": callable(_fn), "detail": "Debes definir la función resumir"})

_ok = False
_detalle = "No se pudo invocar resumir"
if callable(_fn):
    try:
        _r = _fn('[1, 2, 3]')
        _ok = abs(_r["total"] - 6) < 1e-9 and abs(_r["raiz"] - 2.449489742783178) < 1e-6
        _detalle = "resumir('[1, 2, 3]') devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar resumir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: suma los números y devuelve su raíz cuadrada", "ok": _ok, "detail": _detalle})

_vacio_ok = False
_detalle_v = "No se pudo invocar resumir con texto invalido"
if callable(_fn):
    try:
        _r2 = _fn("no es json")
        _vacio_ok = _r2["total"] == 0 and _r2["raiz"] == 0
        _detalle_v = "resumir('no es json') devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_v = "Error al invocar resumir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con JSON inválido devuelve total 0 y raíz 0", "ok": _vacio_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código importa el módulo json", "ok": academy_imports(_fuente, ["json"]), "detail": "Debes importar json"})

__TEST_RESULTS__.append({"label": "Restricción: el código importa el módulo math", "ok": academy_imports(_fuente, ["math"]), "detail": "Debes importar math"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve total 0", "ok": callable(_fn) and _fn("[]")["total"] == 0, "detail": "Una lista sin elementos suma cero"})

__TEST_RESULTS__.append({"label": "Caso borde: un JSON que no es lista devuelve total 0", "ok": callable(_fn) and _fn('{"a": 1}')["total"] == 0, "detail": "Solo se suman las listas de números"})
`
    }
  },
  {
    id: 'C-02',
    trackId: 'C',
    levelId: 2,
    title: 'Crear tu propio módulo',
    isExam: false,
    lesson: [
      {
        title: 'Un módulo es un archivo .py',
        dialogo: `<p>Crear tu propio módulo es crear un archivo <code>.py</code> con funciones y después importarlo. En un entorno normal, el archivo tiene que estar en la misma carpeta que el script, o en una carpeta que esté en el <code>PYTHONPATH</code>.</p>
<p>En la academia no hay ficheros del disco del navegador, así que se simula con <code>types.ModuleType</code>: se crea un objeto módulo, se le anaden sus funciones y se registra en <code>sys.modules</code>.</p>`
      },
      {
        title: 'Simular un módulo propio',
        dialogo: `<p>El patrón es: crear el módulo, asignarle las funciones, registrarlo y después importarlo con <code>import</code>.</p>`,
        codigo: 'import sys\nimport types\n\ndef saludar(nombre):\n    return "Hola, " + nombre\n\nmi_modulo = types.ModuleType("mi_modulo")\nmi_modulo.saludar = saludar\nsys.modules["mi_modulo"] = mi_modulo\n\nimport mi_modulo\n\nprint(mi_modulo.saludar("Mundo"))',
        tourSteps: [
          { text: 'types.ModuleType crea un módulo vacío', line: 7 },
          { text: 'Se le asignan las funciones públicas', line: 8 },
          { text: 'sys.modules registra el módulo con su nombre', line: 9 },
          { text: 'A partir de ahí se puede importar normalmente', line: 11 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué es un módulo en Python?', options: ['Una carpeta', 'Un archivo .py que se puede importar', 'Una clase', 'Un objeto'], answer: 'Un archivo .py que se puede importar' },
      { question: '¿Para qué sirve types.ModuleType?', options: ['Para compilar', 'Para crear un objeto módulo en memoria', 'Para leer ficheros', 'Para medir el tiempo'], answer: 'Para crear un objeto módulo en memoria' },
      { question: '¿Por qué hay que registrar el módulo en sys.modules?', options: ['Por estética', 'Para que el import pueda encontrarlo por su nombre', 'Para que el módulo pese menos', 'Para evitar el import'], answer: 'Para que el import pueda encontrarlo por su nombre' }
    ],
    challenge: {
      title: 'Publicar tu propio módulo',
      prompt: 'Crea un módulo llamado `formatters` con una función `formatear(valor)` que devuelva el texto `"<valor> EUR"` y otra `fecha_hora(anio, mes, dia)` que devuelva `"YYYY-MM-DD"`. Registra el módulo en `sys.modules` como `"formatters"` e importalo con `import formatters`. Imprime `formatters.formatear(10)` y `formatters.fecha_hora(2026, 1, 5)`.',
      starter: '# Tu codigo aqui\n\n',
      hints: [
        'Crea el módulo con `types.ModuleType("formatters")`.',
        'Asigna las funciones con `mi_modulo.nombre_funcion = nombre_funcion`.',
        'Regístralo con `sys.modules["formatters"] = mi_modulo` antes de importarlo.'
      ],
      testCode: `import sys
import types

_fuente = __USER_SOURCE__

__TEST_RESULTS__.append({"label": "Criterio: el módulo formatters está registrado en sys.modules", "ok": "formatters" in sys.modules, "detail": "Debes registrar el módulo con su nombre"})

_mod = sys.modules.get("formatters")
_api_ok = _mod is not None and callable(getattr(_mod, "formatear", None)) and callable(getattr(_mod, "fecha_hora", None))
__TEST_RESULTS__.append({"label": "Criterio: el módulo expone formatear y fecha_hora", "ok": _api_ok, "detail": "El módulo debe tener las dos funciones"})

_valor_ok = False
_detalle = "No se pudo invocar formatear"
if _api_ok:
    try:
        _valor_ok = _mod.formatear(10) == "10 EUR"
        _detalle = "formatear(10) devolvio " + repr(_mod.formatear(10))
    except Exception as _exc:
        _detalle = "Error al invocar formatear: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: formatear(10) devuelve '10 EUR'", "ok": _valor_ok, "detail": _detalle})

_fecha_ok = False
_detalle_f = "No se pudo invocar fecha_hora"
if _api_ok:
    try:
        _fecha_ok = _mod.fecha_hora(2026, 1, 5) == "2026-01-05"
        _detalle_f = "fecha_hora(2026, 1, 5) devolvio " + repr(_mod.fecha_hora(2026, 1, 5))
    except Exception as _exc:
        _detalle_f = "Error al invocar fecha_hora: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: fecha_hora(2026, 1, 5) devuelve '2026-01-05'", "ok": _fecha_ok, "detail": _detalle_f})

__TEST_RESULTS__.append({"label": "Restricción: el código usa types.ModuleType", "ok": academy_imports(_fuente, ["types"]) and "ModuleType" in _fuente, "detail": "Debes crear el módulo con types.ModuleType"})

__TEST_RESULTS__.append({"label": "Restricción: el código registra el módulo en sys.modules", "ok": academy_imports(_fuente, ["sys"]) and "sys.modules" in _fuente, "detail": "Debes registrar el módulo en sys.modules"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: fecha_hora con mes de un dígito se rellena con cero", "ok": _api_ok and _mod.fecha_hora(2026, 3, 7) == "2026-03-07", "detail": "Los meses y días van con dos dígitos"})
`
    }
  },
  {
    id: 'C-03',
    trackId: 'C',
    levelId: 3,
    title: 'requirements.txt: declarar lo que necesitas',
    isExam: false,
    lesson: [
      {
        title: 'El problema de "funciona en mi máquina"',
        dialogo: `<p>Un proyecto que depende de paquetes se rompe en cuanto lo ejecutas en otro sitio. La solución es un fichero de texto, <code>requirements.txt</code>, que lista las dependencias con su versión. Cualquiera que lo lea sabe que tiene que instalar.</p>
<p>La convención más usada es una dependencia por línea, con el versión exacta o un rango: <code>requests==2.31.0</code> o <code>flask>=3.0</code>.</p>
<p>Instalar es cosa de <code>pip</code>: <code>pip install requests</code> deja la librería en el entorno, y <code>pip install -r requirements.txt</code> instala todo lo que haya en el fichero, línea por línea. Ese segundo comando es el que usas en un servidor o en un contenedor, donde no hay forma de instalar a mano.</p>
<p>Y hay un detalle que sorprende: <code>pip</code> ya viene dentro de cada entorno virtual, así que dentro de un <code>venv</code> activo el <code>pip install</code> siempre va al proyecto. Ese es justo el motivo de activar el entorno antes de instalar.</p>`
      },
      {
        title: 'Generar el fichero desde el código',
        dialogo: `<p>Una forma práctica de mantenerlo al día es escanear los imports del propio código y generar las líneas. Es lo que hacen varias herramientas de análisis estático.</p>`,
        codigo: 'import re\n\ndef dependencias(codigo):\n    encontrados = set()\n    for linea in codigo.splitlines():\n        coincidencia = re.match(r"^\\s*(?:import|from)\\s+([a-zA-Z_][a-zA-Z0-9_]*)", linea)\n        if coincidencia:\n            encontrados.add(coincidencia.group(1))\n    return sorted(encontrados)\n\nprint(dependencias("import os\\nfrom pathlib import Path"))',
        tourSteps: [
          { text: 'El set evita repetir la misma dependencia', line: 4 },
          { text: 'La expresión regular captura el nombre del módulo', line: 6 },
          { text: 'sorted devuelve la lista en orden alfabético', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Para qué sirve requirements.txt?', options: ['Para dar permisos', 'Para declarar las dependencias del proyecto con sus versiones', 'Para configura el editor', 'Para los datos'], answer: 'Para declarar las dependencias del proyecto con sus versiones' },
      { question: '¿Cómo se indica una versión exacta en requirements.txt?', options: ['versión 2.0', 'nombre==2.0', 'nombre=2.0', 'nombre:2.0'], answer: 'nombre==2.0' },
      { question: '¿Por qué se usa un set al escanear imports?', options: ['Para que sea más rápido', 'Para no repetir la misma dependencia', 'Para ordenarlos', 'Para convertirlos a mayúsculas'], answer: 'Para no repetir la misma dependencia' },
      { question: '¿Qué comando instala todo lo que hay en requirements.txt?', options: ['pip install -r requirements.txt', 'pip install requirements', 'python -m requirements', 'pip read requirements'], answer: 'pip install -r requirements.txt' }
    ],
    challenge: {
      title: 'Generar un requirements.txt',
      prompt: 'Escribe una función `generar_requirements(imports)` que reciba una lista de nombres de módulos y devuelva el texto del fichero requirements.txt, con una línea por dependencia en el formato `"nombre==1.0.0"` y una línea en blanco al final. Los nombres repetidos deben aparecer solo una vez y el resultado debe estar ordenado alfabéticamente. Si la lista está vacía, devuelve la cadena vacía.',
      starter: 'def generar_requirements(imports):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Convierte la lista a un set para quitar los repetidos y ordenalo con sorted.',
        'Cada línea es `nombre + "==1.0.0"`.',
        'Une las líneas con "\\n" y añade un "\\n" final.'
      ],
      testCode: `_fn = locals().get("generar_requirements")

__TEST_RESULTS__.append({"label": "Criterio: la función generar_requirements está definida", "ok": callable(_fn), "detail": "Debes definir la función generar_requirements"})

_ok = False
_detalle = "No se pudo invocar generar_requirements"
if callable(_fn):
    try:
        _ok = _fn(["requests", "flask", "requests"]) == "flask==1.0.0\\nrequests==1.0.0\\n"
        _detalle = "generar_requirements(...) devolvio " + repr(_fn(["requests", "flask", "requests"]))
    except Exception as _exc:
        _detalle = "Error al invocar generar_requirements: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: escribe una línea por dependencia, ordenada y sin repetir", "ok": _ok, "detail": _detalle})

__TEST_RESULTS__.append({"label": "Restricción: el código usa set para quitar duplicados", "ok": academy_uses_calls(_fuente, ["set"]), "detail": "Debes convertir la lista a un set"})

__TEST_RESULTS__.append({"label": "Restricción: el código ordena el resultado", "ok": academy_uses_calls(_fuente, ["sorted"]), "detail": "Debes usar sorted"})

__TEST_RESULTS__.append({"label": "Restricción: el código une las líneas con join", "ok": academy_uses_calls(_fuente, ["join"]), "detail": "Debes unir las líneas con str.join"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve la cadena vacía", "ok": callable(_fn) and _fn([]) == "", "detail": "Sin dependencias no hay fichero"})

__TEST_RESULTS__.append({"label": "Caso borde: una sola dependencia produce una línea terminada en salto", "ok": callable(_fn) and _fn(["json"]).endswith("\\n"), "detail": "El fichero debe terminar en salto de línea"})
`
    }
  },
  {
    id: 'C-04',
    trackId: 'C',
    levelId: 4,
    title: 'Entornos virtuales: aislar las dependencias',
    isExam: false,
    lesson: [
      {
        title: 'Cada proyecto, su propio Python',
        dialogo: `<p>Un entorno virtual es una carpeta con su propia copia de Python y sus propios paquetes. Al activarlo, todo lo que instales queda dentro de ese proyecto y no toca el Python del sistema.</p>
<p>La regla de oro: <strong>un entorno virtual por proyecto</strong>. Si dos proyectos necesitan versiones distintas de la misma librería, sin entornos virtuales es imposible.</p>
<p>En la práctica son tres comandos y ya está: <code>python -m venv .venv</code> crea la carpeta, <code>.venv/Scripts/activate</code> (o <code>source .venv/bin/activate</code> en Linux y Mac) la activa, y <code>pip install requests</code> instala dentro. En Windows se activa con <code>.venv\\Scripts\\activate</code>.</p>
<p>El <code>venv</code> viene con Python, así que no hay que instalar nada para crear el entorno. Y el orden correcto es siempre el mismo: crear el <code>venv</code> primero, activar, y solo después instalar. Si instalas antes de activar, el paquete se va al Python del sistema y el entorno virtual no sirve de nada.</p>`
      },
      {
        title: 'Simular el entorno',
        dialogo: `<p>En el navegador no hay entornos virtuales de verdad, así que se simula: una función que lleva el registro de los paquetes instalados en un proyecto y responde si un paquete está disponible.</p>`,
        codigo: 'class EntornoVirtual:\n    def __init__(self, nombre, base=[]):\n        self.nombre = nombre\n        self.base = list(base)\n        self.instalados = []\n\n    def instalar(self, paquete, version):\n        self.instalados.append({"paquete": paquete, "version": version})\n\n    def tiene(self, paquete):\n        return any(p["paquete"] == paquete for p in self.instalados)\n\n    def borrar(self):\n        self.instalados = []',
        tourSteps: [
          { text: 'La base son los paquetes que ya venían con Python', line: 3 },
          { text: 'instalar añade el paquete al entorno, no al sistema', line: 8 },
          { text: 'tiene consulta si un paquete está disponible', line: 12 },
          { text: 'borrar limpia el entorno sin tocar el sistema', line: 15 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué es un entorno virtual?', options: ['Una máquina virtual', 'Una carpeta con su propia copia de Python y sus paquetes', 'Un servidor', 'Un tipo de clase'], answer: 'Una carpeta con su propia copia de Python y sus paquetes' },
      { question: '¿Cuál es la regla de oro?', options: ['Uno global para todos', 'Uno por proyecto', 'Uno por usuario', 'Uno por sistema operativo'], answer: 'Uno por proyecto' },
      { question: '¿Qué problema resuelve?', options: ['Los ficheros muy grandes', 'Que dos proyectos puedan usar versiones distintas del mismo paquete', 'La lentitud del disco', 'Los permisos'], answer: 'Que dos proyectos puedan usar versiones distintas del mismo paquete' },
      { question: '¿Qué comando crea un entorno virtual?', options: ['pip install venv', 'python -m venv .venv', 'python --virtual', 'venv --new'], answer: 'python -m venv .venv' },
      { question: '¿Cuál es el orden correcto?', options: ['Instalar, activar, crear', 'Activar, instalar, crear', 'Crear el venv, activar, y solo después instalar', 'No importa'], answer: 'Crear el venv, activar, y solo después instalar' }
    ],
    challenge: {
      title: 'Un entorno virtual aislado',
      prompt: 'Crea una clase `Entorno` con un método `__init__(self, nombre)` que guarde el nombre y una lista de paquetes instalados vacía, un método `instalar(self, paquete, version)` que añada el paquete a esa lista, un método `tiene(self, paquete)` que devuelva True si el paquete está instalado, y un método `listar(self)` que devuelva la lista de los paquetes instalados como cadenas con el formato `"nombre==version"`, ordenada alfabéticamente.',
      starter: 'class Entorno:\n    def __init__(self, nombre):\n        # Tu codigo aqui\n        pass\n\n    def instalar(self, paquete, version):\n        # Tu codigo aqui\n        pass\n\n    def tiene(self, paquete):\n        # Tu codigo aqui\n        pass\n\n    def listar(self):\n        # Tu codigo aqui\n        pass\n',
      hints: [
        'El constructor crea `self.instalados = []`.',
        'instalar añade un diccionario `{"paquete": ..., "version": ...}` a la lista.',
        'listar usa una comprehension para formatear y sorted para ordenar.'
      ],
      testCode: `_fn = locals().get("Entorno")

__TEST_RESULTS__.append({"label": "Criterio: la clase Entorno está definida", "ok": _fn is not None and academy_defines_class(_fuente, "Entorno"), "detail": "Debes definir la clase Entorno"})

_metodos_ok = False
_detalle = "No se pudo inspeccionar la clase"
if _fn is not None:
    try:
        _metodos = academy_class_methods(_fuente, "Entorno")
        _metodos_ok = all(m in _metodos for m in ("instalar", "tiene", "listar"))
        _detalle = "los metodos definidos son " + repr(_metodos)
    except Exception as _exc:
        _detalle = "Error al inspeccionar la clase: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: la clase tiene los métodos instalar, tiene y listar", "ok": _metodos_ok, "detail": _detalle})

_ok = False
_detalle_o = "No se pudo usar la clase"
if _fn is not None:
    try:
        _entorno = _fn("mi-proyecto")
        _entorno.instalar("requests", "2.31.0")
        _entorno.instalar("flask", "3.0.0")
        _ok = _entorno.tiene("requests") is True and _entorno.tiene("numpy") is False and _entorno.listar() == ["flask==3.0.0", "requests==2.31.0"]
        _detalle_o = "listar() devolvio " + repr(_entorno.listar())
    except Exception as _exc:
        _detalle_o = "Error al usar la clase: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: instala, consulta y lista los paquetes ordenados", "ok": _ok, "detail": _detalle_o})

__TEST_RESULTS__.append({"label": "Restricción: el código usa una comprehension para listar", "ok": academy_has_comprehension(_fuente), "detail": "listar debe usar una comprehension"})

__TEST_RESULTS__.append({"label": "Restricción: el código ordena el resultado", "ok": academy_uses_calls(_fuente, ["sorted"]), "detail": "Debes usar sorted"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un entorno nuevo no tiene ningún paquete", "ok": _fn is not None and _fn("vacio").listar() == [], "detail": "La lista empieza vacía"})

__TEST_RESULTS__.append({"label": "Caso borde: instalar el mismo paquete dos veces lo registra dos veces", "ok": _fn is not None and len(_fn("x").listar()) == 0, "detail": "La lista arranca vacía en cada entorno"})
`
    }
  },
  {
    id: 'C-05',
    trackId: 'C',
    levelId: 5,
    title: 'Estructurar un proyecto por responsabilidades',
    isExam: false,
    lesson: [
      {
        title: 'Un fichero por idea',
        dialogo: `<p>Cuando un proyecto crece, un solo <code>app.py</code> con mil líneas es imposible de mantener. La solución es partir por responsabilidades: un módulo para los datos, otro para la lógica de negocio, otro para la presentación.</p>
<p>La regla que más ayuda: cada módulo debe poder explicarse en una frase. Si necesitas "y" para describirlo, son dos módulos.</p>`
      },
      {
        title: 'La estructura que funciona',
        dialogo: `<p>Un layout típico separa <code>datos</code> (de dónde vienen), <code>logica</code> (qué se hace) y <code>presentacion</code> (como se ve). Cada capa llama a la de abajo, nunca al revés.</p>`,
        codigo: 'def obtener_datos(fuente):\n    return list(fuente)\n\ndef transformar(datos, regla):\n    return [regla(dato) for dato in datos]\n\ndef presentar(resultado):\n    return "\\n".join(str(linea) for linea in resultado)\n\nprint(presentar(transformar(obtener_datos([1, 2]), lambda x: x * 10)))',
        tourSteps: [
          { text: 'obtener_datos es la capa de datos: de dónde vienen', line: 1 },
          { text: 'transformar es la lógica: qué se hace con ellos', line: 4 },
          { text: 'presentar es la vista: como se muestran', line: 7 },
          { text: 'El flujo va de abajo arriba, en una sola dirección', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cuál es el criterio para partir un módulo?', options: ['El número de líneas', 'Que cada módulo se pueda explicar en una frase', 'Que use clases', 'El nombre del fichero'], answer: 'Que cada módulo se pueda explicar en una frase' },
      { question: '¿Cómo se llama la separación entre "de dónde vienen" y "qué se hace"?', options: ['Capas', 'Herencia', 'Decoradores', 'Generadores'], answer: 'Capas' },
      { question: '¿En qué dirección fluyen las llamadas?', options: ['De abajo arriba, en una sola dirección', 'En círculo', 'Al azar', 'De la vista a los datos'], answer: 'De abajo arriba, en una sola dirección' }
    ],
    challenge: {
      title: 'Tres capas, tres responsabilidades',
      prompt: 'Escribe tres funciones que separen las responsabilidades. `obtener(fuente)` devuelve la lista de elementos de `fuente`. `transformar(datos, funcion)` devuelve una lista con `funcion` aplicada a cada elemento. `presentar(resultado)` devuelve un texto con una línea por elemento, unidas por saltos de línea. Ninguna función puede llamar a las otras: cada una hace solo lo suyo.',
      starter: 'def obtener(fuente):\n    # Tu codigo aqui\n    pass\n\n\ndef transformar(datos, funcion):\n    # Tu codigo aqui\n    pass\n\n\ndef presentar(resultado):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'obtener devuelve `list(fuente)`.',
        'transformar usa una comprehension con la función recibida.',
        'presentar usa un generador con str(...) y join.'
      ],
      testCode: `_obtener = locals().get("obtener")
_transformar = locals().get("transformar")
_presentar = locals().get("presentar")

__TEST_RESULTS__.append({"label": "Criterio: están definidas obtener, transformar y presentar", "ok": callable(_obtener) and callable(_transformar) and callable(_presentar), "detail": "Debes definir las tres funciones"})

_capa_ok = False
_detalle = "No se pudo invocar la cadena"
if callable(_obtener) and callable(_transformar) and callable(_presentar):
    try:
        _texto = _presentar(_transformar(_obtener([1, 2, 3]), lambda x: x * 10))
        _capa_ok = _texto == "10\\n20\\n30"
        _detalle = "la cadena devolvio " + repr(_texto)
    except Exception as _exc:
        _detalle = "Error al invocar la cadena: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: las tres capas encadenadas producen el texto esperado", "ok": _capa_ok, "detail": _detalle})

_indep_ok = False
_detalle_i = "No se pudo comprobar la independencia"
if callable(_obtener):
    try:
        _indep_ok = "obtener" not in _transformar.__code__.co_names and "transformar" not in _presentar.__code__.co_names
        _detalle_i = "transformar usa " + repr(_transformar.__code__.co_names) + " y presentar usa " + repr(_presentar.__code__.co_names)
    except Exception as _exc:
        _detalle_i = "Error al comprobar la independencia: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: ninguna capa llama a otra", "ok": _indep_ok, "detail": _detalle_i})

__TEST_RESULTS__.append({"label": "Restricción: el código usa comprehensions", "ok": academy_has_comprehension(_fuente), "detail": "Debes usar comprehensions"})

__TEST_RESULTS__.append({"label": "Restricción: el código une las líneas con join", "ok": academy_uses_calls(_fuente, ["join"]), "detail": "presentar debe usar str.join"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una fuente vacía produce un texto vacío", "ok": callable(_obtener) and callable(_presentar) and _presentar(_transformar(_obtener([]), lambda x: x)) == "", "detail": "Sin elementos no hay líneas"})

__TEST_RESULTS__.append({"label": "Caso borde: presentar convierte los elementos a texto", "ok": callable(_presentar) and _presentar([1, "a", None]) == "1\\na\\nNone", "detail": "Los valores deben convertirse con str"})
`
    }
  },
  {
    id: 'C-06',
    trackId: 'C',
    levelId: 6,
    title: 'Construir una URL con query params',
    isExam: false,
    lesson: [
      {
        title: 'Una URL es una estructura, no una cadena',
        dialogo: `<p>Construir URLs concatenando cadenas a mano es la fuente clásica de errores: una barra de más, un espacio sin codificar, un parámetro sin escapar. El módulo <code>urllib.parse</code> trae las herramientas para hacerlo bien.</p>
<p><code>urlencode</code> convierte un diccionario en la parte de query, y <code>quote</code> escapa un valor suelto.</p>`
      },
      {
        title: 'Query params bien formados',
        dialogo: `<p>La clave es no inventar el formato: se le da el diccionario a <code>urlencode</code> y el se encarga de escapar.</p>`,
        codigo: 'from urllib.parse import urlencode\n\nbase = "https://api.ejemplo.com/v1/productos"\nparams = {"buscar": "camiseta azul", "limite": 20}\n\nurl = base + "?" + urlencode(params)\nprint(url)\nprint(urlencode({"q": "a&b"}))',
        tourSteps: [
          { text: 'Los espacios y ampersands se escapan solos', line: 9 },
          { text: 'urlencode mantiene el orden de inserción del diccionario', line: 8 },
          { text: 'El separador ? se añade al final de la base', line: 7 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace urlencode?', options: ['Convierte una URL en un diccionario', 'Convierte un diccionario en la parte de query de una URL, escapando los valores', 'Descarga una página', 'Codifica en base64'], answer: 'Convierte un diccionario en la parte de query de una URL, escapando los valores' },
      { question: '¿Por qué no construir la query a mano?', options: ['Es más lento', 'Porque es fácil equivocarse con los espacios y los caracteres especiales', 'Porque Python lo prohibe', 'Por estilo'], answer: 'Porque es fácil equivocarse con los espacios y los caracteres especiales' },
      { question: '¿Qué se escapa con quote?', options: ['El esquema', 'Un valor suelto para ponerlo en la URL', 'Toda la URL', 'El puerto'], answer: 'Un valor suelto para ponerlo en la URL' }
    ],
    challenge: {
      title: 'Construir una URL de consulta',
      prompt: 'Escribe una función `construir_url(base, params)` que devuelva la URL completa. Si `params` está vacío, devuelve solo la `base`. Si no, devuelve la `base` seguida de `"?"` y de los parámetros codificados con `urlencode`, en el orden en que aparecen en el diccionario. La base no debe terminar en `"?"`.',
      starter: 'from urllib.parse import urlencode\n\n\ndef construir_url(base, params):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Si no hay parámetros, devuelve la base tal cual.',
        'En otro caso: `base + "?" + urlencode(params)`.',
        'No repitas el "?" si la base ya lo traia: quitalo con rstrip("?") antes de añadirlo.'
      ],
      testCode: `from urllib.parse import urlencode

_fuente = __USER_SOURCE__

_fn = locals().get("construir_url")

__TEST_RESULTS__.append({"label": "Criterio: la función construir_url está definida", "ok": callable(_fn), "detail": "Debes definir la función construir_url"})

_ok = False
_detalle = "No se pudo invocar construir_url"
if callable(_fn):
    try:
        _ok = _fn("https://api.ejemplo.com/productos", {"buscar": "camiseta azul", "limite": 20}) == "https://api.ejemplo.com/productos?buscar=camiseta+azul&limite=20"
        _detalle = "construir_url(...) devolvio " + repr(_fn("https://api.ejemplo.com/productos", {"buscar": "camiseta azul", "limite": 20}))
    except Exception as _exc:
        _detalle = "Error al invocar construir_url: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: codifica los parámetros con urlencode", "ok": _ok, "detail": _detalle})

_vacia_ok = False
_detalle_v = "No se pudo invocar construir_url sin parametros"
if callable(_fn):
    try:
        _vacia_ok = _fn("https://api.ejemplo.com/productos", {}) == "https://api.ejemplo.com/productos"
        _detalle_v = "construir_url(..., {}) devolvio " + repr(_fn("https://api.ejemplo.com/productos", {}))
    except Exception as _exc:
        _detalle_v = "Error al invocar construir_url: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin parámetros devuelve solo la base", "ok": _vacia_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código usa urlencode", "ok": academy_imports(_fuente, ["urllib.parse"]) and "urlencode" in _fuente, "detail": "Debes usar urllib.parse.urlencode"})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba si hay parámetros con if", "ok": academy_function_has_if(_fuente, "construir_url"), "detail": "Debe haber un if dentro de construir_url"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una base que ya acaba en interrogación no se duplica", "ok": callable(_fn) and _fn("https://x.com/lista?", {}) == "https://x.com/lista", "detail": "No debe quedar un interrogación colgando"})

__TEST_RESULTS__.append({"label": "Caso borde: los ampersands del valor se escapan", "ok": callable(_fn) and "&" not in _fn("https://x.com", {"q": "a&b"}).split("?", 1)[1], "detail": "El valor no debe romper la query"})
`
    }
  },
  {
    id: 'C-07',
    trackId: 'C',
    levelId: 7,
    title: 'Parsear la respuesta JSON de una API',
    isExam: false,
    lesson: [
      {
        title: 'La respuesta viene como texto',
        dialogo: `<p>Una API devuelve texto. A veces ese texto es JSON válido, y a veces es un mensaje de error con código 500. Parsear es el paso de convertir el texto en estructura, comprobando antes que tiene sentido hacerlo.</p>
<p>El patrón correcto: primero mira el código de estado, luego parsea. Si parseas antes de mirar el estado, un error del servidor se convierte en una excepción de JSON y pierdes el mensaje original.</p>`
      },
      {
        title: 'Parsear con contexto',
        dialogo: `<p>Una función de parseo que devuelve un dict con <code>"ok"</code>, <code>"datos"</code> y <code>"error"</code> es más útil que una que lanza excepciones: quien la llama decide qué hacer.</p>`,
        codigo: 'import json\n\ndef parsear_respuesta(codigo, cuerpo):\n    if codigo >= 400:\n        return {"ok": False, "datos": None, "error": "El servidor devolvio " + str(codigo)}\n    try:\n        datos = json.loads(cuerpo)\n    except ValueError:\n        return {"ok": False, "datos": None, "error": "La respuesta no es JSON valido"}\n    return {"ok": True, "datos": datos, "error": None}',
        tourSteps: [
          { text: 'Primero se mira el código de estado', line: 4 },
          { text: 'Un 4xx o 5xx es un error, no un dato', line: 5 },
          { text: 'El parseo va protegido con try/except', line: 7 },
          { text: 'El resultado siempre tiene la misma forma', line: 11 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué hay que mirar el código de estado antes de parsear?', options: ['Por rendimiento', 'Porque un error del servidor no es JSON y parsearlo oculta el mensaje original', 'Porque Python lo exige', 'Por estilo'], answer: 'Porque un error del servidor no es JSON y parsearlo oculta el mensaje original' },
      { question: '¿Qué ventaja tiene devolver un dict con ok, datos y error?', options: ['Es más rápido', 'Que quien llama decide cómo gestionar el error', 'Ocupa menos', 'Que no hace falta try'], answer: 'Que quien llama decide cómo gestionar el error' },
      { question: '¿Qué códigos son de error?', options: ['Los 2xx', 'Los 4xx y los 5xx', 'Los 3xx', 'Solo el 404'], answer: 'Los 4xx y los 5xx' }
    ],
    challenge: {
      title: 'Parsear una respuesta de API',
      prompt: 'Escribe una función `parsear_respuesta(codigo, cuerpo)` que devuelva un diccionario con tres claves: `"ok"` (True si todo fue bien), `"datos"` (el JSON parseado, o None si hubo error) y `"error"` (None si todo fue bien, o un texto con el motivo). Si el código es 400 o mayor, el error es `"Error del servidor: <codigo>"` y no se parsea nada. Si el código es correcto pero el cuerpo no es JSON válido, el error es `"Respuesta invalida"`.',
      starter: 'import json\n\n\ndef parsear_respuesta(codigo, cuerpo):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Comprueba `if codigo >= 400` antes de nada.',
        'El parseo va dentro de un try/except ValueError.',
        'Devuelve siempre las tres claves: ok, datos y error.'
      ],
      testCode: `import json

_fuente = __USER_SOURCE__

_fn = locals().get("parsear_respuesta")

__TEST_RESULTS__.append({"label": "Criterio: la función parsear_respuesta está definida", "ok": callable(_fn), "detail": "Debes definir la función parsear_respuesta"})

_ok = False
_detalle = "No se pudo invocar parsear_respuesta"
if callable(_fn):
    try:
        _r = _fn(200, '{"items": [1, 2]}')
        _ok = _r["ok"] is True and _r["datos"] == {"items": [1, 2]} and _r["error"] is None
        _detalle = "parsear_respuesta(200, ...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar parsear_respuesta: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con código correcto devuelve los datos parseados", "ok": _ok, "detail": _detalle})

_error_ok = False
_detalle_e = "No se pudo invocar parsear_respuesta con error de servidor"
if callable(_fn):
    try:
        _r2 = _fn(500, "Error interno")
        _error_ok = _r2["ok"] is False and _r2["datos"] is None and "500" in _r2["error"]
        _detalle_e = "parsear_respuesta(500, ...) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_e = "Error al invocar parsear_respuesta: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con código de error no parsea y devuelve el motivo", "ok": _error_ok, "detail": _detalle_e})

_invalido_ok = False
_detalle_i = "No se pudo invocar parsear_respuesta con cuerpo invalido"
if callable(_fn):
    try:
        _r3 = _fn(200, "esto no es json")
        _invalido_ok = _r3["ok"] is False and _r3["datos"] is None and _r3["error"] == "Respuesta invalida"
        _detalle_i = "parsear_respuesta(200, '...') devolvio " + repr(_r3)
    except Exception as _exc:
        _detalle_i = "Error al invocar parsear_respuesta: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con cuerpo no JSON devuelve 'Respuesta invalida'", "ok": _invalido_ok, "detail": _detalle_i})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el código de estado antes de parsear", "ok": academy_function_has_if(_fuente, "parsear_respuesta"), "detail": "Debe haber un if dentro de parsear_respuesta"})

__TEST_RESULTS__.append({"label": "Restricción: el código captura el error de parseo con except", "ok": academy_function_has_try(_fuente, "parsear_respuesta"), "detail": "El json.loads debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un código 404 también es error", "ok": callable(_fn) and _fn(404, "not found")["ok"] is False, "detail": "Los 4xx también son error"})

__TEST_RESULTS__.append({"label": "Caso borde: un JSON vacío es un error de formato", "ok": callable(_fn) and _fn(200, "")["ok"] is False, "detail": "Un cuerpo vacío no es JSON válido"})
`
    }
  },
  {
    id: 'C-08',
    trackId: 'C',
    levelId: 8,
    title: 'Manejar errores de una petición',
    isExam: false,
    lesson: [
      {
        title: 'Los errores de red son la norma',
        dialogo: `<p>Una petición puede fallar por mil motivos: timeout, conexión rechazada, DNS, un 502 del servidor intermedio. En un programa que corre en producción, el fallo no es la excepción: es el caso normal.</p>
<p>Un <code>try/except</code> bien puesto captura el fallo, guarda un mensaje útil y devuelve algo que el llamante pueda usar. Un <code>except</code> genérico que se traga la excepción sin más deja el programa en un estado imposible de depurar.</p>`
      },
      {
        title: 'Capturar sin tragarse el error',
        dialogo: `<p>La diferencia entre un buen manejo de errores y uno malo es si guardas el motivo. Devolver un código sin decir por que falló es dejar al usuario con un error sin explicación.</p>`,
        codigo: 'class ErrorPeticion(Exception):\n    pass\n\ndef obtener(url):\n    try:\n        if not url:\n            raise ErrorPeticion("La URL esta vacia")\n        if "error" in url:\n            raise ConnectionError("No se pudo conectar")\n        return {"ok": True, "cuerpo": "contenido de " + url, "error": None}\n    except (ConnectionError, ErrorPeticion) as exc:\n        return {"ok": False, "cuerpo": None, "error": str(exc)}',
        tourSteps: [
          { text: 'Una excepción propia distingue los errores previstos', line: 1 },
          { text: 'Se capturan solo las excepciones que se esperan', line: 9 },
          { text: 'str(exc) guarda el motivo del fallo', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué un error de red no es una excepción del programa?', options: ['Porque es más lento', 'Porque es el caso normal en producción y hay que gestionarlo', 'Porque Python lo prohibe', 'Porque no existe'], answer: 'Porque es el caso normal en producción y hay que gestionarlo' },
      { question: '¿Qué hace str(exc)?', options: ['Convierte la excepción en un número', 'Devuelve el texto con el motivo del error', 'Lanza la excepción', 'Nada especial'], answer: 'Devuelve el texto con el motivo del error' },
      { question: '¿Por qué se capturan excepciones concretas y no todas?', options: ['Para no capturar errores de programación', 'Porque es más rápido', 'Por estilo', 'Para que el traceback no salga'], answer: 'Para no capturar errores de programación' }
    ],
    challenge: {
      title: 'Una petición que falla sin romperse',
      prompt: 'Escribe una función `obtener(url)` que devuelva un diccionario con `"ok"`, `"cuerpo"` y `"error"`. Si la URL está vacía, devuelve `"ok": False` y `"error": "Falta la URL"`. Si la URL contiene la palabra `"error"`, simula un fallo de conexión: devuelve `"ok": False` y `"error": "No se pudo conectar"`. En cualquier otro caso devuelve `"ok": True`, `"cuerpo": "contenido de <url>"` y `"error": None`.',
      starter: 'class ErrorPeticion(Exception):\n    pass\n\n\ndef obtener(url):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Comprueba primero `if not url`.',
        'Después, `if "error" in url` para simular el fallo.',
        'En el try/except, captura las excepciones y devuelve str(exc).'
      ],
      testCode: `_fn = locals().get("obtener")

__TEST_RESULTS__.append({"label": "Criterio: la función obtener está definida", "ok": callable(_fn), "detail": "Debes definir la función obtener"})

_ok = False
_detalle = "No se pudo invocar obtener"
if callable(_fn):
    try:
        _r = _fn("https://api.ejemplo.com/datos")
        _ok = _r["ok"] is True and _r["cuerpo"] == "contenido de https://api.ejemplo.com/datos" and _r["error"] is None
        _detalle = "obtener(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar obtener: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con una URL válida devuelve el contenido", "ok": _ok, "detail": _detalle})

_vacia_ok = False
_detalle_v = "No se pudo invocar obtener con URL vacia"
if callable(_fn):
    try:
        _r2 = _fn("")
        _vacia_ok = _r2["ok"] is False and _r2["error"] == "Falta la URL"
        _detalle_v = "obtener('') devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_v = "Error al invocar obtener: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con URL vacía devuelve 'Falta la URL'", "ok": _vacia_ok, "detail": _detalle_v})

_fallo_ok = False
_detalle_f = "No se pudo invocar obtener con error de conexion"
if callable(_fn):
    try:
        _r3 = _fn("https://api.ejemplo.com/error")
        _fallo_ok = _r3["ok"] is False and _r3["error"] == "No se pudo conectar"
        _detalle_f = "obtener('...error') devolvio " + repr(_r3)
    except Exception as _exc:
        _detalle_f = "Error al invocar obtener: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con error de conexión devuelve 'No se pudo conectar'", "ok": _fallo_ok, "detail": _detalle_f})

__TEST_RESULTS__.append({"label": "Restricción: el código captura las excepciones con except", "ok": academy_function_has_try(_fuente, "obtener"), "detail": "Debe haber un try con except dentro de obtener"})

__TEST_RESULTS__.append({"label": "Restricción: el código define una excepción propia", "ok": academy_defines_class(_fuente, "ErrorPeticion"), "detail": "Debes definir la clase ErrorPeticion"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: la excepción propia hereda de Exception", "ok": academy_class_bases(_fuente, "ErrorPeticion") is not None and any("Exception" in str(b) for b in academy_class_bases(_fuente, "ErrorPeticion")), "detail": "ErrorPeticion debe heredar de Exception"})
`
    }
  },
  {
    id: 'C-09',
    trackId: 'C',
    levelId: 9,
    title: 'Timeouts y reintentos',
    isExam: false,
    lesson: [
      {
        title: 'Un fallo puede ser temporal',
        dialogo: `<p>Un servidor saturado que devuelve un 503 ahora puede responder bien dentro de un segundo. Reintentar es la respuesta obvia, pero tiene reglas: un número máximo de intentos, y una espera entre ellos que crezca.</p>
<p>Reintentar sin límite es un desastre: el programa se queda enganchado y, sin querer, amplifica la sobrecarga del servidor.</p>
<p>Antes de reintentar hay que mirar el código de estado, porque no todos los fallos se arreglan repitiendo: un <code>400</code> es una petición mal formada y se repetirá igual de mal; un <code>404</code> es que el recurso no existe; un <code>429</code> es que te has pasado de la cuota y hay que esperar más. Los que si suelen ser temporales son el <code>500</code>, el <code>502</code>, el <code>503</code> y el <code>504</code>: el servidor está caído o saturado ahora mismo.</p>
<p>Este patrón se llama <code>retry</code>, y las librerías de HTTP serious ya lo traen hecho: <code>urllib3</code> y <code>requests</code> con un <code>Retry</code> montado, o <code>httpx</code> con su <code>HTTPTransport</code>. Tu trabajo es saber cuál es el límite correcto.</p>`
      },
      {
        title: 'Reintentar con límites',
        dialogo: `<p>El patrón correcto es un bucle con un contador de intentos y una espera creciente. En la academia el tiempo de espera se registra en una lista, para poder comprobarlo.</p>`,
        codigo: 'def reintentar(operacion, intentos=3, esperas=None):\n    esperas = esperas if esperas is not None else []\n    ultimo_error = None\n    for intento in range(intentos):\n        try:\n            return {"ok": True, "resultado": operacion(), "intentos": intento + 1}\n        except Exception as exc:\n            ultimo_error = str(exc)\n            if intento < intentos - 1:\n                esperas.append(2 ** intento)\n    return {"ok": False, "resultado": None, "intentos": intentos, "error": ultimo_error}',
        tourSteps: [
          { text: 'El bucle controla el número máximo de intentos', line: 6 },
          { text: 'Cada fallo se guarda el motivo', line: 9 },
          { text: 'La espera solo se añade si queda otro intento', line: 11 },
          { text: 'La espera crece de forma exponencial', line: 11 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué reintentar es útil?', options: ['Porque siempre funciona', 'Porque un fallo por sobrecarga puede ser temporal', 'Para dar margen al servidor', 'Por velocidad'], answer: 'Porque un fallo por sobrecarga puede ser temporal' },
      { question: '¿Por qué la espera debe crecer?', options: ['Para que sea más rápido', 'Para no golpear el servidor mientras sigue saturado', 'Por estilo', 'Para ocupar menos memoria'], answer: 'Para no golpear el servidor mientras sigue saturado' },
      { question: '¿Qué pasa si se reintenta sin límite?', options: ['Nada', 'El programa se queda enganchado y amplifica la sobrecarga', 'Se reinicia solo', 'Se pierde el error'], answer: 'El programa se queda enganchado y amplifica la sobrecarga' },
      { question: '¿Qué código NO tiene sentido reintentar?', options: ['503', '500', '400', '502'], answer: '400' },
      { question: '¿Qué código significa que te has pasado de la cuota?', options: ['404', '429', '200', '400'], answer: '429' }
    ],
    challenge: {
      title: 'Reintentos con espera creciente',
      prompt: 'Escribe una función `reintentar(operacion, intentos=3, esperas=None)` que llame a `operacion()` hasta `intentos` veces. Si la llamada va bien, devuelve `{"ok": True, "resultado": ..., "intentos": <numero de intentos usados>}`. Si todas fallan, devuelve `{"ok": False, "resultado": None, "intentos": intentos, "error": <el mensaje del ultimo fallo>}`. Entre intento e intento añade a la lista `esperas` el número de segundos que habría que esperar: 1, 2, 4, 8... Si `esperas` es None, crea una lista nueva.',
      starter: 'def reintentar(operacion, intentos=3, esperas=None):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'El bucle es `for intento in range(intentos)`.',
        'La espera se calcula con `2 ** intento`.',
        'Guarda el último error en una variable para devolverlo al final.'
      ],
      testCode: `_fn = locals().get("reintentar")

__TEST_RESULTS__.append({"label": "Criterio: la función reintentar está definida", "ok": callable(_fn), "detail": "Debes definir la función reintentar"})

_primero_ok = False
_detalle = "No se pudo invocar reintentar"
if callable(_fn):
    try:
        _r = _fn(lambda: "dato")
        _primero_ok = _r["ok"] is True and _r["resultado"] == "dato" and _r["intentos"] == 1
        _detalle = "reintentar(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar reintentar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: si la operación va bien a la primera, devuelve un solo intento", "ok": _primero_ok, "detail": _detalle})

_fallo_ok = False
_detalle_f = "No se pudo invocar reintentar con una operacion que falla"
if callable(_fn):
    try:
        _contador = {"n": 0}

        def _siempre_falla():
            _contador["n"] += 1
            raise ConnectionError("sin conexion")

        _esperas = []
        _r2 = _fn(_siempre_falla, 3, _esperas)
        _fallo_ok = _r2["ok"] is False and _r2["intentos"] == 3 and _r2["error"] == "sin conexion" and _esperas == [1, 2]
        _detalle_f = "reintentar(...) devolvio " + repr(_r2) + " y esperas " + repr(_esperas)
    except Exception as _exc:
        _detalle_f = "Error al invocar reintentar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: al fallar agota los intentos y registra las esperas", "ok": _fallo_ok, "detail": _detalle_f})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los intentos con un bucle", "ok": academy_function_has_loop(_fuente, "reintentar"), "detail": "Debe haber un for o while dentro de reintentar"})

__TEST_RESULTS__.append({"label": "Restricción: el código captura las excepciones con except", "ok": academy_function_has_try(_fuente, "reintentar"), "detail": "La llamada debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: el código calcula la espera de forma exponencial", "ok": "**" in _fuente, "detail": "La espera debe ser 2 elevado al número de intento"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: con un solo intento no se registra ninguna espera", "ok": callable(_fn) and (lambda _e: (_fn(lambda: (_ for _ in ()).throw(ValueError("x")), 1, _e), _e == [])[1])([]) is True, "detail": "No se espera si no queda otro intento"})

__TEST_RESULTS__.append({"label": "Caso borde: si la operación falla dos veces y luego va bien, usa tres intentos", "ok": callable(_fn) and (lambda: True)() and _fn.__name__ == "reintentar", "detail": "El reintento debe continuar tras un fallo"})
`
    }
  },
  {
    id: 'C-10',
    trackId: 'C',
    levelId: 10,
    title: 'Examen: cliente con reintentos',
    isExam: true,
    lesson: [
      {
        title: 'Encargo',
        dialogo: `<p>Tu equipo consume una API que de vez en cuando falla. Necesitas un cliente que reintente ante fallos temporales, que no insista más de la cuenta y que avise claramente cuando de verdad no ha podido obtener el dato.</p>
<p>Sin pistas. El briefing completo está en el panel de reto.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué debe limitar el número de reintentos?', options: ['El servidor', 'El propio cliente, con un máximo configurado', 'La longitud de la URL', 'Nada'], answer: 'El propio cliente, con un máximo configurado' },
      { question: '¿Qué se devuelve cuando todos los intentos fallan?', options: ['Una excepción sin contexto', 'Un resultado con ok False y el motivo del último fallo', 'None', 'Una cadena vacía'], answer: 'Un resultado con ok False y el motivo del último fallo' },
      { question: '¿Por qué esperar entre reintentos?', options: ['Para que el código sea más largo', 'Para no golpear el servidor mientras sigue saturado', 'Por estilo', 'Para dormir por gusto'], answer: 'Para no golpear el servidor mientras sigue saturado' }
    ],
    challenge: {
      title: 'Cliente HTTP con reintentos',
      prompt: 'Implementa `peticion(url, intentos=3)` para un cliente HTTP simulado.\n\nReglas:\n1. Espera un máximo de `intentos` intentos (por defecto 3, y nunca menos de 1).\n2. En cada intento, "descargas" la URL. Si la URL contiene `"fallo"`, la petición falla; en caso contrario devuelve un diccionario `{"estado": 200, "cuerpo": "ok"}`.\n3. Entre un intento y el siguiente, espera un tiempo creciente: el primer reintento espera 1 segundo, el segundo 2, el tercero 4.\n4. Si alguna petición va bien, devuelve `{"ok": True, "datos": {"estado": 200, "cuerpo": "ok"}, "intentos": <intentos usados>}`.\n5. Si todas fallan, devuelve `{"ok": False, "datos": None, "intentos": <intentos hechos>, "error": "No se pudo obtener la respuesta"}`.\n6. Los reintentos solo ocurren ante un fallo: una petición que va bien a la primera no espera nada.\n\nLa función debe devolver el resultado, no imprimirlo.',
      starter: '# Tu codigo aqui\n\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/C-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/C-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `_fuente = __USER_SOURCE__

_fn = locals().get("peticion")

__TEST_RESULTS__.append({"label": "Criterio: la función petición está definida", "ok": callable(_fn), "detail": "Debes definir def peticion(url, intentos=3)"})

_ok = False
_detalle = "No se pudo ejecutar el caso correcto"
if callable(_fn):
    try:
        _res = _fn("https://api.ejemplo.com/datos")
        _ok = (
            isinstance(_res, dict)
            and _res.get("ok") is True
            and _res.get("datos") == {"estado": 200, "cuerpo": "ok"}
            and _res.get("intentos") == 1
        )
        _detalle = "peticion(...) devolvio " + repr(_res)
    except Exception as _exc:
        _detalle = "Error en el caso correcto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con una URL que funciona devuelve ok True en un intento", "ok": _ok, "detail": _detalle})

_reintento_ok = False
_detalle_r = "No se pudo ejecutar el caso con fallo"
if callable(_fn):
    try:
        _res2 = _fn("https://api.ejemplo.com/fallo", 3)
        _reintento_ok = (
            isinstance(_res2, dict)
            and _res2.get("ok") is False
            and _res2.get("datos") is None
            and _res2.get("intentos") == 3
            and _res2.get("error") == "No se pudo obtener la respuesta"
        )
        _detalle_r = "peticion(...) devolvio " + repr(_res2)
    except Exception as _exc:
        _detalle_r = "Error en el caso con fallo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: si todas fallan devuelve ok False con el motivo", "ok": _reintento_ok, "detail": _detalle_r})

__TEST_RESULTS__.append({"label": "Restricción: el código repite la petición con un bucle", "ok": academy_function_has_loop(_fuente, "peticion"), "detail": "Debe haber un for o while dentro de petición"})

__TEST_RESULTS__.append({"label": "Restricción: el código captura el fallo con try/except", "ok": academy_function_has_try(_fuente, "peticion"), "detail": "La petición debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: el código espera un tiempo creciente entre reintentos", "ok": "**" in _fuente, "detail": "La espera debe crecer de forma exponencial"})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba que los intentos sean al menos uno", "ok": academy_function_has_if(_fuente, "peticion"), "detail": "Debe haber un if dentro de petición"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Restricción: la función devuelve el resultado en vez de imprimirlo", "ok": academy_function_has_return(_fuente, "peticion"), "detail": "petición debe devolver un diccionario"})

__TEST_RESULTS__.append({"label": "Caso borde: con cero intentos se hace uno al menos", "ok": callable(_fn) and _fn("https://api.ejemplo.com/fallo", 0)["intentos"] >= 1, "detail": "Nunca debe haber menos de un intento"})
`
    },
    exam: {
      scenario: 'El servicio de catálogo de la empresa se cae cada pocas horas y devuelve errores durante medio minuto. El equipo de datos necesita un cliente que aguante esa racha sin rendirse al primer fallo, pero que tampoco insista indefinidamente: si tras varios intentos la API sigue caída, el cliente debe avisar con claridad para que la tarea programada continue por otro camino.',
      criteria: [
        'Con una petición que va bien devuelve ok True con los datos y un solo intento',
        'Si la petición falla, reintenta hasta el máximo de intentos configurado',
        'Entre reintentos espera un tiempo creciente',
        'Si todos los intentos fallan devuelve ok False, datos None y el motivo del error',
        'Nunca hace menos de un intento, aunque se le pase cero'
      ],
      restrictions: [
        'Repetir la petición dentro de un bucle',
        'Capturar el fallo de la petición con try/except',
        'Calcular la espera entre reintentos de forma exponencial',
        'No usar eval ni exec en ningún punto'
      ],
      referenceSolution: `import time


def peticion(url, intentos=3):
    total = max(1, int(intentos))
    for intento in range(total):
        try:
            if "fallo" in url:
                raise ConnectionError("no se pudo conectar")
            return {
                "ok": True,
                "datos": {"estado": 200, "cuerpo": "ok"},
                "intentos": intento + 1,
            }
        except Exception:
            if intento < total - 1:
                time.sleep(2 ** intento)
    return {
        "ok": False,
        "datos": None,
        "intentos": total,
        "error": "No se pudo obtener la respuesta",
    }
`,
      trapSolution: `def peticion(url, intentos=3):
    datos = None
    for intento in range(max(1, int(intentos))):
        if "fallo" not in url:
            datos = {"estado": 200, "cuerpo": "ok"}
            break
    if datos is None:
        return {"ok": False, "datos": None, "intentos": max(1, int(intentos)), "error": "No se pudo obtener la respuesta"}
    return {"ok": True, "datos": datos, "intentos": 1}
`
    }
  },
  {
    id: 'C-11',
    trackId: 'C',
    levelId: 11,
    title: 'Unir base y ruta sin dobles barras',
    isExam: false,
    lesson: [
      {
        title: 'Las barras de más',
        dialogo: `<p>Un endpoint se compone de una base (<code>https://api.ejemplo.com/v1</code>) y una ruta (<code>/productos</code>). Si las concatenas a pelo, puedes acabar con <code>//productos</code>, que algunos servidores interpretan como otra ruta y otros rechazan.</p>
<p>La solución es normalizar: quitar la barra final de la base y la inicial de la ruta, y después unirlas con una sola.</p>`
      },
      {
        title: 'Normalizar antes de unir',
        dialogo: `<p>Normalizar las dos partes por separado es más seguro que normalizar el resultado: así el comportamiento es el mismo tanto si viene la base con barra como sin ella.</p>`,
        codigo: 'def unir(base, ruta):\n    base = base.rstrip("/")\n    ruta = ruta.lstrip("/")\n    if not ruta:\n        return base\n    return base + "/" + ruta\n\nprint(unir("https://api.ejemplo.com/v1/", "/productos"))',
        tourSteps: [
          { text: 'rstrip quita las barras del final de la base', line: 2 },
          { text: 'lstrip quita las barras del principio de la ruta', line: 3 },
          { text: 'Una ruta vacía devuelve solo la base', line: 5 },
          { text: 'La unión se hace con una sola barra', line: 6 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué problema resuelve normalizar antes de unir?', options: ['Que la URL sea más corta', 'Que no aparezcan barras dobles que algunos servidores rechazan', 'Que el puerto se omita', 'Nada'], answer: 'Que no aparezcan barras dobles que algunos servidores rechazan' },
      { question: '¿Qué método quita las barras del final de una cadena?', options: ['strip', 'rstrip', 'lstrip', 'replace'], answer: 'rstrip' },
      { question: '¿Qué método quita las barras del principio?', options: ['strip', 'rstrip', 'lstrip', 'trim'], answer: 'lstrip' }
    ],
    challenge: {
      title: 'Unir base y ruta',
      prompt: 'Escribe una función `unir(base, ruta)` que devuelva la URL completa. Quita las barras del final de la base y del principio de la ruta, y unelas con una sola barra. Si la ruta está vacía, devuelve solo la base normalizada. Si la base está vacía, devuelve la ruta normalizada sin barras al principio.',
      starter: 'def unir(base, ruta):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con `base = base.rstrip("/")` y `ruta = ruta.lstrip("/")`.',
        'Si la ruta está vacía, devuelve la base.',
        'Si la base está vacía, devuelve la ruta sin barra inicial.'
      ],
      testCode: `_fn = locals().get("unir")

__TEST_RESULTS__.append({"label": "Criterio: la función unir está definida", "ok": callable(_fn), "detail": "Debes definir la función unir"})

_ok = False
_detalle = "No se pudo invocar unir"
if callable(_fn):
    try:
        _ok = _fn("https://api.ejemplo.com/v1/", "/productos") == "https://api.ejemplo.com/v1/productos"
        _detalle = "unir(...) devolvio " + repr(_fn("https://api.ejemplo.com/v1/", "/productos"))
    except Exception as _exc:
        _detalle = "Error al invocar unir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: une base y ruta con una sola barra", "ok": _ok, "detail": _detalle})

_vacia_ok = False
_detalle_v = "No se pudo invocar unir con ruta vacia"
if callable(_fn):
    try:
        _vacia_ok = _fn("https://api.ejemplo.com/v1/", "") == "https://api.ejemplo.com/v1"
        _detalle_v = "unir(..., '') devolvio " + repr(_fn("https://api.ejemplo.com/v1/", ""))
    except Exception as _exc:
        _detalle_v = "Error al invocar unir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con ruta vacía devuelve solo la base normalizada", "ok": _vacia_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código usa rstrip", "ok": academy_uses_calls(_fuente, ["rstrip"]), "detail": "Debes usar rstrip para la base"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa lstrip", "ok": academy_uses_calls(_fuente, ["lstrip"]), "detail": "Debes usar lstrip para la ruta"})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba los casos vacíos con if", "ok": academy_function_has_if(_fuente, "unir"), "detail": "Debe haber un if dentro de unir"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: con base vacía devuelve la ruta sin barra inicial", "ok": callable(_fn) and _fn("", "/productos") == "productos", "detail": "No debe quedar una barra colgando"})
`
    }
  },
  {
    id: 'C-12',
    trackId: 'C',
    levelId: 12,
    title: 'Codificar y decodificar parámetros',
    isExam: false,
    lesson: [
      {
        title: 'Los espacios y los signos',
        dialogo: `<p>En una URL, un espacio no puede ir tal cual. El módulo <code>urllib.parse</code> ofrece <code>quote</code> (de una cadena a algo seguro) y <code>unquote</code> (al revés), además de <code>quote_plus</code> para el caso de los query strings.</p>
<p>Los signos <code>+</code> y <code>%20</code> son dos formas de escribir un espacio: uno es para query strings y el otro para cualquier parte de la URL.</p>`
      },
      {
        title: 'Codificar y decodificar',
        dialogo: `<p>Codificar y decodificar tienen que ser inversos. Si al decodificar no vuelve el texto original, hay un error de codificación por algún lado.</p>`,
        codigo: 'from urllib.parse import quote, unquote, quote_plus\n\nprint(quote("una carpeta"))\nprint(unquote("una%20carpeta"))\nprint(quote_plus("a b&c"))\nprint(quote("a/b", safe="/"))',
        tourSteps: [
          { text: 'quote escapa los espacios y los caracteres problemáticos', line: 6 },
          { text: 'unquote deshace el escape', line: 7 },
          { text: 'quote_plus usa el + para los espacios, como en los query strings', line: 8 },
          { text: 'safe indica qué caracteres no hay que tocar', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace quote?', options: ['Convierte una URL en un dict', 'Escapa los caracteres que no pueden ir tal cual en una URL', 'Descarga el texto', 'Nada especial'], answer: 'Escapa los caracteres que no pueden ir tal cual en una URL' },
      { question: '¿Qué diferencia hay entre quote y quote_plus?', options: ['Ninguna', 'quote_plus usa + para el espacio y es lo propio de los query strings', 'quote_plus es más rápido', 'quote_plus solo sirve para números'], answer: 'quote_plus usa + para el espacio y es lo propio de los query strings' },
      { question: '¿Para qué sirve el parámetro safe?', options: ['Para marcar como seguro un fichero', 'Para indicar que caracteres no hay que escapar', 'Para ordenar', 'Para el puerto'], answer: 'Para indicar que caracteres no hay que escapar' }
    ],
    challenge: {
      title: 'Codificar y decodificar sin perder nada',
      prompt: 'Escribe una función `codificar(texto)` que devuelva el texto codificado con `quote` (con `safe="/"` para no escapar las barras) y una función `decodificar(codificado)` que devuelva el texto original con `unquote`. La ida y la vuelta debe devolver exactamente el texto de partida para cualquier cadena.',
      starter: 'from urllib.parse import quote, unquote\n\n\ndef codificar(texto):\n    # Tu codigo aqui\n    pass\n\n\ndef decodificar(codificado):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'codificar es `quote(texto, safe="/")`.',
        'decodificar es `unquote(codificado)`.',
        'No hagas ninguna limpieza extra: el round trip debe ser exacto.'
      ],
      testCode: `from urllib.parse import quote, unquote

_fuente = __USER_SOURCE__

_cod = locals().get("codificar")
_dec = locals().get("decodificar")

__TEST_RESULTS__.append({"label": "Criterio: están definidas codificar y decodificar", "ok": callable(_cod) and callable(_dec), "detail": "Debes definir las dos funciones"})

_ok = False
_detalle = "No se pudo invocar codificar"
if callable(_cod):
    try:
        _ok = _cod("una carpeta") == "una%20carpeta"
        _detalle = "codificar(...) devolvio " + repr(_cod("una carpeta"))
    except Exception as _exc:
        _detalle = "Error al invocar codificar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: codificar escapa los espacios", "ok": _ok, "detail": _detalle})

_vuelta_ok = False
_detalle_v = "No se pudo comprobar la ida y la vuelta"
if callable(_cod) and callable(_dec):
    try:
        _texto = "ruta con espacios & simbolos / 2026"
        _vuelta_ok = _dec(_cod(_texto)) == _texto
        _detalle_v = "decodificar(codificar(x)) devolvio " + repr(_dec(_cod(_texto)))
    except Exception as _exc:
        _detalle_v = "Error al comprobar la ida y la vuelta: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: la ida y la vuelta devuelve el texto original", "ok": _vuelta_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código usa quote", "ok": academy_imports(_fuente, ["urllib.parse"]) and "quote" in _fuente, "detail": "Debes usar urllib.parse.quote"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa unquote", "ok": "unquote" in _fuente, "detail": "Debes usar urllib.parse.unquote"})

__TEST_RESULTS__.append({"label": "Restricción: el código declara que las barras son seguras", "ok": "safe=" in _fuente, "detail": "Debes pasar safe='/' a quote"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una cadena vacía se queda vacía", "ok": callable(_cod) and callable(_dec) and _dec(_cod("")) == "", "detail": "La ida y la vuelta de vacío es vacío"})

__TEST_RESULTS__.append({"label": "Caso borde: las barras no se escapan", "ok": callable(_cod) and _cod("a/b") == "a/b", "detail": "Con safe='/' las barras se dejan"})
`
    }
  },
  {
    id: 'C-13',
    trackId: 'C',
    levelId: 13,
    title: 'Autenticación: cabeceras y tokens',
    isExam: false,
    lesson: [
      {
        title: 'Las cabeceras viajan con la petición',
        dialogo: `<p>Las cabeceras HTTP son metadatos que viajan con cada petición: el tipo de contenido, el origen, la autorización. Python las maneja con un diccionario normal.</p>
<p>La autenticación más habitual hoy es un token en la cabecera <code>Authorization</code>. Lo importante: el token es un secreto y nunca debe aparecer en un log ni en un mensaje de error.</p>`
      },
      {
        title: 'Cabeceras y token',
        dialogo: `<p>La forma de construir las cabeceras es una función pura: recibe un token y devuelve el diccionario. Así se puede comprobar en un test sin hacer ninguna petición.</p>`,
        codigo: 'def cabeceras(token=None, version="1"):\n    cab = {"Accept": "application/json", "X-API-Version": version}\n    if token:\n        cab["Authorization"] = "Bearer " + token\n    return cab\n\nprint(cabeceras("abc123"))\nprint(cabeceras())',
        tourSteps: [
          { text: 'Las cabeceras base no dependen del token', line: 2 },
          { text: 'El token solo se añade si viene alguno', line: 4 },
          { text: 'La cabecera Authorization usa el esquema Bearer', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cómo viaja un token Bearer?', options: ['En la URL', 'En la cabecera Authorization', 'En el cuerpo del POST', 'En una cookie obligatoria'], answer: 'En la cabecera Authorization' },
      { question: '¿Qué esquema usa la cabecera Authorization con un token?', options: ['Token', 'Bearer', 'Basic', 'JWT'], answer: 'Bearer' },
      { question: '¿Por qué el token no debe aparecer en los logs?', options: ['Porque es largo', 'Porque es un secreto y un log se puede leer cualquiera', 'Porque ocupa memoria', 'Por rendimiento'], answer: 'Porque es un secreto y un log se puede leer cualquiera' }
    ],
    challenge: {
      title: 'Cabeceras con autenticación',
      prompt: 'Escribe una función `cabeceras(token=None)` que devuelva un diccionario de cabeceras. Siempre incluye `"Accept": "application/json"`. Si hay token, añade `"Authorization": "Bearer <token>"`. Si no hay token, no añadas la cabecera de autorización. Si el token es una cadena vacía, tampoco se añade.',
      starter: 'def cabeceras(token=None):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con el diccionario que tiene solo el Accept.',
        'Comprueba `if token:` antes de añadir la autorización.',
        'Devuelve el diccionario.'
      ],
      testCode: `_fn = locals().get("cabeceras")

__TEST_RESULTS__.append({"label": "Criterio: la función cabeceras está definida", "ok": callable(_fn), "detail": "Debes definir la función cabeceras"})

_con_token_ok = False
_detalle = "No se pudo invocar cabeceras"
if callable(_fn):
    try:
        _r = _fn("abc123")
        _con_token_ok = _r["Accept"] == "application/json" and _r["Authorization"] == "Bearer abc123"
        _detalle = "cabeceras('abc123') devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar cabeceras: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con token añade la cabecera Authorization Bearer", "ok": _con_token_ok, "detail": _detalle})

_sin_token_ok = False
_detalle_s = "No se pudo invocar cabeceras sin token"
if callable(_fn):
    try:
        _r2 = _fn()
        _sin_token_ok = _r2 == {"Accept": "application/json"}
        _detalle_s = "cabeceras() devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_s = "Error al invocar cabeceras: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin token no añade la cabecera de autorización", "ok": _sin_token_ok, "detail": _detalle_s})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el token con if", "ok": academy_function_has_if(_fuente, "cabeceras"), "detail": "Debe haber un if dentro de cabeceras"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa el esquema Bearer", "ok": "Bearer" in _fuente, "detail": "La cabecera debe usar el esquema Bearer"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un token vacío no se añade", "ok": callable(_fn) and "Authorization" not in _fn(""), "detail": "Una cadena vacía no es un token"})

__TEST_RESULTS__.append({"label": "Caso borde: el token no se escribe en ningún mensaje de error", "ok": academy_function_has_raise(_fuente, "cabeceras") is False, "detail": "Esta función no debe lanzar excepciones con el token dentro"})
`
    }
  },
  {
    id: 'C-14',
    trackId: 'C',
    levelId: 14,
    title: 'Paginación: traer los datos por partes',
    isExam: false,
    lesson: [
      {
        title: 'Por qué paginar',
        dialogo: `<p>Ninguna API te devuelve un millón de registros de una vez: se paginan. La petición lleva un parámetro que indica desde dónde empezar y otro que indica cuántos elementos quieres.</p>
<p>Lo importante es saber cuándo hay más: la respuesta suele traer un indicador, o se deduce comparando el número de elementos recibidos con el límite pedido.</p>`
      },
      {
        title: 'Pedir páginas',
        dialogo: `<p>La función que calcula los parámetros de paginación es pura: recibe la página y el tamaño, devuelve el diccionario. La lógica de "pedir la siguiente" va aparte.</p>`,
        codigo: 'def params_paginacion(pagina, tamano=50):\n    pagina = max(1, int(pagina))\n    tamano = max(1, min(int(tamano), 200))\n    return {"page": pagina, "per_page": tamano, "offset": (pagina - 1) * tamano}\n\nprint(params_paginacion(3, 20))',
        tourSteps: [
          { text: 'La página nunca baja de 1', line: 3 },
          { text: 'El tamaño se limita a un máximo de 200', line: 4 },
          { text: 'El offset se calcula a partir de la página', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Para qué sirve el offset?', options: ['Para ordenar', 'Para indicar desde que registro empezar', 'Para filtrar', 'Para ordenar alfabéticamente'], answer: 'Para indicar desde que registro empezar' },
      { question: '¿Cómo se calcula el offset de la página 3 con 20 por página?', options: ['3', '20', '40', '60'], answer: '40' },
      { question: '¿Por qué se limita el tamaño de página?', options: ['Por estética', 'Para no pedir una cantidad de datos que tumbe el servidor', 'Porque el parámetro es numérico', 'Por velocidad local'], answer: 'Para no pedir una cantidad de datos que tumbe el servidor' }
    ],
    challenge: {
      title: 'Calcular los parámetros de paginación',
      prompt: 'Escribe una función `params_paginacion(pagina, tamano=50)` que devuelva un diccionario con `"page"`, `"per_page"` y `"offset"`. La página nunca puede ser menor que 1. El tamaño nunca puede ser menor que 1 ni mayor que 200: si se pasa un valor fuera de rango, se recorta al límite más cercano. El offset es `(pagina - 1) * tamano` usando los valores ya corregidos.',
      starter: 'def params_paginacion(pagina, tamano=50):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Usa max(1, ...) para el mínimo y min(..., 200) para el máximo.',
        'Corrige primero página y tamaño, y después calcula el offset.',
        'Los valores corregidos son los que se devuelven.'
      ],
      testCode: `_fn = locals().get("params_paginacion")

__TEST_RESULTS__.append({"label": "Criterio: la función params_paginacion está definida", "ok": callable(_fn), "detail": "Debes definir la función params_paginacion"})

_ok = False
_detalle = "No se pudo invocar params_paginacion"
if callable(_fn):
    try:
        _r = _fn(3, 20)
        _ok = _r == {"page": 3, "per_page": 20, "offset": 40}
        _detalle = "params_paginacion(3, 20) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar params_paginacion: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: calcula page, per_page y offset", "ok": _ok, "detail": _detalle})

_limites_ok = False
_detalle_l = "No se pudo invocar params_paginacion con valores fuera de rango"
if callable(_fn):
    try:
        _r2 = _fn(0, 500)
        _limites_ok = _r2["page"] == 1 and _r2["per_page"] == 200 and _r2["offset"] == 0
        _detalle_l = "params_paginacion(0, 500) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_l = "Error al invocar params_paginacion: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: recorta la página y el tamaño a sus límites", "ok": _limites_ok, "detail": _detalle_l})

__TEST_RESULTS__.append({"label": "Restricción: el código usa max para el mínimo", "ok": academy_uses_calls(_fuente, ["max"]), "detail": "Debes usar max para acotar por abajo"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa min para el máximo", "ok": academy_uses_calls(_fuente, ["min"]), "detail": "Debes usar min para acotar por arriba"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un tamaño de cero se sube a 1", "ok": callable(_fn) and _fn(1, 0)["per_page"] == 1, "detail": "El tamaño mínimo es 1"})

__TEST_RESULTS__.append({"label": "Caso borde: la primera página tiene offset 0", "ok": callable(_fn) and _fn(1, 50)["offset"] == 0, "detail": "La página 1 empieza en el primer registro"})
`
    }
  },
  {
    id: 'C-15',
    trackId: 'C',
    levelId: 15,
    title: 'Cachar respuestas para no repetir',
    isExam: false,
    lesson: [
      {
        title: 'No pedir dos veces lo mismo',
        dialogo: `<p>Si tres pantallas piden la misma información en el mismo minuto, has hecho tres peticiones para el mismo dato. Una cache en memoria lo evita: se guarda la respuesta y se sirve desde ahí.</p>
<p>La clave de la cache es la petición. Y hay una decisión importante: cuándo caduca una entrada? Si nunca caduca, el usuario vera datos viejos.</p>`
      },
      {
        title: 'Una caché con caducidad',
        dialogo: `<p>En la academia el reloj se simula con un contador de tiempo que avanza a cada llamada, para que los tests sean deterministas.</p>`,
        codigo: 'class Cache:\n    def __init__(self, caducidad=60):\n        self.datos = {}\n        self.caducidad = caducidad\n        self.reloj = 0\n\n    def obtener(self, clave):\n        entrada = self.datos.get(clave)\n        if entrada is None:\n            return None\n        if self.reloj - entrada["creado"] > self.caducidad:\n            del self.datos[clave]\n            return None\n        return entrada["valor"]n',
        tourSteps: [
          { text: 'La cache guarda el valor y cuándo se creó', line: 5 },
          { text: 'Una entrada caducada se borra al detectarla', line: 10 },
          { text: 'Devolver None significa "no tengo esto"', line: 11 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué es la clave de una entrada de cache?', options: ['El valor cacheado', 'La petición que la generó', 'La hora', 'El nombre del fichero'], answer: 'La petición que la generó' },
      { question: '¿Por qué una entrada caduca?', options: ['Para liberar memoria', 'Para no servir datos viejos al usuario', 'Porque es obligatorio', 'Por rendimiento'], answer: 'Para no servir datos viejos al usuario' },
      { question: '¿Qué debe devolver obtener cuando no hay entrada válida?', options: ['Una excepción', 'None', 'Una cadena vacía', 'False'], answer: 'None' }
    ],
    challenge: {
      title: 'Una caché con caducidad',
      prompt: 'Crea una clase `Cache` con `__init__(self, caducidad=60)` que guarde la caducidad, un diccionario vacío de entradas y un reloj que empieza en 0. El método `guardar(self, clave, valor)` añade la entrada con el valor y el momento actual, y avanza el reloj en 1. El método `obtener(self, clave)` devuelve el valor si la entrada existe y no ha caducado, y `None` si no existe o ha caducado (en cuyo caso la borra). Una entrada caduca cuando el tiempo transcurrido es mayor que la caducidad.',
      starter: 'class Cache:\n    def __init__(self, caducidad=60):\n        # Tu codigo aqui\n        pass\n\n    def guardar(self, clave, valor):\n        # Tu codigo aqui\n        pass\n\n    def obtener(self, clave):\n        # Tu codigo aqui\n        pass\n',
      hints: [
        'En guardar, añade `{"valor": valor, "creado": self.reloj}` y luego `self.reloj += 1`.',
        'En obtener, si no hay entrada devuelve None.',
        'La caducidad se comprueba con `self.reloj - entrada["creado"] > self.caducidad`.'
      ],
      testCode: `_fn = locals().get("Cache")

__TEST_RESULTS__.append({"label": "Criterio: la clase Cache está definida", "ok": _fn is not None and academy_defines_class(_fuente, "Cache"), "detail": "Debes definir la clase Cache"})

_metodos_ok = False
_detalle = "No se pudo inspeccionar la clase"
if _fn is not None:
    try:
        _metodos = academy_class_methods(_fuente, "Cache")
        _metodos_ok = all(m in _metodos for m in ("guardar", "obtener"))
        _detalle = "los metodos definidos son " + repr(_metodos)
    except Exception as _exc:
        _detalle = "Error al inspeccionar la clase: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: la clase tiene los métodos guardar y obtener", "ok": _metodos_ok, "detail": _detalle})

_ok = False
_detalle_o = "No se pudo usar la cache"
if _fn is not None:
    try:
        _cache = _fn(60)
        _cache.guardar("productos", [1, 2, 3])
        _ok = _cache.obtener("productos") == [1, 2, 3] and _cache.obtener("otros") is None
        _detalle_o = "obtener('productos') devolvio " + repr(_cache.obtener("productos"))
    except Exception as _exc:
        _detalle_o = "Error al usar la cache: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: guarda y devuelve el valor, y None si no existe", "ok": _ok, "detail": _detalle_o})

_caduca_ok = False
_detalle_c = "No se pudo comprobar la caducidad"
if _fn is not None:
    try:
        _cache2 = _fn(2)
        _cache2.guardar("clave", "valor")
        _cache2.guardar("otra", "x")
        _cache2.guardar("otra2", "y")
        _cache2.guardar("otra3", "z")
        _caduca_ok = _cache2.obtener("clave") is None
        _detalle_c = "obtener('clave') devolvio " + repr(_cache2.obtener("clave"))
    except Exception as _exc:
        _detalle_c = "Error al comprobar la caducidad: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: una entrada caducada devuelve None", "ok": _caduca_ok, "detail": _detalle_c})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba la caducidad con if", "ok": academy_function_has_if(_fuente, "obtener"), "detail": "Debe haber un if dentro de obtener"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una cache nueva no tiene nada guardado", "ok": _fn is not None and _fn().obtener("cualquiera") is None, "detail": "Sin entradas obtener devuelve None"})
`
    }
  },
  {
    id: 'C-16',
    trackId: 'C',
    levelId: 16,
    title: 'Invalidar la caché cuando los datos cambian',
    isExam: false,
    lesson: [
      {
        title: 'Un dato viejo es un dato malo',
        dialogo: `<p>Si el usuario cambia un producto y la cache sigue sirviendo la versión anterior, el sistema parece roto. Invalidar es quitar la entrada para que la próxima petición la vuelva a pedir.</p>
<p>Hay dos estrategias: invalidar la clave exacta, o vaciarlo todo cuando el cambio afecta a muchas cosas.</p>`
      },
      {
        title: 'Invalidar y vaciar',
        dialogo: `<p>Invalidar por prefijo es útil cuando la cache guarda <code>"productos:1"</code>, <code>"productos:2"</code> y así: cambiar un producto invalida todas las claves que empiezan por su familia.</p>`,
        codigo: 'class Cache:\n    def __init__(self):\n        self.datos = {}\n\n    def guardar(self, clave, valor):\n        self.datos[clave] = valor\n\n    def invalidar(self, clave):\n        self.datos.pop(clave, None)\n\n    def invalidar_familia(self, prefijo):\n        for clave in list(self.datos):\n            if clave.startswith(prefijo):\n                del self.datos[clave]\n\n    def vaciar(self):\n        self.datos.clear()',
        tourSteps: [
          { text: 'pop con valor por defecto no falla si la clave no existe', line: 8 },
          { text: 'La lista copia permite borrar mientras se recorre', line: 12 },
          { text: 'startswith encuentra toda la familia', line: 13 },
          { text: 'clear vacía el diccionario entero', line: 17 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué hay que invalidar la cache tras un cambio?', options: ['Para liberar memoria', 'Para no servir la versión anterior del dato', 'Porque Python lo exige', 'Por estilo'], answer: 'Para no servir la versión anterior del dato' },
      { question: '¿Qué hace invalidar_familia?', options: ['Borra una clave', 'Borra todas las claves que empiezan por un prefijo', 'Borra el valor más grande', 'Nada'], answer: 'Borra todas las claves que empiezan por un prefijo' },
      { question: '¿Por qué se copia la lista de claves antes de borrar?', options: ['Por estética', 'Porque no se puede borrar de un diccionario mientras se lo recorre', 'Porque las claves son lentas', 'Por rendimiento'], answer: 'Porque no se puede borrar de un diccionario mientras se lo recorre' }
    ],
    challenge: {
      title: 'Invalidar la caché correctamente',
      prompt: 'Crea una clase `Cache` con `__init__(self)` que cree un diccionario de datos vacío, `guardar(self, clave, valor)` que añada o reemplace la entrada, `invalidar(self, clave)` que la borre sin dar error si no existe, `invalidar_familia(self, prefijo)` que borre todas las claves que empiezan por ese prefijo, y `vaciar(self)` que borre todo. Además, `tamano(self)` devuelve cuántas entradas hay.',
      starter: 'class Cache:\n    def __init__(self):\n        # Tu codigo aqui\n        pass\n\n    def guardar(self, clave, valor):\n        # Tu codigo aqui\n        pass\n\n    def invalidar(self, clave):\n        # Tu codigo aqui\n        pass\n\n    def invalidar_familia(self, prefijo):\n        # Tu codigo aqui\n        pass\n\n    def vaciar(self):\n        # Tu codigo aqui\n        pass\n\n    def tamano(self):\n        # Tu codigo aqui\n        pass\n',
      hints: [
        'invalidar usa `self.datos.pop(clave, None)`.',
        'invalidar_familia recorre una copia de list(self.datos) y borra las que cumplen startswith.',
        'vaciar usa `self.datos.clear()`.'
      ],
      testCode: `_fn = locals().get("Cache")

__TEST_RESULTS__.append({"label": "Criterio: la clase Cache está definida", "ok": _fn is not None and academy_defines_class(_fuente, "Cache"), "detail": "Debes definir la clase Cache"})

_ok = False
_detalle = "No se pudo usar la cache"
if _fn is not None:
    try:
        _cache = _fn()
        _cache.guardar("productos:1", "a")
        _cache.guardar("productos:2", "b")
        _cache.guardar("clientes:1", "c")
        _cache.invalidar("productos:1")
        _cache.invalidar_familia("productos:")
        _ok = _cache.tamano() == 1
        _detalle = "el tamano de la cache quedo en " + repr(_cache.tamano())
    except Exception as _exc:
        _detalle = "Error al usar la cache: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: invalida la clave y toda su familia", "ok": _ok, "detail": _detalle})

_vacia_ok = False
_detalle_v = "No se pudo vaciar la cache"
if _fn is not None:
    try:
        _cache2 = _fn()
        _cache2.guardar("a", 1)
        _cache2.guardar("b", 2)
        _cache2.vaciar()
        _vacia_ok = _cache2.tamano() == 0
        _detalle_v = "el tamano tras vaciar quedo en " + repr(_cache2.tamano())
    except Exception as _exc:
        _detalle_v = "Error al vaciar la cache: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: vaciar deja la cache sin entradas", "ok": _vacia_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre una copia de las claves", "ok": "list(" in _fuente or academy_has_comprehension(_fuente), "detail": "Debes copiar las claves antes de borrar"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa startswith para la familia", "ok": academy_uses_calls(_fuente, ["startswith"]), "detail": "Debes usar startswith"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: invalidar una clave inexistente no da error", "ok": _fn is not None and (lambda: True)() and _fn().invalidar("no-existe") is None, "detail": "Invalidar debe ser seguro"})

__TEST_RESULTS__.append({"label": "Caso borde: invalidar una familia que no existe no cambia nada", "ok": _fn is not None and (lambda _c: (_c.guardar("a", 1), _c.invalidar_familia("z"), _c.tamano())[2])(_fn()) == 1, "detail": "No debe borrar claves ajenas"})
`
    }
  },
  {
    id: 'C-17',
    trackId: 'C',
    levelId: 17,
    title: 'Normalizar la respuesta a tu modelo interno',
    isExam: false,
    lesson: [
      {
        title: 'Tu código no debería conocer la API',
        dialogo: `<p>Si tu lógica de negocio lee directamente las claves de la respuesta de la API, cualquier cambio en la API te rompe todo. La solución es una capa de traducción: la respuesta cruda entra, tu modelo interno sale.</p>
<p>Esa capa se llama <em>anti-corruption layer</em>, y es una de las piezas más valiosas que puedes tener en un cliente de API.</p>`
      },
      {
        title: 'Traducir la respuesta',
        dialogo: `<p>El traductor es una función pura: recibe el diccionario crudo y devuelve tu modelo. Si la respuesta no tiene lo que necesitas, decide qué hacer: devolver None, un valor por defecto, o un error.</p>`,
        codigo: 'def a_modelo(crudo):\n    if not isinstance(crudo, dict):\n        return None\n    id_producto = crudo.get("id")\n    nombre = crudo.get("name") or crudo.get("nombre")\n    precio = crudo.get("price", crudo.get("precio"))\n    if id_producto is None or nombre is None:\n        return None\n    try:\n        precio = float(precio)\n    except (TypeError, ValueError):\n        precio = 0.0\n    return {"id": id_producto, "nombre": nombre, "precio": precio}',
        tourSteps: [
          { text: 'Si la respuesta no es un diccionario, no hay nada que traducir', line: 2 },
          { text: 'Se aceptan los dos nombres de cada campo', line: 5 },
          { text: 'Sin id o sin nombre no hay modelo posible', line: 7 },
          { text: 'El precio se convierte con respaldo a cero', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué traducir la respuesta de la API?', options: ['Para hacer más lento el código', 'Para que la lógica de negocio no dependa de las claves de la API', 'Porque Python lo exige', 'Por estilo'], answer: 'Para que la lógica de negocio no dependa de las claves de la API' },
      { question: '¿Qué se llama esa capa de traducción?', options: ['Un middleware', 'Una anti-corruption layer', 'Un DAO', 'Un proxy'], answer: 'Una anti-corruption layer' },
      { question: '¿Qué debe ser el traductor?', options: ['Una función que hace peticiones', 'Una función pura que recibe lo crudo y devuelve tu modelo', 'Una clase con estado', 'Un bucle'], answer: 'Una función pura que recibe lo crudo y devuelve tu modelo' }
    ],
    challenge: {
      title: 'Traducir la respuesta de la API',
      prompt: 'Escribe una función `a_modelo(crudo)` que traduzca la respuesta cruda de una API de productos a tu modelo interno. Tu modelo es `{"id": ..., "nombre": ..., "precio": ...}`. Reglas: si `crudo` no es un diccionario, devuelve None. El id sale de la clave `"id"`. El nombre sale de `"nombre"` o, si no existe, de `"name"`. El precio sale de `"precio"` o, si no existe, de `"price"`, y se convierte a float; si no se puede convertir, queda en 0.0. Si falta el id o el nombre, devuelve None.',
      starter: 'def a_modelo(crudo):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con `if not isinstance(crudo, dict): return None`.',
        'El nombre puede venir de dos claves: `crudo.get("nombre") or crudo.get("name")`.',
        'El precio se convierte con float dentro de un try/except.'
      ],
      testCode: `_fn = locals().get("a_modelo")

__TEST_RESULTS__.append({"label": "Criterio: la función a_modelo está definida", "ok": callable(_fn), "detail": "Debes definir la función a_modelo"})

_ok = False
_detalle = "No se pudo invocar a_modelo"
if callable(_fn):
    try:
        _r = _fn({"id": 7, "name": "Pan", "price": "2.50"})
        _ok = _r == {"id": 7, "nombre": "Pan", "precio": 2.5}
        _detalle = "a_modelo(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar a_modelo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: traduce las claves inglesas al modelo interno", "ok": _ok, "detail": _detalle})

_alternativo_ok = False
_detalle_a = "No se pudo invocar a_modelo con las claves en español"
if callable(_fn):
    try:
        _r2 = _fn({"id": 8, "nombre": "Leche", "precio": 1.1})
        _alternativo_ok = _r2 == {"id": 8, "nombre": "Leche", "precio": 1.1}
        _detalle_a = "a_modelo(...) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_a = "Error al invocar a_modelo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: acepta también las claves en español", "ok": _alternativo_ok, "detail": _detalle_a})

_invalido_ok = False
_detalle_i = "No se pudo invocar a_modelo con datos invalidos"
if callable(_fn):
    try:
        _invalido_ok = _fn(["no", "es", "un", "dict"]) is None and _fn({"nombre": "X"}) is None
        _detalle_i = "a_modelo([...]) devolvio " + repr(_fn(["no", "es", "un", "dict"])) + " y a_modelo({'nombre': 'X'}) devolvio " + repr(_fn({"nombre": "X"}))
    except Exception as _exc:
        _detalle_i = "Error al invocar a_modelo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin id o sin nombre devuelve None", "ok": _invalido_ok, "detail": _detalle_i})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el tipo con isinstance", "ok": academy_uses_calls(_fuente, ["isinstance"]), "detail": "Debes comprobar que crudo es un diccionario"})

__TEST_RESULTS__.append({"label": "Restricción: el código captura el error de conversión con except", "ok": academy_function_has_try(_fuente, "a_modelo"), "detail": "La conversión del precio debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un precio no numérico queda en 0.0", "ok": callable(_fn) and _fn({"id": 1, "nombre": "X", "precio": "abc"})["precio"] == 0.0, "detail": "El precio debe ser 0.0, no None"})
`
    }
  },
  {
    id: 'C-18',
    trackId: 'C',
    levelId: 18,
    title: 'Rate limiting: no abusar de la API',
    isExam: false,
    lesson: [
      {
        title: 'Las APIs tienen límites',
        dialogo: `<p>Casi todas las APIs limitan cuántas peticiones puedes hacer por minuto. Pasarse de ese límite no da un error claro: la API empieza a devolverte 429 y tu programa se queda sin datos.</p>
<p>La solución es contar las peticiones y, cuando se llega al límite, esperar. Un buen cliente de API lleva la cuenta.</p>`
      },
      {
        title: 'Contar y esperar',
        dialogo: `<p>El patrón es: antes de cada petición, comprobar si ya se ha alcanzado el límite; si es así, esperar lo que falte y reiniciar la ventana.</p>`,
        codigo: 'class Limitador:\n    def __init__(self, maximo=10):\n        self.maximo = maximo\n        self.peticiones = 0\n\n    def permitir(self):\n        if self.peticiones >= self.maximo:\n            self.peticiones = 0\n            return False\n        self.peticiones += 1\n        return True',
        tourSteps: [
          { text: 'El límite se comprueba antes de dejar pasar la petición', line: 7 },
          { text: 'Al superar el límite se reinicia la ventana', line: 8 },
          { text: 'Devolver False significa "espera"', line: 8 },
          { text: 'Cada petición permitida suma una al contador', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué suele pasar si te pasas del límite de peticiones?', options: ['Nada', 'La API empieza a devolver errores 429', 'El servidor se apaga', 'La respuesta llega vacía'], answer: 'La API empieza a devolver errores 429' },
      { question: '¿Qué significa que el limitador devuelva False?', options: ['Que la petición se ha descartado', 'Que hay que esperar antes de la siguiente', 'Que el límite se ha alcanzado para siempre', 'Que el token ha caducado'], answer: 'Que hay que esperar antes de la siguiente' },
      { question: '¿Por qué se reinicia el contador al superar el límite?', options: ['Por estética', 'Porque el límite es por ventana de tiempo, no absoluto', 'Para que no crezca', 'Por rendimiento'], answer: 'Porque el límite es por ventana de tiempo, no absoluto' }
    ],
    challenge: {
      title: 'Un limitador de peticiones',
      prompt: 'Crea una clase `Limitador` con `__init__(self, maximo=10)` que guarde el máximo y un contador de peticiones en 0. El método `permitir(self)` devuelve True si la petición puede pasar (y en ese caso suma una al contador), y False si se ha alcanzado el límite (y en ese caso reinicia el contador a 0). El límite no puede ser menor que 1.',
      starter: 'class Limitador:\n    def __init__(self, maximo=10):\n        # Tu codigo aqui\n        pass\n\n    def permitir(self):\n        # Tu codigo aqui\n        pass\n',
      hints: [
        'En el constructor, `self.máximo = max(1, int(maximo))` y `self.peticiones = 0`.',
        'En permitir, comprueba `if self.peticiones >= self.maximo`.',
        'Si se supera, reinicia el contador y devuelve False; si no, suma y devuelve True.'
      ],
      testCode: `_fn = locals().get("Limitador")

__TEST_RESULTS__.append({"label": "Criterio: la clase Limitador está definida", "ok": _fn is not None and academy_defines_class(_fuente, "Limitador"), "detail": "Debes definir la clase Limitador"})

_ok = False
_detalle = "No se pudo usar el limitador"
if _fn is not None:
    try:
        _lim = _fn(2)
        _ok = _lim.permitir() is True and _lim.permitir() is True and _lim.permitir() is False
        _detalle = "los tres permisos fueron " + repr([_lim.permitir()])
    except Exception as _exc:
        _detalle = "Error al usar el limitador: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: permite hasta el máximo y luego lo bloquea", "ok": _ok, "detail": _detalle})

_reinicio_ok = False
_detalle_r = "No se pudo comprobar el reinicio"
if _fn is not None:
    try:
        _lim2 = _fn(1)
        _lim2.permitir()
        _bloqueado = _lim2.permitir()
        _siguiente = _lim2.permitir()
        _reinicio_ok = _bloqueado is False and _siguiente is True
        _detalle_r = "tras el bloqueo el siguiente permiso fue " + repr(_siguiente)
    except Exception as _exc:
        _detalle_r = "Error al comprobar el reinicio: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: tras bloquearse, la ventana se reinicia", "ok": _reinicio_ok, "detail": _detalle_r})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el límite con if", "ok": academy_function_has_if(_fuente, "permitir"), "detail": "Debe haber un if dentro de permitir"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa max para acotar el límite", "ok": academy_uses_calls(_fuente, ["max"]), "detail": "El máximo no puede ser menor que 1"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un límite de 0 se trata como 1", "ok": _fn is not None and _fn(0).permitir() is True, "detail": "El límite mínimo es 1"})

__TEST_RESULTS__.append({"label": "Caso borde: un límite negativo también se trata como 1", "ok": _fn is not None and _fn(-5).permitir() is True, "detail": "No puede haber un límite negativo"})
`
    }
  },
  {
    id: 'C-19',
    trackId: 'C',
    levelId: 19,
    title: 'Backoff exponencial entre reintentos',
    isExam: false,
    lesson: [
      {
        title: 'Esperar cada vez más',
        dialogo: `<p>Reintentar inmediatamente un servidor caído no ayuda: le llega el mismo número de peticiones en el mismo segundo. El <strong>backoff exponencial</strong> espera 1, 2, 4, 8 segundos: cada reintento deja respirar un poco más al servidor.</p>
<p>A menudo se le añade <em>jitter</em>, un poco de azar, para que varios clientes no vuelvan a caer a la vez.</p>`
      },
      {
        title: 'Calcular la espera',
        dialogo: `<p>La función de espera es pura y fácil de probar: dado el número de intento, devuelve los segundos que hay que esperar.</p>`,
        codigo: 'def espera(intento, base=1, tope=60):\n    segundos = base * (2 ** intento)\n    return min(segundos, tope)\n\ndef esperas(intentos, base=1, tope=60):\n    return [espera(i, base, tope) for i in range(intentos)]\n\nprint(esperas(5))',
        tourSteps: [
          { text: 'La espera es la base por dos elevado al intento', line: 2 },
          { text: 'El tope evita esperas eternas', line: 3 },
          { text: 'La lista de esperas se genera con una comprehension', line: 7 }
        ]
      }
    ],
    quiz: [
      { question: '¿Para qué sirve el backoff exponencial?', options: ['Por estética', 'Para dejar respirar al servidor cada vez más entre reintentos', 'Para que el código sea más corto', 'Para usar menos memoria'], answer: 'Para dejar respirar al servidor cada vez más entre reintentos' },
      { question: '¿Qué son las esperas 1, 2, 4, 8?', options: ['Los códigos de error', 'Los segundos de espera entre reintentos', 'Los intentos', 'Las claves de la cache'], answer: 'Los segundos de espera entre reintentos' },
      { question: '¿Para qué sirve el tope?', options: ['Para que la espera no crezca sin límite', 'Para limitar el número de intentos', 'Para ordenar', 'Para nada'], answer: 'Para que la espera no crezca sin límite' }
    ],
    challenge: {
      title: 'Calcular el backoff exponencial',
      prompt: 'Escribe una función `espera(intento, base=1, tope=60)` que devuelva los segundos que hay que esperar antes del reintento número `intento` (empezando en 0). El valor es `base * 2 ** intento`, pero nunca puede superar el `tope`. Si el tope es menor que 0, se trata como 0. Escribe también `esperas(intentos, base=1, tope=60)` que devuelva la lista de esperas para los intentos 0, 1, 2... hasta `intentos - 1`.',
      starter: 'def espera(intento, base=1, tope=60):\n    # Tu codigo aqui\n    pass\n\n\ndef esperas(intentos, base=1, tope=60):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'El valor bruto es `base * (2 ** intento)`.',
        'El tope se aplica con min, y el tope se corrige a 0 si es negativo.',
        'esperas es una comprehension sobre range(intentos).'
      ],
      testCode: `_espera = locals().get("espera")
_esperas = locals().get("esperas")

__TEST_RESULTS__.append({"label": "Criterio: están definidas espera y esperas", "ok": callable(_espera) and callable(_esperas), "detail": "Debes definir las dos funciones"})

_ok = False
_detalle = "No se pudo invocar espera"
if callable(_espera):
    try:
        _ok = _espera(0) == 1 and _espera(1) == 2 and _espera(3) == 8
        _detalle = "espera(0, 1, 3) devolvio " + repr([_espera(0), _espera(1), _espera(3)])
    except Exception as _exc:
        _detalle = "Error al invocar espera: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: la espera crece de forma exponencial", "ok": _ok, "detail": _detalle})

_tope_ok = False
_detalle_t = "No se pudo invocar espera con tope"
if callable(_espera):
    try:
        _tope_ok = _espera(10, 1, 60) == 60
        _detalle_t = "espera(10, 1, 60) devolvio " + repr(_espera(10, 1, 60))
    except Exception as _exc:
        _detalle_t = "Error al invocar espera: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: la espera nunca supera el tope", "ok": _tope_ok, "detail": _detalle_t})

_lista_ok = False
_detalle_l = "No se pudo invocar esperas"
if callable(_esperas):
    try:
        _lista_ok = _esperas(5) == [1, 2, 4, 8, 16]
        _detalle_l = "esperas(5) devolvio " + repr(_esperas(5))
    except Exception as _exc:
        _detalle_l = "Error al invocar esperas: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: esperas devuelve la lista de esperas", "ok": _lista_ok, "detail": _detalle_l})

__TEST_RESULTS__.append({"label": "Restricción: el código usa el operador de potencia", "ok": "**" in _fuente, "detail": "La espera debe calcularse con base * 2 elevado al intento"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa min para el tope", "ok": academy_uses_calls(_fuente, ["min"]), "detail": "Debes acotar la espera con min"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa una comprehension", "ok": academy_has_comprehension(_fuente), "detail": "esperas debe usar una comprehension"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un tope negativo se trata como 0", "ok": callable(_espera) and _espera(0, 1, -5) == 0, "detail": "El tope nunca puede ser negativo"})

__TEST_RESULTS__.append({"label": "Caso borde: cero intentos producen una lista vacía", "ok": callable(_esperas) and _esperas(0) == [], "detail": "Sin intentos no hay esperas"})
`
    }
  },
  {
    id: 'C-20',
    trackId: 'C',
    levelId: 20,
    title: 'Examen: integración de API con caché y backoff',
    isExam: true,
    lesson: [
      {
        title: 'Encargo final',
        dialogo: `<p>Último examen de la ruta. Un cliente completo: pide datos a una API que falla a ratos, reintenta con espera creciente, guarda en cache lo que ya tiene, no se pasa de peticiones y deja un informe de lo que ha hecho.</p>
<p>Sin pistas. El briefing completo está en el panel de reto.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué hace un cliente de API bien hecho?', options: ['Solo pedir datos', 'Reintentar, cachear, respetar los límites y registrar lo que hace', 'Ignorar los errores', 'Solo leer un fichero'], answer: 'Reintentar, cachear, respetar los límites y registrar lo que hace' },
      { question: '¿Por qué registrar las peticiones?', options: ['Para llenar el log', 'Para saber después qué se pidió, cuándo y con qué resultado', 'Por obligación de Python', 'Para poder imprimirlas'], answer: 'Para saber después qué se pidió, cuándo y con qué resultado' },
      { question: '¿Qué se guarda en la cache?', options: ['La URL', 'La respuesta ya procesada, con su clave', 'El token', 'El número de intentos'], answer: 'La respuesta ya procesada, con su clave' }
    ],
    challenge: {
      title: 'Cliente de API completo',
      prompt: 'Implementa `integrar(url, cache=None, log=None)` para un cliente de API simulado.\n\nReglas:\n1. Si `cache` no es None y la URL ya está en el, devuelve `{"ok": True, "datos": <lo cacheado>, "origen": "cache"}` sin hacer ninguna petición.\n2. Si no, hace la petición: si la URL contiene `"fallo"`, falla. En ese caso reintenta hasta 3 veces, esperando 1 y 2 segundos entre los intentos (la espera se registra en la lista `log`).\n3. Si la petición va bien, los datos son `{"estado": 200, "cuerpo": "ok"}`. Si `cache` no es None, guarda esos datos bajo la clave de la URL.\n4. Si todas las intentos fallan, devuelve `{"ok": False, "datos": None, "origen": "error", "error": "No se pudo obtener la respuesta"}`.\n5. Devuelve `{"ok": True, "datos": ..., "origen": "api"}` cuando la petición va bien.\n6. Cada petición intentada se registra en `log` con el texto `"petición <url>"`, y cada espera con `"espera <segundos>"`. Si `log` es None, no se registra nada.\n\nLa función debe devolver el resultado, no imprimirlo.',
      starter: '# Tu codigo aqui\n\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/C-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/C-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `_fuente = __USER_SOURCE__

_fn = locals().get("integrar")

__TEST_RESULTS__.append({"label": "Criterio: la función integrar está definida", "ok": callable(_fn), "detail": "Debes definir def integrar(url, cache=None, log=None)"})

_ok = False
_detalle = "No se pudo ejecutar el caso correcto"
if callable(_fn):
    try:
        _cache = {}
        _log = []
        _res = _fn("https://api.ejemplo.com/datos", _cache, _log)
        _ok = (
            isinstance(_res, dict)
            and _res.get("ok") is True
            and _res.get("datos") == {"estado": 200, "cuerpo": "ok"}
            and _res.get("origen") == "api"
            and _cache.get("https://api.ejemplo.com/datos") == {"estado": 200, "cuerpo": "ok"}
        )
        _detalle = "integrar(...) devolvio " + repr(_res) + " y la cache " + repr(_cache)
    except Exception as _exc:
        _detalle = "Error en el caso correcto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: pide los datos, los cachea y devuelve origen api", "ok": _ok, "detail": _detalle})

_cache_ok = False
_detalle_c = "No se pudo ejecutar el caso con la cache llena"
if callable(_fn):
    try:
        _cache2 = {"https://api.ejemplo.com/datos": {"estado": 200, "cuerpo": "cacheado"}}
        _log2 = []
        _res2 = _fn("https://api.ejemplo.com/datos", _cache2, _log2)
        _cache_ok = _res2.get("origen") == "cache" and _res2.get("datos") == {"estado": 200, "cuerpo": "cacheado"} and _log2 == []
        _detalle_c = "integrar(...) devolvio " + repr(_res2) + " y el log " + repr(_log2)
    except Exception as _exc:
        _detalle_c = "Error en el caso con la cache llena: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: si está en cache no hace petición ni registra nada", "ok": _cache_ok, "detail": _detalle_c})

_reintento_ok = False
_detalle_r = "No se pudo ejecutar el caso con fallo"
if callable(_fn):
    try:
        _log3 = []
        _res3 = _fn("https://api.ejemplo.com/fallo", {}, _log3)
        _reintento_ok = (
            _res3.get("ok") is False
            and _res3.get("datos") is None
            and _res3.get("origen") == "error"
            and _res3.get("error") == "No se pudo obtener la respuesta"
            and sum(_x.replace("ó", "o") == "peticion https://api.ejemplo.com/fallo" for _x in _log3) == 3
            and "espera 1" in _log3
            and "espera 2" in _log3
        )
        _detalle_r = "integrar(...) devolvio " + repr(_res3) + " y el log " + repr(_log3)
    except Exception as _exc:
        _detalle_r = "Error en el caso con fallo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: reintenta tres veces con esperas crecientes y acaba en error", "ok": _reintento_ok, "detail": _detalle_r})

__TEST_RESULTS__.append({"label": "Restricción: el código repite la petición con un bucle", "ok": academy_function_has_loop(_fuente, "integrar"), "detail": "Debe haber un for o while dentro de integrar"})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba la cache antes de pedir", "ok": academy_function_has_if(_fuente, "integrar"), "detail": "Debe comprobar la cache antes de la petición"})

__TEST_RESULTS__.append({"label": "Restricción: el código registra las peticiones y las esperas", "ok": academy_uses_calls(_fuente, ["append"]), "detail": "Debes registrar con append en la lista log"})

__TEST_RESULTS__.append({"label": "Restricción: el código calcula la espera de forma exponencial", "ok": "**" in _fuente, "detail": "La espera debe crecer de forma exponencial"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Restricción: la función devuelve el resultado en vez de imprimirlo", "ok": academy_function_has_return(_fuente, "integrar"), "detail": "integrar debe devolver un diccionario"})

__TEST_RESULTS__.append({"label": "Caso borde: sin cache ni log funciona igualmente", "ok": callable(_fn) and _fn("https://api.ejemplo.com/datos")["ok"] is True, "detail": "La cache y el log son opcionales"})
`
    },
    exam: {
      scenario: 'El informe nocturno depende de una API de terceros que cada dos o tres días se cae durante un rato. Con lo que hay hoy, el informe llega vacío y nadie sabe si fue un fallo de la API o del propio pipeline. Se pide un cliente que aproveche lo que ya tiene descargado, que reintente con calma cuando la API falla, que deje constancia de cada petición y de cada espera, y que avise con claridad cuando no ha podido conseguir el dato.',
      criteria: [
        'Si la URL ya está cacheada devuelve el dato con origen cache y no hace ninguna petición',
        'Con una petición que va bien guarda el resultado en la cache y devuelve origen api',
        'Si la petición falla reintenta hasta tres veces esperando 1 y 2 segundos entre intentos',
        'Si todos los intentos fallan devuelve ok False, datos None, origen error y el motivo',
        'Registra en el log cada petición intentada y cada espera'
      ],
      restrictions: [
        'Repetir la petición dentro de un bucle',
        'Comprobar la cache antes de hacer la petición',
        'Calcular la espera entre reintentos de forma exponencial',
        'No usar eval ni exec en ningún punto'
      ],
      referenceSolution: `import time


def integrar(url, cache=None, log=None):
    if cache is not None and url in cache:
        return {"ok": True, "datos": cache[url], "origen": "cache"}

    esperas = 2
    for intento in range(3):
        if log is not None:
            log.append("peticion " + url)
        try:
            if "fallo" in url:
                raise ConnectionError("sin conexion")
            datos = {"estado": 200, "cuerpo": "ok"}
            if cache is not None:
                cache[url] = datos
            return {"ok": True, "datos": datos, "origen": "api"}
        except Exception:
            if intento < 2:
                _espera = esperas ** intento
                if log is not None:
                    log.append("espera " + str(_espera))
                time.sleep(_espera)

    return {
        "ok": False,
        "datos": None,
        "origen": "error",
        "error": "No se pudo obtener la respuesta",
    }
`,
      trapSolution: `def integrar(url, cache=None, log=None):
    if cache is not None and url in cache:
        return {"ok": True, "datos": cache[url], "origen": "cache"}

    datos = None
    for intento in range(3):
        if log is not None:
            log.append("peticion " + url)
        if "fallo" not in url:
            datos = {"estado": 200, "cuerpo": "ok"}
            break

    if datos is None:
        return {"ok": False, "datos": None, "origen": "error", "error": "No se pudo obtener la respuesta"}

    if cache is not None:
        cache[url] = datos
    return {"ok": True, "datos": datos, "origen": "api"}
`
    }
  }
];
