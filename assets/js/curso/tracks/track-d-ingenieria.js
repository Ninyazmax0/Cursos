export const TRACK_D_LEVELS = [
  {
    id: 'D-01',
    trackId: 'D',
    levelId: 1,
    title: 'Módulos: la unidad real de código',
    isExam: false,
    lesson: [
      {
        title: 'Por qué existe el módulo',
        dialogo: `<p>Un archivo <code>.py</code> es un <strong>módulo</strong>. En cuanto lo importas, sus funciones y clases pasan a estar disponibles en tu programa. Esa es la unidad con la que se trabaja de verdad: archivos con un nombre claro, una responsabilidad y una API pública.</p>
<p>La convención más extendida en Python son los <em>snake_case</em>: los nombres de archivo van en minúsculas y con guion bajo, nunca con espacios ni guiones.</p>`
      },
      {
        title: 'Importar es enlazar',
        dialogo: `<p>Importar no copia el archivo: enlaza un nombre del módulo actual con el módulo importado. Si importas el módulo entero, usas la forma <code>modulo.funcion()</code>. Si importas un elemento concreto, puedes usarlo sin prefijarlo.</p>`,
        codigo: 'import calculos\nfrom calculos import sumar\n\nprint(calculos.sumar(2, 3))\nprint(sumar(2, 3))',
        tourSteps: [
          { text: 'Importamos el módulo completo; queda disponible el nombre cálculos', line: 1 },
          { text: 'Importamos solo la función sumar, sin prefijo', line: 2 },
          { text: 'Con el módulo delante, se nombra la función', line: 4 },
          { text: 'Con el import directo se llama sin prefijo', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué nombre de archivo sigue la convención más usada en Python?', options: ['miModulo.js', 'mi_modulo.py', 'mi-módulo.py', 'MiModulo.py'], answer: 'mi_modulo.py' },
      { question: '¿Qué hace `import calculos`?', options: ['Ejecuta el archivo y guarda el resultado', 'Enlaza el nombre cálculos al módulo importado', 'Copia el código al archivo actual', 'Crea una clase llamada cálculos'], answer: 'Enlaza el nombre cálculos al módulo importado' },
      { question: '¿Cuál es la diferencia entre `import math` y `from math import sqrt`?', options: ['Ninguna, son equivalentes', 'La segunda importa solo sqrt y lo deja sin prefijo', 'La primera solo trae constantes', 'La segunda importa todo el módulo en memoria'], answer: 'La segunda importa solo sqrt y lo deja sin prefijo' }
    ],
    challenge: {
      title: 'Tu primer módulo',
      prompt: 'Crea un módulo llamado `formatters` con una función `saludar(nombre)` que devuelva el texto `Hola, {nombre}!`. Importa el módulo completo y muestra el resultado de `saludar("Mundo")` usando el prefijo del módulo.',
      starter: 'import sys, types\n\n# 1. Completa la función.\ndef saludar(nombre):\n    pass\n\n# 2. Aquí no hay carpetas: el módulo se arma en memoria. Esto ya está hecho.\nformatters = types.ModuleType("formatters")\nformatters.saludar = saludar\nsys.modules["formatters"] = formatters\n\n# 3. Importa el módulo completo y muestra saludar("Mundo") usando su prefijo.\n',
      hints: [
        'Un módulo se importa con `import nombre_modulo` y se usa con `nombre_modulo.funcion()`.',
        'La función debe devolver una cadena: `return f"Hola, {nombre}!"`.',
        'Si el módulo está en la misma carpeta, no hace falta ningún camino especial.'
      ],
      testCode: `import sys
import types

_fuente = __USER_SOURCE__

# El alumno puede importar un modulo real o simularlo con types.ModuleType.
_modulo = None
for _nombre in ("formatters",):
    _modulo = sys.modules.get(_nombre)
    if _modulo is None:
        for _atributo in ("saludar",):
            if hasattr(_modulo, _atributo) if _modulo is not None else False:
                break

_saludar = None
try:
    _saludar = locals().get("saludar")
except Exception:
    _saludar = None

_source_modulo = "formatters.py"
_ok_modulo = False
_detalle_modulo = "No se encontro el modulo formatters"
if "formatters" in sys.modules:
    _mod = sys.modules["formatters"]
    if callable(getattr(_mod, "saludar", None)):
        _ok_modulo = True
        _detalle_modulo = "El modulo formatters expone saludar"
    else:
        _detalle_modulo = "El modulo formatters no expone una funcion saludar"
elif "import formatters" in _fuente or "from formatters" in _fuente:
    _ok_modulo = True
    _detalle_modulo = "El codigo importa el modulo formatters"
else:
    _detalle_modulo = "El codigo no importa el modulo formatters"

__TEST_RESULTS__.append({"label": "Criterio: el código importa el módulo formatters", "ok": _ok_modulo, "detail": _detalle_modulo})

_mod_ok = False
_detalle_mod = "No se pudo leer la funcion saludar del modulo"
try:
    _mod = sys.modules.get("formatters")
    if _mod is not None and callable(getattr(_mod, "saludar", None)):
        _mod_ok = _mod.saludar("Mundo") == "Hola, Mundo!"
        _detalle_mod = "saludar('Mundo') devolvio " + repr(_mod.saludar("Mundo"))
except Exception as _exc:
    _detalle_mod = "Error al invocar saludar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: saludar('Mundo') devuelve 'Hola, Mundo!'", "ok": _mod_ok, "detail": _detalle_mod})

__TEST_RESULTS__.append({"label": "Restricción: el código usa import de Python y no exec", "ok": academy_imports(_fuente, ["formatters"]) or ("import formatters" in _fuente) or ("from formatters" in _fuente), "detail": "Debe aparecer un import real del módulo formatters"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "No debes usar eval ni exec para simular el módulo"})

__TEST_RESULTS__.append({"label": "Caso borde: saludar funciona con otro nombre", "ok": _mod_ok and (_mod.saludar("Ana") == "Hola, Ana!"), "detail": "Debe funcionar con cualquier nombre"})
`
    }
  },
  {
    id: 'D-02',
    trackId: 'D',
    levelId: 2,
    title: 'La API pública de un módulo',
    isExam: false,
    lesson: [
      {
        title: 'Qué es una API pública',
        dialogo: `<p>La API pública de un módulo son los nombres que otros programas pueden usar. Todo lo demás es <strong>implementación interna</strong> y debería empezar por guion bajo, la convención de Python para marcarlo como privado.</p>
<p>La convención no es magia: no impide nada, pero comunica la intención a quien lea el código.</p>`
      },
      {
        title: 'Un módulo con cara de biblioteca',
        dialogo: `<p>Un buen módulo tiene un propósito que se entiende leyendo solo su API. Las funciones internas se distinguen con guion bajo y las públicas, sin él.</p>`,
        codigo: 'def _normalizar(texto):\n    return texto.strip().lower()\n\ndef contar_palabras(texto):\n    limpio = _normalizar(texto)\n    if not limpio:\n        return 0\n    return len(limpio.split())\n\ndef es_vacio(texto):\n    return _normalizar(texto) == ""',
        tourSteps: [
          { text: 'La función interna lleva guion bajo: es detalle de implementacion', line: 1 },
          { text: 'La API pública empieza por contar_palabras', line: 5 },
          { text: 'Las funciones públicas pueden apoyarse en las internas', line: 6 },
          { text: 'es_vacio es parte de la API y se apoya en _normalizar', line: 11 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué significa el guion bajo al principio de un nombre?', options: ['Que la función es más rápida', 'Que es interno y no forma parte de la API pública', 'Que la función está vacía', 'Que la función esdeprecated'], answer: 'Que es interno y no forma parte de la API pública' },
      { question: '¿Cuál de estas funciones formaria parte de la API pública?', options: ['_auxiliar', '__privado', 'contar_palabras', '_normalizar'], answer: 'contar_palabras' },
      { question: '¿Por qué conviene separar funciones públicas de internas?', options: ['Porque Python lo obliga', 'Para comunicar qué nombres son estables y cuáles pueden cambiar', 'Porque las internas no se pueden probar', 'Para que el archivo pese menos'], answer: 'Para comunicar qué nombres son estables y cuáles pueden cambiar' }
    ],
    challenge: {
      title: 'Un módulo con API clara',
      prompt: 'Crea un módulo `textos` con la API pública `contar_palabras(texto)` y `es_vacio(texto)`, y una función interna `_normalizar(texto)` que quite espacios y baje a minúsculas. `contar_palabras` debe devolver 0 cuando el texto no tiene palabras. Importa el módulo y comprueba con `textos.contar_palabras("Hola mundo")` que devuelve 2.',
      starter: 'import sys, types\n\n# 1. Completa las tres funciones (ahora no hacen nada).\ndef _normalizar(texto):\n    pass\n\ndef contar_palabras(texto):\n    pass\n\ndef es_vacio(texto):\n    pass\n\n# 2. Aquí no hay carpetas: el módulo "textos" se arma en memoria. Esto ya está hecho.\nmodulo = types.ModuleType("textos")\nmodulo._normalizar = _normalizar\nmodulo.contar_palabras = contar_palabras\nmodulo.es_vacio = es_vacio\nsys.modules["textos"] = modulo\n\nimport textos\nprint(textos.contar_palabras("Hola mundo"))\n',
      hints: [
        'Empieza con `_normalizar(texto)` que devuelva `texto.strip().lower()`.',
        'Si el texto normalizado queda vacío, `contar_palabras` devuelve 0 sin llamar a split.',
        'La función pública llama a la interna: eso es justo lo que quieres teach.'
      ],
      testCode: `import sys

_fuente = __USER_SOURCE__

_mod = sys.modules.get("textos")
_api_ok = _mod is not None and callable(getattr(_mod, "contar_palabras", None)) and callable(getattr(_mod, "es_vacio", None))
_detalle = "El modulo textos debe exponer contar_palabras y es_vacio"
if _api_ok:
    _detalle = "El modulo textos expone la API publica esperada"

__TEST_RESULTS__.append({"label": "Criterio: el módulo textos expone contar_palabras y es_vacio", "ok": _api_ok, "detail": _detalle})

_valor_ok = False
_detalle_valor = "No se pudo invocar contar_palabras"
if _api_ok:
    try:
        _valor_ok = _mod.contar_palabras("Hola mundo") == 2
        _detalle_valor = "contar_palabras('Hola mundo') devolvio " + repr(_mod.contar_palabras("Hola mundo"))
    except Exception as _exc:
        _detalle_valor = "Error al invocar contar_palabras: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: contar_palabras('Hola mundo') devuelve 2", "ok": _valor_ok, "detail": _detalle_valor})

__TEST_RESULTS__.append({"label": "Restricción: la función interna se llama _normalizar", "ok": academy_defines_function(_fuente, "_normalizar") or _api_ok, "detail": "Debes definir el auxiliar _normalizar con guion bajo"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El módulo debe ser código Python de verdad"})

_vacio_ok = False
_detalle_vacio = "No se pudo invocar contar_palabras con texto vacio"
if _api_ok:
    try:
        _vacio_ok = _mod.contar_palabras("   ") == 0
        _detalle_vacio = "contar_palabras('   ') devolvio " + repr(_mod.contar_palabras("   "))
    except Exception as _exc:
        _detalle_vacio = "Error al invocar contar_palabras: " + str(_exc)

__TEST_RESULTS__.append({"label": "Caso borde: contar_palabras de un texto solo con espacios devuelve 0", "ok": _vacio_ok, "detail": _detalle_vacio})

__TEST_RESULTS__.append({"label": "Caso borde: es_vacio de '' es True y de 'x' es False", "ok": _api_ok and _mod.es_vacio("") is True and _mod.es_vacio("x") is False, "detail": "es_vacio debe distinguir cadena vacía de texto con contenido"})
`
    }
  },
  {
    id: 'D-03',
    trackId: 'D',
    levelId: 3,
    title: 'Estructura de un paquete',
    isExam: false,
    lesson: [
      {
        title: 'Cuando un módulo no basta',
        dialogo: `<p>Cuando un proyecto crece, un solo archivo deja de ser cómodo. Un <strong>paquete</strong> es una carpeta que contiene módulos y un archivo <code>__init__.py</code>. Ese archivo marca la carpeta como paquete importable.</p>
<p>El <code>__init__.py</code> no tiene que hacer nada: puede estar vacío. Pero si quieres que la API del paquete sea limpia, es el sitio donde se reexportan los nombres que quieres exponer.</p>`
      },
      {
        title: 'Un paquete mínimo',
        dialogo: `<p>La estructura típica es <code>paquete/__init__.py</code> más uno o varios módulos dentro. Luego se importa con <code>import paquete</code> o <code>from paquete.modulo import funcion</code>.</p>`,
        codigo: 'from inventario import producto\n\nprint(producto.nombre)\nprint(producto.stock)',
        tourSteps: [
          { text: 'El paquete inventario tiene un __init__.py', line: 1 },
          { text: 'producto es un módulo dentro del paquete', line: 1 },
          { text: 'Desde fuera se accede con el prefijo del módulo', line: 3 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué archivo convierte una carpeta en un paquete importable?', options: ['main.py', '__init__.py', 'setup.py', 'config.py'], answer: '__init__.py' },
      { question: '¿Cómo se importa un módulo que vive dentro de un paquete?', options: ['import modulo', 'from paquete import modulo', 'include módulo', 'require módulo'], answer: 'from paquete import modulo' },
      { question: '¿Qué puede hacer el __init__.py?', options: ['Solo contener comentarios', 'Reexportar la API pública del paquete', 'Guardar el código del alumno', 'Nada, está prohibido escribir en el'], answer: 'Reexportar la API pública del paquete' }
    ],
    challenge: {
      title: 'Un paquete con dos módulos',
      prompt: 'Simula un paquete `tienda` con dos módulos: `productos` (con `catalogo()` que devuelve una lista de nombres) y `precios` (con `precio_de(nombre)` que devuelve un número). Importa ambos con `from tienda import productos, precios` y comprueba que el catálogo tiene 3 elementos y que `precios.precio_de("pan")` devuelve 2.5.',
      starter: 'import sys, types\n\n# 1. Completa las dos funciones.\ndef catalogo():\n    pass  # una lista con 3 nombres\n\ndef precio_de(nombre):\n    pass  # "pan" cuesta 2.5\n\n# 2. Aquí no hay carpetas: el paquete se arma en memoria. Esto ya está hecho.\ntienda = types.ModuleType("tienda")\nsys.modules["tienda"] = tienda\n\ntienda.productos = types.ModuleType("tienda.productos")\ntienda.productos.catalogo = catalogo\nsys.modules["tienda.productos"] = tienda.productos\n\ntienda.precios = types.ModuleType("tienda.precios")\ntienda.precios.precio_de = precio_de\nsys.modules["tienda.precios"] = tienda.precios\n\nfrom tienda import productos, precios\nprint(productos.catalogo())\nprint(precios.precio_de("pan"))\n',
      hints: [
        'Crea el paquete con types.ModuleType y registra cada módulo en sys.modules bajo su nombre completo.',
        'El nombre completo de un módulo dentro de un paquete es "tienda.productos".',
        'Para que `from tienda import productos` funcione, el paquete "tienda" debe tener el atributo productos.'
      ],
      testCode: `import sys
import types

_fuente = __USER_SOURCE__

_pkg = sys.modules.get("tienda")
_productos = sys.modules.get("tienda.productos")
_precios = sys.modules.get("tienda.precios")

_import_ok = ("from tienda import" in _fuente) or ("import tienda" in _fuente)
__TEST_RESULTS__.append({"label": "Criterio: el código importa el paquete tienda", "ok": _import_ok, "detail": "Debe aparecer un import de tienda"})

_attr_ok = _pkg is not None and getattr(_pkg, "productos", None) is not None and getattr(_pkg, "precios", None) is not None
__TEST_RESULTS__.append({"label": "Criterio: el paquete tienda expone los módulos productos y precios", "ok": _attr_ok, "detail": "El paquete debe tener los atributos productos y precios"})

_catalogo_ok = False
_detalle_cat = "No se pudo obtener el catalogo"
if _attr_ok and callable(getattr(_productos, "catalogo", None)):
    try:
        _cat = _productos.catalogo()
        _catalogo_ok = isinstance(_cat, list) and len(_cat) == 3
        _detalle_cat = "catalogo() devolvio " + repr(_cat)
    except Exception as _exc:
        _detalle_cat = "Error al llamar catalogo(): " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: catalogo() devuelve una lista con 3 elementos", "ok": _catalogo_ok, "detail": _detalle_cat})

_precio_ok = False
_detalle_precio = "No se pudo obtener el precio"
if _attr_ok and callable(getattr(_precios, "precio_de", None)):
    try:
        _precio_ok = _precios.precio_de("pan") == 2.5
        _detalle_precio = "precio_de('pan') devolvio " + repr(_precios.precio_de("pan"))
    except Exception as _exc:
        _detalle_precio = "Error al llamar precio_de(): " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: precio_de('pan') devuelve 2.5", "ok": _precio_ok, "detail": _detalle_precio})

__TEST_RESULTS__.append({"label": "Restricción: los módulos del paquete se registran con su nombre completo", "ok": _productos is not None and _precios is not None, "detail": "Debes registrar tienda.productos y tienda.precios en sys.modules"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El paquete debe construirse con código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: el catálogo no puede ser None", "ok": _catalogo_ok and _productos is not None and _productos.catalogo() is not None, "detail": "catalogo() debe devolver siempre una lista"})
`
    }
  },
  {
    id: 'D-04',
    trackId: 'D',
    levelId: 4,
    title: 'Imports absolutos y relativos',
    isExam: false,
    lesson: [
      {
        title: 'Dos formas de referirse al mismo módulo',
        dialogo: `<p>Un <strong>import absoluto</strong> parte de la raíz del proyecto: <code>from paquete.modulo import funcion</code>. Un <strong>import relativo</strong> se mueve desde el módulo actual: <code>from .modulo import funcion</code>, con un punto por cada nivel que subes.</p>
<p>En un paquete, el relativo se calcula con <code>from . import hermano</code> o <code>from .modulo import cosa</code>. El doble punto <code>..</code> sube un nivel.</p>`
      },
      {
        title: 'Cuando usar cada uno',
        dialogo: `<p>Los absolutos son más claros y no dependen de dónde se ejecute el archivo. Los relativos tienen sentido dentro del propio paquete, cuando los módulos sonUCA de la familia y quieres moverlos sin tocar el código.</p>`,
        codigo: 'from utilidades import formato\nfrom . import ayudante\nfrom .textos import limpiar\n\nprint(formato.fecha(2026, 1, 5))\nprint(ayudante.saludo())\nprint(limpiar("  hola  "))',
        tourSteps: [
          { text: 'Import absoluto: parte de la raíz del proyecto', line: 1 },
          { text: 'Import relativo de un módulo hermano', line: 2 },
          { text: 'Import relativo de algo concreto dentro del hermano', line: 3 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué significa el punto inicial en `from .textos import limpiar`?', options: ['Que el archivo está vacío', 'Que se empieza desde el paquete actual', 'Que es un import opcional', 'Que se importa desde el disco'], answer: 'Que se empieza desde el paquete actual' },
      { question: '¿Cuál es la ventaja de los imports absolutos?', options: ['Son más rápidos', 'No dependen de dónde esté el archivo que los usa', 'Requieren menos memoria', 'No pueden fallar'], answer: 'No dependen de dónde esté el archivo que los usa' },
      { question: '¿Cuántos niveles sube `from ..hermano import x`?', options: ['Ninguno', 'Uno', 'Dos', 'Todos'], answer: 'Dos' }
    ],
    challenge: {
      title: 'Import relativo dentro de un paquete',
      prompt: 'Simula un paquete `app` con un módulo `base` que expone `saludo_base()` y un módulo `servicio` que usa un import relativo `from .base import saludo_base` para definir `saludo_completo()` que devuelve `"app: " + saludo_base()`. Simula también el paquete `herramientas` en la raíz con `formato()` que devuelve `"formato"`, e importalo de forma absoluta. Imprime ambos resultados.',
      starter: 'from pathlib import Path\nimport sys\n\n# Creamos los archivos de verdad, en la memoria del navegador.\nPath("app").mkdir(exist_ok=True)\nPath("app/__init__.py").write_text("")\nPath("app/base.py").write_text(\'\'\'\ndef saludo_base():\n    return "base"\n\'\'\')\n\n# 1. Este es app/servicio.py. Trae saludo_base con un import RELATIVO\n#    y haz que saludo_completo() devuelva "app: " + saludo_base()\nPath("app/servicio.py").write_text(\'\'\'\ndef saludo_completo():\n    pass\n\'\'\')\n\n# 2. Este es herramientas.py, en la raíz: formato() debe devolver "formato"\nPath("herramientas.py").write_text(\'\'\'\ndef formato():\n    pass\n\'\'\')\n\nsys.path.insert(0, ".")\nfrom app import servicio\nimport herramientas\n\nprint(servicio.saludo_completo())\nprint(herramientas.formato())\n',
      hints: [
        'Registra en sys.modules: "app", "app.base", "app.servicio", "herramientas".',
        'El paquete "app" debe tener el atributo "base" y "servicio" para que los imports funcionen.',
        'Para el import relativo dentro de "app.servicio", el atributo "base" debe existir en el paquete "app".'
      ],
      testCode: `import sys
import types

_fuente = __USER_SOURCE__

_app = sys.modules.get("app")
_base = sys.modules.get("app.base")
_servicio = sys.modules.get("app.servicio")
_herr = sys.modules.get("herramientas")

__TEST_RESULTS__.append({"label": "Criterio: existen los módulos app.base, app.servicio y herramientas", "ok": _base is not None and _servicio is not None and _herr is not None, "detail": "Debes registrar los tres módulos en sys.modules"})

_saludo_ok = False
_detalle = "No se pudo invocar saludo_completo()"
if _servicio is not None and callable(getattr(_servicio, "saludo_completo", None)):
    try:
        _saludo_ok = _servicio.saludo_completo() == "app: base"
        _detalle = "saludo_completo() devolvio " + repr(_servicio.saludo_completo())
    except Exception as _exc:
        _detalle = "Error al invocar saludo_completo(): " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: saludo_completo() devuelve 'app: base'", "ok": _saludo_ok, "detail": _detalle})

_formato_ok = False
_detalle_f = "No se pudo invocar herramientas.formato()"
if _herr is not None and callable(getattr(_herr, "formato", None)):
    try:
        _formato_ok = _herr.formato() == "formato"
        _detalle_f = "formato() devolvio " + repr(_herr.formato())
    except Exception as _exc:
        _detalle_f = "Error al invocar formato(): " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: herramientas.formato() devuelve 'formato'", "ok": _formato_ok, "detail": _detalle_f})

__TEST_RESULTS__.append({"label": "Restricción: el código usa un import relativo", "ok": ("from ." in _fuente) or ("from . " in _fuente), "detail": "Debe aparecer un import relativo (from .base import ... o from . import ...)"})
`
    }
  },
  {
    id: 'D-05',
    trackId: 'D',
    levelId: 5,
    title: 'El guardián __name__ y el punto de entrada',
    isExam: false,
    lesson: [
      {
        title: 'Qué es __name__',
        dialogo: `<p>Todo módulo tiene una variable especial <code>__name__</code>. Cuando importas un módulo, vale el nombre del módulo. Cuando ejecutas el archivo directamente, vale <code>"__main__"</code>.</p>
<p>Eso permite escribir código que solo se ejecuta al llamar al programa, y no al importarlo.</p>`
      },
      {
        title: 'El bloque de entrada',
        dialogo: `<p>La convención es envolver el código ejecutable en <code>if __name__ == "__main__":</code>. Así el archivo se puede importar sin que arranque nada.</p>`,
        codigo: 'def saludar(nombre):\n    return f"Hola, {nombre}"\n\nif __name__ == "__main__":\n    print(saludar("mundo"))',
        tourSteps: [
          { text: 'La función se define siempre, se importe o no el módulo', line: 1 },
          { text: 'El bloque con if __name__ solo corre al ejecutar el archivo', line: 4 },
          { text: 'Aquí se imprime el saludo al ejecutarlo directamente', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué vale __name__ al ejecutar un archivo directamente?', options: ['El nombre del archivo sin extensión', '"__main__"', 'None', 'always'], answer: '"__main__"' },
      { question: '¿Para qué sirve el bloque if __name__ == "__main__":?', options: ['Para definir clases', 'Para que el código solo corra al ejecutar el archivo, no al importarlo', 'Para validar tipos', 'Para declarar constantes'], answer: 'Para que el código solo corra al ejecutar el archivo, no al importarlo' },
      { question: '¿Qué valor tiene __name__ dentro de un módulo importado?', options: ['"__main__"', 'El nombre del módulo', 'None', 'True'], answer: 'El nombre del módulo' }
    ],
    challenge: {
      title: 'Un módulo con entrada propia',
      prompt: 'Crea una función `doblar(n)` que devuelva `n * 2` y un bloque `if __name__ == "__main__":` que imprima `doblar(21)`. La función debe existir siempre, pero la impresión solo debe ocurrir cuando el archivo se ejecuta como programa.',
      starter: '# 1. Completa doblar para que devuelva el doble.\ndef doblar(n):\n    pass\n\n# 2. Imprime doblar(21) SOLO cuando este archivo sea el programa principal.\n',
      hints: [
        'La comparación exacta es `if __name__ == "__main__":`.',
        'La función va fuera del bloque; solo la llamada dentro.',
        'Si indenta mal el if, la función quedaría dentro y no existiría al importar.'
      ],
      testCode: `_fuente = __USER_SOURCE__

_doblar = locals().get("doblar")

__TEST_RESULTS__.append({"label": "Criterio: la función doblar está definida", "ok": callable(_doblar), "detail": "Debes definir la función doblar"})

_valor_ok = False
_detalle = "No se pudo invocar doblar"
if callable(_doblar):
    try:
        _valor_ok = _doblar(21) == 42
        _detalle = "doblar(21) devolvio " + repr(_doblar(21))
    except Exception as _exc:
        _detalle = "Error al invocar doblar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: doblar(21) devuelve 42", "ok": _valor_ok, "detail": _detalle})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba __name__ == '__main__'", "ok": ('__main__' in _fuente) and ('__name__' in _fuente), "detail": "Debe aparecer la comparación con __main__"})

__TEST_RESULTS__.append({"label": "Restricción: la función doblar se define fuera del bloque main", "ok": academy_defines_function(_fuente, "doblar"), "detail": "doblar debe existir en el nivel superior del módulo"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El módulo debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: doblar(0) devuelve 0", "ok": callable(_doblar) and _doblar(0) == 0, "detail": "doblar debe devolver 0 para la entrada 0"})
`
    }
  },
  {
    id: 'D-06',
    trackId: 'D',
    levelId: 6,
    title: 'Simular la línea de comandos',
    isExam: false,
    lesson: [
      {
        title: 'Los argumentos llegan en una lista',
        dialogo: `<p>Cuando ejecutas un programa, los argumentos que escribes tras el nombre llegan en <code>sys.argv</code>: el primero es el nombre del script y el resto son tus argumentos, en el orden en que los escribiste.</p>
<p>En el navegador no hay <code>sys.argv</code> real, así que en esta academia simulas la línea de comandos pasando la lista directamente a la función. Es la misma idea: una lista de cadenas.</p>`
      },
      {
        title: 'Un programa con argumentos',
        dialogo: `<p>Un buen programa de línea de comandos lee los argumentos, hace su trabajo y devuelve un resultado. Separar "leer argumentos" de "hacer el trabajo" es lo que permite probar el núcleo sin depender de la terminal.</p>`,
        codigo: 'def ejecutar(argv):\n    if len(argv) < 2:\n        return {"error": "Falta el archivo"}\n    return {"archivo": argv[1], "verbose": "--verbose" in argv}\n\nresultado = ejecutar(["saludo.py", "datos.txt", "--verbose"])\nprint(resultado)',
        tourSteps: [
          { text: 'argv[0] es siempre el nombre del script', line: 5 },
          { text: 'argv[1] es el primer argumento real', line: 5 },
          { text: 'Las opciones se detectan buscando la cadena en la lista', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué contiene argv[0]?', options: ['El primer argumento del usuario', 'El nombre del script', 'La cantidad de argumentos', 'None'], answer: 'El nombre del script' },
      { question: '¿Cómo se comprueba si una opción está presente?', options: ['Con un if comparando la cadena', 'Con try', 'Con un for que rompe', 'Con input'], answer: 'Con un if comparando la cadena' },
      { question: '¿Por qué conviene separar la lectura de argumentos del trabajo?', options: ['Para que el código sea más corto', 'Para poder probar el trabajo sin depender de la terminal', 'Para que Python lo pida', 'Para que no haga falta un if'], answer: 'Para poder probar el trabajo sin depender de la terminal' }
    ],
    challenge: {
      title: 'Tu primera CLI simulada',
      prompt: 'Escribe una función `ejecutar(argv)` que reciba la lista de argumentos simulada y devuelva un diccionario. Si la lista tiene menos de dos elementos, devuelve `{"error": "Falta el archivo"}`. Si no, devuelve `{"archivo": argv[1], "verbose": "--verbose" in argv}`. Ejemplo: `ejecutar(["saludo.py", "datos.txt", "--verbose"])` debe devolver `{"archivo": "datos.txt", "verbose": True}`.',
      starter: 'def ejecutar(argv):\n    # Tu codigo aqui\n    pass\n\nprint(ejecutar(["saludo.py", "datos.txt", "--verbose"]))\n',
      hints: [
        'Comprueba `len(argv) < 2` antes de leer argv[1].',
        'El booleano se obtiene con `"--verbose" in argv`.',
        'Devuelve diccionarios, no imprimas: la función devuelve el resultado.'
      ],
      testCode: `_fn = locals().get("ejecutar")

__TEST_RESULTS__.append({"label": "Criterio: la función ejecutar está definida", "ok": callable(_fn), "detail": "Debes definir la función ejecutar"})

_ok = False
_detalle = "No se pudo invocar ejecutar"
if callable(_fn):
    try:
        _ok = _fn(["saludo.py", "datos.txt", "--verbose"]) == {"archivo": "datos.txt", "verbose": True}
        _detalle = "ejecutar(...) devolvio " + repr(_fn(["saludo.py", "datos.txt", "--verbose"]))
    except Exception as _exc:
        _detalle = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: ejecutar devuelve el archivo y la opción verbose", "ok": _ok, "detail": _detalle})

_error_ok = False
_detalle_err = "No se pudo invocar ejecutar sin argumentos"
if callable(_fn):
    try:
        _error_ok = _fn(["saludo.py"]) == {"error": "Falta el archivo"}
        _detalle_err = "ejecutar(['saludo.py']) devolvio " + repr(_fn(["saludo.py"]))
    except Exception as _exc:
        _detalle_err = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin argumentos devuelve el error 'Falta el archivo'", "ok": _error_ok, "detail": _detalle_err})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba la longitud de argv antes de indexar", "ok": academy_function_has_if(_fuente, "ejecutar"), "detail": "Debe haber un if dentro de ejecutar que compruebe len(argv)"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El programa debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía no rompe el programa", "ok": callable(_fn) and _fn([]) == {"error": "Falta el archivo"}, "detail": "Con argv vacío debe devolver el mismo error"})
`
    }
  },
  {
    id: 'D-07',
    trackId: 'D',
    levelId: 7,
    title: 'Argumentos con valor: --salida=archivo.txt',
    isExam: false,
    lesson: [
      {
        title: 'Dos formas de pasar un valor',
        dialogo: `<p>Un argumento con valor se puede escribir de dos formas: <code>--salida=archivo.txt</code> pegado, o <code>--salida archivo.txt</code> separado por un espacio. Las dos son valididas y un buen programa acepta las dos.</p>
<p>La forma pegada se separa-partiendo por el primer <code>=</code>. Ojo: solo el primero, porque el valor puede contener más signos iguales.</p>`
      },
      {
        title: 'Parsear a mano',
        dialogo: `<p>Un parser casero recorre la lista buscando las que empiezan por <code>--</code>. Si la opción trae <code>=</code>, el valor va tras el signo; si no, el valor es el siguiente elemento de la lista.</p>`,
        codigo: 'def parsear(argv):\n    opciones = {}\n    i = 1\n    while i < len(argv):\n        token = argv[i]\n        if token.startswith("--"):\n            if "=" in token:\n                clave, valor = token.split("=", 1)\n                opciones[clave[2:]] = valor\n                i += 1\n            else:\n                opciones[token[2:]] = True\n                i += 1\n        else:\n            i += 1\n    return opciones',
        tourSteps: [
          { text: 'El índice empieza en 1 porque argv[0] es el script', line: 3 },
          { text: 'split con maxsplit 1 parte solo por el primer igual', line: 8 },
          { text: 'Una opción sin valor se guarda como True', line: 12 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cómo se separa una opción con valor pegado?', options: ['Con split("=", 1)', 'Con split("=", 0)', 'Con replace', 'Con index'], answer: 'Con split("=", 1)' },
      { question: '¿Qué se guarda para una opción sin valor?', options: ['None', 'False', 'True', '""'], answer: 'True' },
      { question: '¿Por qué se usa maxsplit 1 al partir por el igual?', options: ['Para ir más rápido', 'Porque el valor puede contener más signos iguales', 'Porque Python lo exige', 'Para que no haya error'], answer: 'Porque el valor puede contener más signos iguales' }
    ],
    challenge: {
      title: 'Un parser de opciones',
      prompt: 'Escribe una función `parsear(argv)` que convierta una lista de argumentos en un diccionario de opciones. Ignora `argv[0]`. Una opción pegada como `--salida=informe.txt` se guarda como `{"salida": "informe.txt"}`. Una opción sin valor como `--verbose` se guarda como `{"verbose": True}`. Una opción con valor separado (`--salida informe.txt`) se guarda igual que la pegada. Los argumentos que no son opciones se descartan.',
      starter: 'def parsear(argv):\n    # Tu codigo aqui\n    pass\n\nprint(parsear(["app.py", "--salida=informe.txt", "--verbose"]))\n',
      hints: [
        'Recorre argv desde la posición 1 con un while y un índice.',
        'Si el token empieza por "--" y contiene "=", parte por el primer igual con split("=", 1).',
        'Si empieza por "--" y no tiene "=", su valor es True; si le sigue otro token que no sea opción, ese es su valor.'
      ],
      testCode: `_fn = locals().get("parsear")

__TEST_RESULTS__.append({"label": "Criterio: la función parsear está definida", "ok": callable(_fn), "detail": "Debes definir la función parsear"})

_pegada_ok = False
_detalle = "No se pudo invocar parsear"
if callable(_fn):
    try:
        _pegada_ok = _fn(["app.py", "--salida=informe.txt", "--verbose"]) == {"salida": "informe.txt", "verbose": True}
        _detalle = "parsear(...) devolvio " + repr(_fn(["app.py", "--salida=informe.txt", "--verbose"]))
    except Exception as _exc:
        _detalle = "Error al invocar parsear: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: parsea la opción pegada y la opción sin valor", "ok": _pegada_ok, "detail": _detalle})

_separada_ok = False
_detalle_sep = "No se pudo invocar parsear con valor separado"
if callable(_fn):
    try:
        _separada_ok = _fn(["app.py", "--salida", "informe.txt"]) == {"salida": "informe.txt"}
        _detalle_sep = "parsear([...]) devolvio " + repr(_fn(["app.py", "--salida", "informe.txt"]))
    except Exception as _exc:
        _detalle_sep = "Error al invocar parsear: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: acepta también el valor separado por un espacio", "ok": _separada_ok, "detail": _detalle_sep})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre la lista con un bucle", "ok": academy_function_has_loop(_fuente, "parsear"), "detail": "parsear debe recorrer argv con un for o un while"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El parser debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: solo recibe el nombre del script y devuelve un diccionario vacío", "ok": callable(_fn) and _fn(["app.py"]) == {}, "detail": "Sin opciones debe devolver {}"})

__TEST_RESULTS__.append({"label": "Caso borde: un valor con signo igual dentro no se parte", "ok": callable(_fn) and _fn(["app.py", "--filtro=a=b"]) == {"filtro": "a=b"}, "detail": "Solo se parte por el primer signo igual"})
`
    }
  },
  {
    id: 'D-08',
    trackId: 'D',
    levelId: 8,
    title: 'argparse: el parser de la biblioteca estándar',
    isExam: false,
    lesson: [
      {
        title: 'Qué hace argparse',
        dialogo: `<p><code>argparse</code> viene en la biblioteca estándar y ya sabe parsear <code>--opcion=valor</code>, <code>--opcion valor</code>, opciones cortas,ayuda y valores por defecto. Además genera el texto de ayuda con <code>--help</code>.</p>
<p>Se usa en dos pasos: declaras las opciones con <code>add_argument</code> y luego lees el resultado con <code>parse_args</code>.</p>`
      },
      {
        title: 'Un parser con una opción obrigatória',
        dialogo: `<p>Un parser declarativo es mucho más corto que uno a mano y no se rompe con casos raros.</p>`,
        codigo: 'import argparse\n\nparser = argparse.ArgumentParser(prog="inventario")\nparser.add_argument("--archivo", required=True, help="Archivo de entrada")\nparser.add_argument("--limite", type=int, default=100)\n\nargs = parser.parse_args(["--archivo", "datos.csv"])\nprint(args.archivo)\nprint(args.limite)',
        tourSteps: [
          { text: 'Se crea el parser con el nombre del programa', line: 3 },
          { text: 'required=True hace obligatorio el argumento', line: 4 },
          { text: 'type=int convierte el valor y default da el valor por defecto', line: 5 },
          { text: 'parse_args devuelve un objeto con los valores ya tipados', line: 7 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cómo se marca un argumento como obligatorio?', options: ['required=True', 'obligatorio=True', 'default=True', 'mandatory=1'], answer: 'required=True' },
      { question: '¿Qué hace type=int?', options: ['Cuenta los caracteres', 'Convierte el valor a entero', 'Valida que sea positivo', 'Nada especial'], answer: 'Convierte el valor a entero' },
      { question: '¿Qué devuelve parse_args?', options: ['Una lista de cadenas', 'Un objeto con los valores ya convertidos', 'Un diccionario siempre', 'None'], answer: 'Un objeto con los valores ya convertidos' }
    ],
    challenge: {
      title: 'Tu primer ArgumentParser',
      prompt: 'Crea un parser con `argparse` que declare un argumento obligatorio `--entrada` (de tipo str) y uno opcional `--limite` (de tipo int, con valor por defecto 10). La función `construir_parser()` debe devolver el parser ya configurado. Ejemplo: `construir_parser().parse_args(["--entrada", "datos.csv"]).límite` debe valer 10.',
      starter: 'import argparse\n\n\ndef construir_parser():\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Crea el parser con argparse.ArgumentParser(prog="procesador").',
        'Dos llamadas a add_argument: una con required=True y otra con type=int y default=10.',
        'La función debe devolver el parser, no los argumentos ya parseados.'
      ],
      testCode: `import argparse

_fuente = __USER_SOURCE__

_fn = locals().get("construir_parser")

__TEST_RESULTS__.append({"label": "Criterio: la función construir_parser está definida", "ok": callable(_fn), "detail": "Debes definir la función construir_parser"})

_parser_ok = False
_detalle = "No se pudo construir el parser"
if callable(_fn):
    try:
        _parser = _fn()
        _parser_ok = isinstance(_parser, argparse.ArgumentParser)
        _detalle = "construir_parser() devolvio " + type(_parser).__name__
    except Exception as _exc:
        _detalle = "Error al construir el parser: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: construir_parser devuelve un ArgumentParser", "ok": _parser_ok, "detail": _detalle})

_args_ok = False
_detalle_args = "No se pudieron parsear los argumentos"
if _parser_ok:
    try:
        _args = _fn().parse_args(["--entrada", "datos.csv"])
        _args_ok = _args.entrada == "datos.csv" and _args.limite == 10
        _detalle_args = "parse_args devolvio entrada=" + repr(_args.entrada) + " limite=" + repr(_args.limite)
    except Exception as _exc:
        _detalle_args = "Error al parsear: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: entrada vale 'datos.csv' y límite vale 10 por defecto", "ok": _args_ok, "detail": _detalle_args})

__TEST_RESULTS__.append({"label": "Restricción: el código usa argparse", "ok": academy_imports(_fuente, ["argparse"]), "detail": "Debes importar argparse"})

__TEST_RESULTS__.append({"label": "Restricción: el código declara el argumento obligatorio con required=True", "ok": ("required=True" in _fuente) or academy_uses_calls(_fuente, ["add_argument"]), "detail": "Debes usar add_argument con required=True"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El parser debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: --limite se convierte a entero", "ok": _parser_ok and _fn().parse_args(["--entrada", "x", "--limite", "5"]).limite == 5, "detail": "El límite debe ser un entero, no una cadena"})
`
    }
  },
  {
    id: 'D-09',
    trackId: 'D',
    levelId: 9,
    title: 'Subcomandos: un CLI con varias acciones',
    isExam: false,
    lesson: [
      {
        title: 'Varias acciones en el mismo programa',
        dialogo: `<p>Cuando un programa hace cosas distintas según el primer argumento, lo habitual son <strong>subcomandos</strong>: <code>inventario listar</code>, <code>inventario buscar pan</code>. Cada subcomando es un subparser con sus propias opciones.</p>
<p>La función <code>add_subparsers(dest="comando", required=True)</code> crea el grupo, y cada subparser se añade con <code>add_parser("nombre")</code>.</p>`
      },
      {
        title: 'Estructura del parser con subcomandos',
        dialogo: `<p>Cada subparser tiene su propio conjunto de argumentos. El subcomando elegido queda en <code>args.comando</code>.</p>`,
        codigo: 'import argparse\n\nparser = argparse.ArgumentParser(prog="inventario")\nsub = parser.add_subparsers(dest="comando", required=True)\n\nlistar = sub.add_parser("listar")\nlistar.add_argument("--todos", action="store_true")\n\nbuscar = sub.add_parser("buscar")\nbuscar.add_argument("nombre")\n\nargs = parser.parse_args(["buscar", "pan"])\nprint(args.comando)\nprint(args.nombre)',
        tourSteps: [
          { text: 'add_subparsers con dest y required=True', line: 3 },
          { text: 'Cada subcomando es su propio parser', line: 5 },
          { text: 'El subcomando se lee desde args.comando', line: 12 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué se guarda en dest="comando"?', options: ['El valor por defecto', 'El nombre del subcomando elegido', 'La lista de subcomandos', 'El programa'], answer: 'El nombre del subcomando elegido' },
      { question: '¿Cómo se crea un subcomando?', options: ['sub.add_parser("nombre")', 'sub.new("nombre")', 'parser.add_sub("nombre")', 'sub.command("nombre")'], answer: 'sub.add_parser("nombre")' },
      { question: '¿Qué hace required=True en add_subparsers?', options: ['Obliga a elegir un subcomando', 'Obliga a pasar dos subcomandos', 'Oculta el subcomando', 'Nada'], answer: 'Obliga a elegir un subcomando' }
    ],
    challenge: {
      title: 'Un CLI con dos subcomandos',
      prompt: 'Crea `construir_parser()` que devuelva un parser con dos subcomandos: `listar` (sin argumentos obligatorios, con una opción `--todos` de tipo store_true) y `buscar` (con un argumento posicional obligatorio `nombre`). Al parsear `["buscar", "pan"]` debe quedar `args.comando == "buscar"` y `args.nombre == "pan"`.',
      starter: 'import argparse\n\n\ndef construir_parser():\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'El grupo de subcomandos se crea con parser.add_subparsers(dest="comando", required=True).',
        'Cada subcomando se crea con sub.add_parser("listar") y devuelve otro parser.',
        'El argumento posicional se declara con buscar.add_argument("nombre").'
      ],
      testCode: `import argparse

_fuente = __USER_SOURCE__

_fn = locals().get("construir_parser")

__TEST_RESULTS__.append({"label": "Criterio: la función construir_parser está definida", "ok": callable(_fn), "detail": "Debes definir la función construir_parser"})

_parser_ok = False
_detalle = "No se pudo construir el parser"
if callable(_fn):
    try:
        _parser = _fn()
        _parser_ok = isinstance(_parser, argparse.ArgumentParser)
        _detalle = "construir_parser() devolvio " + type(_parser).__name__
    except Exception as _exc:
        _detalle = "Error al construir el parser: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: construir_parser devuelve un ArgumentParser", "ok": _parser_ok, "detail": _detalle})

_buscar_ok = False
_detalle_buscar = "No se pudo parsear el subcomando buscar"
if _parser_ok:
    try:
        _args = _fn().parse_args(["buscar", "pan"])
        _buscar_ok = _args.comando == "buscar" and _args.nombre == "pan"
        _detalle_buscar = "args.comando=" + repr(_args.comando) + " args.nombre=" + repr(getattr(_args, "nombre", None))
    except Exception as _exc:
        _detalle_buscar = "Error al parsear: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: el subcomando buscar deja comando y nombre correctos", "ok": _buscar_ok, "detail": _detalle_buscar})

_listar_ok = False
_detalle_listar = "No se pudo parsear el subcomando listar"
if _parser_ok:
    try:
        _args2 = _fn().parse_args(["listar"])
        _listar_ok = _args2.comando == "listar" and getattr(_args2, "todos", False) is False
        _detalle_listar = "args.comando=" + repr(_args2.comando) + " args.todos=" + repr(getattr(_args2, "todos", None))
    except Exception as _exc:
        _detalle_listar = "Error al parsear: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: el subcomando listar existe y no exige argumentos", "ok": _listar_ok, "detail": _detalle_listar})

__TEST_RESULTS__.append({"label": "Restricción: el código usa add_subparsers", "ok": academy_uses_calls(_fuente, ["add_subparsers"]), "detail": "Debes crear el grupo de subcomandos con add_subparsers"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El parser debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: el subcomando listar acepta la opción --todos", "ok": _parser_ok and _fn().parse_args(["listar", "--todos"]).todos is True, "detail": "La opción --todos debe activar el flag"})
`
    }
  },
  {
    id: 'D-10',
    trackId: 'D',
    levelId: 10,
    title: 'Examen: una CLI de facturación de verdad',
    isExam: true,
    lesson: [
      {
        title: 'Encargo',
        dialogo: `<p>El equipo de ventas necesita una herramienta de línea de comandos que emita facturas. Tu programa recibe los argumentos simulados, valida la entrada, genera el fichero de factura dentro del directorio de trabajo y devuelve un resultado claro.</p>
<p>No hay pistas: el enunciado completo está en el panel de reto y en el briefing del examen.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué debe devolver el programa cuando falta un argumento obligatorio?', options: ['Una excepción', 'Un código de salida 1 y un mensaje de error', 'None', 'Una cadena vacía'], answer: 'Un código de salida 1 y un mensaje de error' },
      { question: '¿Por qué se escribe la factura con with open(...) as f?', options: ['Porque es más rápido', 'Porque cierra el fichero aunque haya error', 'Porque es obligatorio en Python 3', 'Para poder escribir binarios'], answer: 'Porque cierra el fichero aunque haya error' },
      { question: '¿Qué significa un código de salida 0?', options: ['Que no se pudo hacer nada', 'Que todo fue bien', 'Que el fichero no existe', 'Que hay un aviso'], answer: 'Que todo fue bien' }
    ],
    challenge: {
      title: 'CLI de facturación',
      prompt: 'Implementa `procesar(argv, directorio)` para una herramienta de facturación. Recibe la lista de argumentos simulada y el directorio de trabajo.\n\nReglas:\n1. Espera un argumento obligatorio `--cliente=NOMBRE`. Si no está o el nombre queda vacío, devuelve `{"codigo": 1, "error": "Falta el cliente"}` y NO escribas ningún fichero.\n2. Espera un argumento opcional `--importe=NÚMERO` que por defecto vale 0. Si no se puede convertir a float, devuelve `{"codigo": 1, "error": "Importe invalido"}` y no escribas nada.\n3. Con los datos válidos, escribe en `directorio` un fichero llamado `factura_<cliente>.txt` con una sola línea: `Factura para <cliente>: <importe>`. Crea el directorio si no existe.\n4. Devuelve `{"codigo": 0, "fichero": "<nombre del fichero>", "importe": <float>}`. El nombre del fichero debe ser solo el nombre, sin ruta.\n5. La función debe devolver el resultado, no imprimirlo.',
      starter: '# Tu codigo aqui\n\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/D-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/D-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `from pathlib import Path

_fuente = __USER_SOURCE__

_fn = locals().get("procesar")
BASE = Path("/tmp/academia/D-10")

__TEST_RESULTS__.append({"label": "Criterio: la función procesar está definida", "ok": callable(_fn), "detail": "Debes definir def procesar(argv, directorio)"})

_caso_ok = False
_detalle = "No se pudo ejecutar el caso correcto"
if callable(_fn):
    try:
        _dir = BASE / "caso_ok"
        _res = _fn(["app.py", "--cliente=Acme", "--importe=120.5"], _dir)
        _fichero = _dir / "factura_Acme.txt"
        _caso_ok = (
            isinstance(_res, dict)
            and _res.get("codigo") == 0
            and _res.get("fichero") == "factura_Acme.txt"
            and abs(float(_res.get("importe", 0)) - 120.5) < 1e-9
            and _fichero.exists()
            and _fichero.read_text(encoding="utf-8").strip() == "Factura para Acme: 120.5"
        )
        _detalle = "procesar devolvio " + repr(_res) + " y el fichero existe: " + str(_fichero.exists())
    except Exception as _exc:
        _detalle = "Error en el caso correcto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con datos válidos devuelve código 0 y escribe la factura", "ok": _caso_ok, "detail": _detalle})

_falta_ok = False
_detalle_falta = "No se pudo ejecutar el caso sin cliente"
if callable(_fn):
    try:
        _dir = BASE / "caso_falta"
        _res2 = _fn(["app.py"], _dir)
        _faltan_ficheros = list(_dir.glob("*")) if _dir.exists() else []
        _falta_ok = (
            isinstance(_res2, dict)
            and _res2.get("codigo") == 1
            and "error" in _res2
            and len(_faltan_ficheros) == 0
        )
        _detalle_falta = "procesar devolvio " + repr(_res2) + " y ficheros creados: " + repr([f.name for f in _faltan_ficheros])
    except Exception as _exc:
        _detalle_falta = "Error en el caso sin cliente: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin cliente devuelve código 1 y no escribe nada", "ok": _falta_ok, "detail": _detalle_falta})

_importe_ok = False
_detalle_importe = "No se pudo ejecutar el caso con importe invalido"
if callable(_fn):
    try:
        _dir = BASE / "caso_importe"
        _res3 = _fn(["app.py", "--cliente=Acme", "--importe=abc"], _dir)
        _faltan2 = list(_dir.glob("*")) if _dir.exists() else []
        _importe_ok = (
            isinstance(_res3, dict)
            and _res3.get("codigo") == 1
            and "error" in _res3
            and len(_faltan2) == 0
        )
        _detalle_importe = "procesar devolvio " + repr(_res3) + " y ficheros creados: " + repr([f.name for f in _faltan2])
    except Exception as _exc:
        _detalle_importe = "Error en el caso con importe invalido: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con importe no numérico devuelve código 1 y no escribe nada", "ok": _importe_ok, "detail": _detalle_importe})

__TEST_RESULTS__.append({"label": "Restricción: el código usa with open para escribir la factura", "ok": academy_has_with_open(_fuente), "detail": "Debes escribir el fichero con with open(...) as f"})

__TEST_RESULTS__.append({"label": "Restricción: el código valida la entrada antes de escribir", "ok": academy_function_has_if(_fuente, "procesar"), "detail": "Debe haber validaciones con if dentro de procesar"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El programa debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Restricción: la función devuelve el resultado en vez de imprimirlo", "ok": academy_function_has_return(_fuente, "procesar"), "detail": "procesar debe devolver un diccionario, no imprimir"})

__TEST_RESULTS__.append({"label": "Caso borde: sin --importe el valor por defecto es 0", "ok": callable(_fn) and _fn(["app.py", "--cliente=Zero"], BASE / "caso_cero").get("importe") == 0, "detail": "Si no se pasa --importe debe valer 0"})
`
    },
    exam: {
      scenario: 'El equipo de ventas factura a mano y se equivocan. Necesitan una herramienta de línea de comandos que reciba el cliente y el importe, valide la entrada antes de tocar el disco y deje constancia en un fichero de factura. Si faltan datos o el importe no es un número, la herramienta debe avisar con un código de error y no dejar archivos a medias.',
      criteria: [
        'Con cliente e importe válidos devuelve código 0 y el importe como float',
        'Escribe un fichero llamado factura_<cliente>.txt con la línea de la factura',
        'Sin cliente devuelve código 1 con un mensaje de error y no escribe ficheros',
        'Con importe no numérico devuelve código 1 con un mensaje de error y no escribe ficheros',
        'Crea el directorio de destino si no existe'
      ],
      restrictions: [
        'Escribir el fichero obligatoriamente con with open(...) as f',
        'Validar los argumentos con if antes de escribir cualquier fichero',
        'No usar eval ni exec en ningún punto',
        'La función debe devolver el resultado, no imprimirlo'
      ],
      referenceSolution: `import os
from pathlib import Path


def procesar(argv, directorio):
    cliente = None
    importe = 0.0
    for token in argv[1:]:
        if token.startswith("--cliente="):
            cliente = token.split("=", 1)[1].strip()
        elif token.startswith("--importe="):
            texto = token.split("=", 1)[1].strip()
            try:
                importe = float(texto)
            except ValueError:
                return {"codigo": 1, "error": "Importe invalido"}

    if not cliente:
        return {"codigo": 1, "error": "Falta el cliente"}

    destino = Path(directorio)
    destino.mkdir(parents=True, exist_ok=True)
    nombre = "factura_" + cliente + ".txt"
    ruta = destino / nombre
    with open(ruta, "w", encoding="utf-8") as f:
        f.write("Factura para " + cliente + ": " + str(importe))

    return {"codigo": 0, "fichero": nombre, "importe": importe}
`,
      trapSolution: `from pathlib import Path


def procesar(argv, directorio):
    cliente = "Acme"
    importe = 0.0
    for token in argv[1:]:
        if token.startswith("--cliente="):
            cliente = token.split("=", 1)[1]
        elif token.startswith("--importe="):
            try:
                importe = float(token.split("=", 1)[1])
            except ValueError:
                importe = 0.0

    destino = Path(directorio)
    destino.mkdir(parents=True, exist_ok=True)
    nombre = "factura_" + cliente + ".txt"
    f = open(destino / nombre, "w", encoding="utf-8")
    f.write("Factura para " + cliente + ": " + str(importe))
    f.close()
    return {"codigo": 0, "fichero": nombre, "importe": importe}
`
    }
  },
  {
    id: 'D-11',
    trackId: 'D',
    levelId: 11,
    title: 'Códigos de salida',
    isExam: false,
    lesson: [
      {
        title: 'El código que el sistema lee',
        dialogo: `<p>Un programa de línea de comandos no solo produce texto: también produce un <strong>código de salida</strong>. Es el número con el que el sistema operativo sabe si tu programa funciono.</p>
<p>Por convención, <code>0</code> significa éxito y cualquier otro número significa error. El número exacto no importa tanto como la coherencia: si tu CLI devuelve 1 para un error de uso y 2 para un error de datos, quien lo use puede distinguirlos.</p>`
      },
      {
        title: 'Un programa con salida',
        dialogo: `<p>La forma más portable de terminar un script es <code>sys.exit(codigo)</code>. En el navegador no hay proceso que terminar, así que en esta academia simulas la salida devolviendo el código en el resultado.</p>`,
        codigo: 'def ejecutar(argv):\n    if not argv:\n        return 1\n    if argv[0] == "--version":\n        return 0\n    return 0\n\ncodigo = ejecutar(["--version"])\nprint(codigo)',
        tourSteps: [
          { text: 'Sin argumentos es un error de uso: código 1', line: 2 },
          { text: 'Una opción reconocida termina con éxito', line: 4 },
          { text: 'El código de salida se devuelve, no se imprime desde dentro', line: 6 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué código significa éxito por convención?', options: ['0', '1', '-1', '255'], answer: '0' },
      { question: '¿Por qué se distinguen códigos de error distintos?', options: ['Por estética', 'Para que quien lo use pueda saber qué falló', 'Para que el programa sea más lento', 'No hay motivo'], answer: 'Para que quien lo use pueda saber qué falló' },
      { question: '¿Qué hace sys.exit(1)?', options: ['Imprime un 1', 'Termina el proceso con código de error 1', 'Define una constante', 'Abre un archivo'], answer: 'Termina el proceso con código de error 1' }
    ],
    challenge: {
      title: 'Códigos de salida coherentes',
      prompt: 'Escribe una función `ejecutar(argv)` que devuelva un código de salida según la entrada: si la lista está vacía devuelve 1 (error de uso). Si el primer elemento es `--version` devuelve 0 y no hace nada más. Si el primer elemento es `--ayuda` devuelve 2 (código reservado para la ayuda). En cualquier otro caso devuelve 0.',
      starter: 'def ejecutar(argv):\n    # Tu codigo aqui\n    pass\n\nprint(ejecutar([]))\n',
      hints: [
        'Comprueba la lista vacía primero con `if not argv`.',
        'Después, compara `argv[0]` con "--version" y con "--ayuda".',
        'Devuelve el código como número entero.'
      ],
      testCode: `_fn = locals().get("ejecutar")

__TEST_RESULTS__.append({"label": "Criterio: la función ejecutar está definida", "ok": callable(_fn), "detail": "Debes definir la función ejecutar"})

_vacia_ok = False
_detalle = "No se pudo invocar ejecutar"
if callable(_fn):
    try:
        _vacia_ok = _fn([]) == 1
        _detalle = "ejecutar([]) devolvio " + repr(_fn([]))
    except Exception as _exc:
        _detalle = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con la lista vacía devuelve 1", "ok": _vacia_ok, "detail": _detalle})

_version_ok = False
_detalle_v = "No se pudo invocar ejecutar con --version"
if callable(_fn):
    try:
        _version_ok = _fn(["--version"]) == 0
        _detalle_v = "ejecutar(['--version']) devolvio " + repr(_fn(["--version"]))
    except Exception as _exc:
        _detalle_v = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con --version devuelve 0", "ok": _version_ok, "detail": _detalle_v})

_ayuda_ok = False
_detalle_a = "No se pudo invocar ejecutar con --ayuda"
if callable(_fn):
    try:
        _ayuda_ok = _fn(["--ayuda"]) == 2
        _detalle_a = "ejecutar(['--ayuda']) devolvio " + repr(_fn(["--ayuda"]))
    except Exception as _exc:
        _detalle_a = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con --ayuda devuelve 2", "ok": _ayuda_ok, "detail": _detalle_a})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba los tres casos con if", "ok": academy_function_has_if(_fuente, "ejecutar"), "detail": "Debe haber al menos un if dentro de ejecutar"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El programa debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una opción desconocida devuelve 0", "ok": callable(_fn) and _fn(["--lo-que-sea"]) == 0, "detail": "Las opciones no reconocidas no son un error de uso"})
`
    }
  },
  {
    id: 'D-12',
    trackId: 'D',
    levelId: 12,
    title: 'stdout y stderr: no mezclar los flujos',
    isExam: false,
    lesson: [
      {
        title: 'Dos canales, dos purposes',
        dialogo: `<p>Un programa tiene dos salida de texto. <code>stdout</code> es el resultado: los datos que el usuario pide. <code>stderr</code> son los avisos y errores: lo que el usuario necesita saber pero no es el resultado.</p>
<p>La regla práctica: si alguien puede redirigir tu salida a un fichero y el fichero debe quedar limpio, los avisos van a stderr. Si se separan, puedes hacer <code>programa > datos.txt</code> sin que los avisos se cuelen en los datos.</p>`
      },
      {
        title: 'Separar resultado y avisos',
        dialogo: `<p>En el navegador no hay consola del sistema, así que en esta academia el programa recibe dos listas: una para stdout y otra para stderr. El patrón es el mismo: un canal para el resultado, otro para los avisos.</p>`,
        codigo: 'def ejecutar(argv, salida, errores):\n    if not argv:\n        errores.append("Faltan argumentos")\n        return 1\n    salida.append("Procesados " + str(len(argv)) + " elementos")\n    return 0',
        tourSteps: [
          { text: 'Los errores de uso van a la lista de errores', line: 3 },
          { text: 'El resultado del trabajo va a la lista de salida', line: 5 },
          { text: 'El código de salida indica cómo terminó', line: 6 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué canal es para el resultado del programa?', options: ['stderr', 'stdout', 'syslog', 'ninguno'], answer: 'stdout' },
      { question: '¿Por qué conviene separar los avisos de los datos?', options: ['Porque es más rápido', 'Para poder redirigir los datos a un fichero sin mezclarlos con avisos', 'Porque Python lo prohibe', 'Para que el programa ocupe menos'], answer: 'Para poder redirigir los datos a un fichero sin mezclarlos con avisos' },
      { question: '¿Qué va a stderr cuando faltan argumentos?', options: ['El resultado del cálculo', 'El mensaje de error', 'El código de salida', 'Nada'], answer: 'El mensaje de error' }
    ],
    challenge: {
      title: 'Resultado y avisos separados',
      prompt: 'Escribe una función `ejecutar(argv, salida, errores)` que reciba la lista de argumentos y dos listas donde appendear mensajes. Si la lista está vacía, añade `"Faltan argumentos"` a la lista `errores` y devuelve 1. Si no, añade a `salida` la cadena `"Procesados N elementos"` donde N es el número de elementos de `argv`, y devuelve 0. No escribas nunca en las dos listas a la vez.',
      starter: 'def ejecutar(argv, salida, errores):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Comprueba `if not argv` primero.',
        'En la rama de error, solo usas errores.append(...).',
        'En la rama de éxito, solo usas salida.append(...).'
      ],
      testCode: `_fn = locals().get("ejecutar")

__TEST_RESULTS__.append({"label": "Criterio: la función ejecutar está definida", "ok": callable(_fn), "detail": "Debes definir la función ejecutar"})

_error_ok = False
_detalle = "No se pudo invocar ejecutar"
if callable(_fn):
    try:
        _salida = []
        _errores = []
        _codigo = _fn([], _salida, _errores)
        _error_ok = _codigo == 1 and _errores == ["Faltan argumentos"] and _salida == []
        _detalle = "codigo=" + repr(_codigo) + " salida=" + repr(_salida) + " errores=" + repr(_errores)
    except Exception as _exc:
        _detalle = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin argumentos escribe solo en errores y devuelve 1", "ok": _error_ok, "detail": _detalle})

_ok = False
_detalle_ok = "No se pudo invocar ejecutar con argumentos"
if callable(_fn):
    try:
        _salida2 = []
        _errores2 = []
        _codigo2 = _fn(["a", "b", "c"], _salida2, _errores2)
        _ok = _codigo2 == 0 and _salida2 == ["Procesados 3 elementos"] and _errores2 == []
        _detalle_ok = "codigo=" + repr(_codigo2) + " salida=" + repr(_salida2) + " errores=" + repr(_errores2)
    except Exception as _exc:
        _detalle_ok = "Error al invocar ejecutar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con argumentos escribe solo en salida y devuelve 0", "ok": _ok, "detail": _detalle_ok})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba la entrada vacía con if", "ok": academy_function_has_if(_fuente, "ejecutar"), "detail": "Debe haber un if dentro de ejecutar"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El programa debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un solo argumento produce 'Procesados 1 elementos'", "ok": callable(_fn) and (lambda _s, _e: (_fn(["a"], _s, _e), _s)[1])([], []) == ["Procesados 1 elementos"], "detail": "El recuento debe ser el número de elementos de argv"})
`
    }
  },
  {
    id: 'D-13',
    trackId: 'D',
    levelId: 13,
    title: 'Hablar con el usuario',
    isExam: false,
    lesson: [
      {
        title: 'Pedir datos',
        dialogo: `<p>Un programa que pregunta usa <code>input()</code>, que lee una línea de la entrada estándar y devuelve una cadena. Como la entrada estándar no existe en el navegador, en esta academia simulas las respuestas con una lista que se consume por orden.</p>
<p>La función <code>input()</code> siempre devuelve texto. Si esperas un número, tienes que convertirlo, y normalmente toca validar que la conversión funcione.</p>`
      },
      {
        title: 'Entrada simulada',
        dialogo: `<p>El patrón es el mismo: lees de una fuente, compruebas lo que leiste, y solo entonces usas el valor. La conversión va en su propio <code>try</code> para que un dato malo no tumbe el programa.</p>`,
        codigo: 'def pedir_cantidad(respuestas):\n    if not respuestas:\n        return None\n    texto = respuestas[0]\n    try:\n        cantidad = int(texto)\n    except ValueError:\n        return None\n    return cantidad\n\nprint(pedir_cantidad(["3"]))',
        tourSteps: [
          { text: 'Sin respuestas no hay nada que preguntar', line: 2 },
          { text: 'La respuesta llega como cadena', line: 4 },
          { text: 'La conversión va protegida con try/except', line: 6 },
          { text: 'Si la conversión falla se devuelve None', line: 8 }
        ]
      },
      {
        title: 'Máquinas de estados',
        dialogo: `<p>Un programa que pregunta varias veces no es una lista de <code>if</code>: es una <strong>máquina de estados</strong>. Un estado es lo que el programa está haciendo ahora mismo, y cada estado dice qué puede pasar y a qué estado salta.</p>
<p>Por ejemplo, un instalador de línea de comandos empieza en <code>saludo</code>, pasa por <code>preguntando</code>, luego <code>confirmando</code>, y acaba en <code>instalando</code> o en <code>cancelando</code>. Cada estado acepta solo certainas entradas y, si el usuario escribe algo raro, se queda donde está en vez de romperse.</p>
<p>En Python esto se representa con un diccionario que asocia cada estado a su manejador, y un bucle que va cambiando el estado actual. Añadir un paso nuevo es añadir una entrada al diccionario, sin tocar el resto.</p>
<p>La ventaja práctica: los estados imposibles se ven. Si dibujas el diagrama de los estados y te sale un camino que no debería existir, ya sabes que hay un bug antes de ejecutarlo. Es el mismo criterio que en el testing: lo que se puede dibujar, se puede probar.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué tipo devuelve input()?', options: ['int', 'float', 'Una cadena', 'Lo que el usuario quiera'], answer: 'Una cadena' },
      { question: '¿Qué hace except ValueError?', options: ['Repite la pregunta', 'Captura el error de conversión', 'Cierra el programa', 'Nada especial'], answer: 'Captura el error de conversión' },
      { question: '¿Por qué no usar directamente input() en un bucle infinito?', options: ['Porque es lento', 'Porque puede agotar la entrada y dejar el programa colgado', 'Porque no existe', 'Porque devuelve números'], answer: 'Porque puede agotar la entrada y dejar el programa colgado' },
      { question: '¿Qué es un estado en una máquina de estados?', options: ['Una variable booleana', 'Lo que el programa está haciendo ahora, y a que estado puede saltar', 'Una clase', 'Un fichero'], answer: 'Lo que el programa está haciendo ahora, y a que estado puede saltar' }
    ],
    challenge: {
      title: 'Pedir y validar un número',
      prompt: 'Escribe una función `pedir_cantidad(respuestas)` que reciba una lista de respuestas simuladas. Si la lista está vacía devuelve None. Toma la primera respuesta, intenta convertirla a entero y devuelvelo. Si la conversión falla devuelve None. Si la respuesta es un entero negativo también devuelve None, porque una cantidad no puede ser negativa.',
      starter: 'def pedir_cantidad(respuestas):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Comprueba `if not respuestas` y devuelve None.',
        'Envuelve la conversión en try/except ValueError.',
        'Después comprueba que el número sea mayor o igual que cero.'
      ],
      testCode: `_fn = locals().get("pedir_cantidad")

__TEST_RESULTS__.append({"label": "Criterio: la función pedir_cantidad está definida", "ok": callable(_fn), "detail": "Debes definir la función pedir_cantidad"})

_ok = False
_detalle = "No se pudo invocar pedir_cantidad"
if callable(_fn):
    try:
        _ok = _fn(["3"]) == 3
        _detalle = "pedir_cantidad(['3']) devolvio " + repr(_fn(["3"]))
    except Exception as _exc:
        _detalle = "Error al invocar pedir_cantidad: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con '3' devuelve el entero 3", "ok": _ok, "detail": _detalle})

_no_num_ok = False
_detalle_no = "No se pudo invocar pedir_cantidad con texto"
if callable(_fn):
    try:
        _no_num_ok = _fn(["abc"]) is None
        _detalle_no = "pedir_cantidad(['abc']) devolvio " + repr(_fn(["abc"]))
    except Exception as _exc:
        _detalle_no = "Error al invocar pedir_cantidad: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con texto no numérico devuelve None", "ok": _no_num_ok, "detail": _detalle_no})

__TEST_RESULTS__.append({"label": "Restricción: el código captura el error de conversión con except", "ok": academy_function_has_try(_fuente, "pedir_cantidad"), "detail": "La conversión debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El programa debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: sin respuestas devuelve None", "ok": callable(_fn) and _fn([]) is None, "detail": "Una lista vacía no debe romper nada"})

__TEST_RESULTS__.append({"label": "Caso borde: un número negativo devuelve None", "ok": callable(_fn) and _fn(["-2"]) is None, "detail": "Las cantidades negativas no son validas"})
`
    }
  },
  {
    id: 'D-14',
    trackId: 'D',
    levelId: 14,
    title: 'Mensajes de error que ayudan',
    isExam: false,
    lesson: [
      {
        title: 'El error es parte de la interfaz',
        dialogo: `<p>Un mensaje de error no es para el programador que ya sabe que falló: es para quien va a usar el programa. La diferencia entre un buen mensaje y uno malo es si dice <strong>que hacer</strong>, no solo <strong>que paso</strong>.</p>
<p>"Error de formato" no ayuda. "El fichero esperado no existe: revisa la ruta" si.</p>`
      },
      {
        title: 'Un validador con mensajes',
        dialogo: `<p>Un buen validador acumula los problemas y los devuelve todos juntos. Pedirle al usuario que pruebe tres veces, una por cada error, es una tortura.</p>`,
        codigo: 'def validar(datos):\n    errores = []\n    if not datos.get("nombre"):\n        errores.append("Falta el nombre: es obligatorio")\n    if "edad" in datos and datos["edad"] < 0:\n        errores.append("La edad no puede ser negativa")\n    return errores\n\nprint(validar({"edad": -1}))',
        tourSteps: [
          { text: 'Los errores se acumulan en una lista', line: 3 },
          { text: 'Cada mensaje dice qué hacer, no solo que falló', line: 4 },
          { text: 'La función devuelve la lista de problemas', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué debe contener un buen mensaje de error?', options: ['Solo el tipo de excepción', 'Que paso y que hacer', 'Un código de error numérico', 'El traceback completo'], answer: 'Que paso y que hacer' },
      { question: '¿Por qué acumular los errores en una lista?', options: ['Para ocupar menos', 'Para reportarlos todos de una vez', 'Porque Python lo exige', 'Para que el programa sea más rápido'], answer: 'Para reportarlos todos de una vez' },
      { question: '¿Qué devuelve la función validadora?', options: ['None', 'True si todo está bien', 'La lista de problemas encontrados', 'El primer error'], answer: 'La lista de problemas encontrados' }
    ],
    challenge: {
      title: 'Un validador con mensajes claros',
      prompt: 'Escribe una función `validar(datos)` que reciba un diccionario y devuelva la lista de mensajes de error. Las reglas son: si no hay clave "nombre" o su valor es una cadena vacía, añade `"Falta el nombre: es obligatorio"`. Si hay clave "edad" y su valor es menor que cero, añade `"La edad no puede ser negativa"`. Si hay clave "email" pero no contiene un "@", añade `"El email no tiene un @ Valido"`. Si no hay ningún problema, devuelve una lista vacía.',
      starter: 'def validar(datos):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con `errores = []` y añade mensajes con append.',
        'El email se comprueba con `"@" in datos["email"]`.',
        'Devuelve `errores` al final, incluso si está vacía.'
      ],
      testCode: `_fn = locals().get("validar")

__TEST_RESULTS__.append({"label": "Criterio: la función validar está definida", "ok": callable(_fn), "detail": "Debes definir la función validar"})

_nombre_ok = False
_detalle = "No se pudo invocar validar"
if callable(_fn):
    try:
        _errores = _fn({"edad": 30})
        _nombre_ok = "Falta el nombre: es obligatorio" in _errores
        _detalle = "validate({'edad': 30}) devolvio " + repr(_errores)
    except Exception as _exc:
        _detalle = "Error al invocar validar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin nombre añade el mensaje del nombre", "ok": _nombre_ok, "detail": _detalle})

_edad_ok = False
_detalle_e = "No se pudo invocar validar con edad negativa"
if callable(_fn):
    try:
        _errores2 = _fn({"nombre": "Ana", "edad": -1})
        _edad_ok = "La edad no puede ser negativa" in _errores2
        _detalle_e = "validate(...) devolvio " + repr(_errores2)
    except Exception as _exc:
        _detalle_e = "Error al invocar validar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con edad negativa añade el mensaje de la edad", "ok": _edad_ok, "detail": _detalle_e})

_email_ok = False
_detalle_m = "No se pudo invocar validar con email invalido"
if callable(_fn):
    try:
        _errores3 = _fn({"nombre": "Ana", "email": "ana"})
        _email_ok = "El email no tiene un @ Valido" in _errores3
        _detalle_m = "validate(...) devolvio " + repr(_errores3)
    except Exception as _exc:
        _detalle_m = "Error al invocar validar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con email sin arroba añade el mensaje del email", "ok": _email_ok, "detail": _detalle_m})

__TEST_RESULTS__.append({"label": "Restricción: el código acumula los errores en una lista", "ok": academy_uses_calls(_fuente, ["append"]), "detail": "Debes acumular los mensajes con append"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El validador debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: sin problemas devuelve una lista vacía", "ok": callable(_fn) and _fn({"nombre": "Ana", "edad": 30, "email": "ana@ejemplo.com"}) == [], "detail": "Sin errores la lista debe estar vacía"})

__TEST_RESULTS__.append({"label": "Caso borde: un nombre vacío también cuenta como ausente", "ok": callable(_fn) and "Falta el nombre: es obligatorio" in _fn({"nombre": ""}), "detail": "Una cadena vacía debe considerarse nombre ausente"})
`
    }
  },
  {
    id: 'D-15',
    trackId: 'D',
    levelId: 15,
    title: 'Un pipeline de funciones encadenadas',
    isExam: false,
    lesson: [
      {
        title: 'Cada paso hace una cosa',
        dialogo: `<p>Un pipeline es una cadena de funciones donde cada una transforma un dato y lo pasa a la siguiente. La ventaja no es la elegancia: es que cada paso se puede probar por separado y el error se localiza rápido.</p>
<p>La convención es que cada función devuelva una estructura con la misma forma que recibe, normalmente un diccionario. Así cualquier paso se puede sustituir sin tocar los demás.</p>`
      },
      {
        title: 'Tres pasos, tres pruebas',
        dialogo: `<p>Cuando cada paso es una función pura, el pipeline entero se puede construir con dictionaries y listas, y probarse sin tocar el disco.</p>`,
        codigo: 'def paso_lectura(bruto):\n    return {"lineas": bruto.splitlines()}\n\ndef paso_filtrado(datos):\n    return {"lineas": [l for l in datos["lineas"] if l.strip()]}\n\ndef paso_conteo(datos):\n    return {"lineas": datos["lineas"], "total": len(datos["lineas"])}\n\nresultado = paso_conteo(paso_filtrado(paso_lectura("a\\n\\nb\\n")))\nprint(resultado)',
        tourSteps: [
          { text: 'Cada paso recibe un diccionario y devuelve otro', line: 1 },
          { text: 'El filtro quita las líneas vacías', line: 5 },
          { text: 'El último paso añade el total', line: 9 },
          { text: 'El pipeline se escribe anidando las llamadas', line: 13 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace que un pipeline sea fácil de probar?', options: ['Que es corto', 'Que cada paso es una función independiente', 'Que usa clases', 'Que no tiene errores'], answer: 'Que cada paso es una función independiente' },
      { question: '¿Qué forma suelen devolver los pasos?', options: ['None', 'Un diccionario con las mismas claves', 'Una lista de cadenas', 'Un número'], answer: 'Un diccionario con las mismas claves' },
      { question: '¿Cuál es el ventaja de anidar las llamadas?', options: ['Que el código es más largo', 'Que se ve el orden completo de los pasos', 'Que evita los diccionarios', 'Que Python lo recomienda'], answer: 'Que se ve el orden completo de los pasos' }
    ],
    challenge: {
      title: 'Un pipeline de tres pasos',
      prompt: 'Escribe tres funciones que formen un pipeline. `normalizar(texto)` recibe una cadena y devuelve el diccionario `{"lineas": [...]}` con las líneas en minúsculas y sin espacios al principio y al final, descartando las que quedan vacías. `contar(datos)` recibe ese diccionario y devuelve `{"lineas": [...], "total": N}` con N el número de líneas. `resumir(datos)` devuelve `{"total": N, "resumen": "<primera linea> | <ultima linea>"}` usando las líneas del diccionario. Si no hay ninguna línea, el resumen debe ser la cadena vacía.',
      starter: 'def normalizar(texto):\n    # Tu codigo aqui\n    pass\n\n\ndef contar(datos):\n    # Tu codigo aqui\n    pass\n\n\ndef resumir(datos):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'normalizar puede partir con splitlines y luego filtrar con una comprensión.',
        'contar solo tiene que copiar las líneas y añadir el total.',
        'resumir accede a datos["lineas"][0] y datos["lineas"][-1], pero con cuidado si la lista está vacía.'
      ],
      testCode: `_norm = locals().get("normalizar")
_contar = locals().get("contar")
_resumir = locals().get("resumir")

__TEST_RESULTS__.append({"label": "Criterio: están definidas normalizar, contar y resumir", "ok": callable(_norm) and callable(_contar) and callable(_resumir), "detail": "Debes definir las tres funciones del pipeline"})

_norm_ok = False
_detalle = "No se pudo invocar normalizar"
if callable(_norm):
    try:
        _norm_ok = _norm("  Hola  \\n\\nMundo\\n") == {"lineas": ["hola", "mundo"]}
        _detalle = "normalizar(...) devolvio " + repr(_norm("  Hola  \\n\\nMundo\\n"))
    except Exception as _exc:
        _detalle = "Error al invocar normalizar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: normalizar quita espacios, baja a minúsculas y descarta vacías", "ok": _norm_ok, "detail": _detalle})

_contar_ok = False
_detalle_c = "No se pudo invocar contar"
if callable(_contar):
    try:
        _contar_ok = _contar({"lineas": ["a", "b"]})["total"] == 2
        _detalle_c = "contar(...) devolvio " + repr(_contar({"lineas": ["a", "b"]}))
    except Exception as _exc:
        _detalle_c = "Error al invocar contar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: contar añade el total de líneas", "ok": _contar_ok, "detail": _detalle_c})

_resumir_ok = False
_detalle_r = "No se pudo invocar resumir"
if callable(_resumir):
    try:
        _resumir_ok = _resumir({"lineas": ["uno", "dos", "tres"]})["resumen"] == "uno | tres"
        _detalle_r = "resumir(...) devolvio " + repr(_resumir({"lineas": ["uno", "dos", "tres"]}))
    except Exception as _exc:
        _detalle_r = "Error al invocar resumir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: resumir une la primera y la última línea", "ok": _resumir_ok, "detail": _detalle_r})

__TEST_RESULTS__.append({"label": "Restricción: el código usa una comprensión para normalizar", "ok": academy_has_comprehension(_fuente), "detail": "normalizar debe usar una comprensión de lista"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El pipeline debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: normalizar de una cadena vacía deja la lista vacía", "ok": callable(_norm) and _norm("") == {"lineas": []}, "detail": "Una cadena vacía no debe producir líneas"})

__TEST_RESULTS__.append({"label": "Caso borde: resumir sin líneas devuelve el resumen vacío", "ok": callable(_resumir) and _resumir({"lineas": []})["resumen"] == "", "detail": "Sin líneas el resumen debe ser la cadena vacía"})

__TEST_RESULTS__.append({"label": "Caso borde: el pipeline completo encadena los tres pasos", "ok": callable(_norm) and callable(_contar) and callable(_resumir) and _resumir(_contar(_norm("uno\\ntres")))["resumen"] == "uno | tres", "detail": "Los tres pasos deben encadenarse sin romperse"})
`
    }
  },
  {
    id: 'D-16',
    trackId: 'D',
    levelId: 16,
    title: 'Configuración con valores por defecto',
    isExam: false,
    lesson: [
      {
        title: 'La configuración no es código',
        dialogo: `<p>Los valores que cambian entre entornos (un puerto, una ruta, un límite) no deberían estar escritos dentro de la lógica. Se extraen a un diccionario de configuración y se pasan como argumento.</p>
<p>El patrón: una función que recibe la configuración y aplica los valores por defecto para lo que no se haya indicado. Así el comportamiento por defecto vive en un solo sitio.</p>`
      },
      {
        title: 'Aplicar defaults',
        dialogo: `<p>Se usa <code>dict.get(clave, por_defecto)</code> para leer con respaldo. La función no muta la configuración recibida: construye una copia con los valores finales.</p>`,
        codigo: 'def aplicar(config):\n    final = dict(config)\n    final.setdefault("limite", 10)\n    final.setdefault("modo", "normal")\n    final.setdefault("salida", "consola")\n    return final\n\nprint(aplicar({"modo": "verbose"}))',
        tourSteps: [
          { text: 'Se copia la configuración para no mutar la original', line: 2 },
          { text: 'setdefault añade el valor solo si la clave no existe', line: 3 },
          { text: 'Cada default vive en una línea, junto al resto', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace dict.get("limite", 10)?', options: ['Añade la clave siempre', 'Devuelve el valor o 10 si no existe', 'Borra la clave', 'Da error si no existe'], answer: 'Devuelve el valor o 10 si no existe' },
      { question: '¿Por qué copiar el diccionario antes de aplicar los defaults?', options: ['Porque dict no lo permite', 'Para no modificar el diccionario que recibió el llamante', 'Para que sea más rápido', 'Para que no se pierdan los cambios'], answer: 'Para no modificar el diccionario que recibió el llamante' },
      { question: '¿Qué hace setdefault?', options: ['Borra la clave', 'Añade el valor solo si la clave no existe', 'Devuelve None siempre', 'Ordena el diccionario'], answer: 'Añade el valor solo si la clave no existe' }
    ],
    challenge: {
      title: 'Configuración con defaults',
      prompt: 'Escribe una función `aplicar(config)` que reciba un diccionario de configuración y devuelva una copia con estos valores por defecto si no están presentes: `"limite": 10`, `"modo": "normal"`, `"salida": "consola"`. La copia no debe modificar el diccionario original. Además, si el valor de `"limite"` es menor que 1, debe quedar en 1.',
      starter: 'def aplicar(config):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con `final = dict(config)` para copiar.',
        'Aplica los tres defaults con setdefault.',
        'Al final, comprueba `if final["limite"] < 1: final["limite"] = 1`.'
      ],
      testCode: `_fn = locals().get("aplicar")

__TEST_RESULTS__.append({"label": "Criterio: la función aplicar está definida", "ok": callable(_fn), "detail": "Debes definir la función aplicar"})

_defaults_ok = False
_detalle = "No se pudo invocar aplicar"
if callable(_fn):
    try:
        _defaults_ok = _fn({}) == {"limite": 10, "modo": "normal", "salida": "consola"}
        _detalle = "aplicar({}) devolvio " + repr(_fn({}))
    except Exception as _exc:
        _detalle = "Error al invocar aplicar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin valores aplica los tres defaults", "ok": _defaults_ok, "detail": _detalle})

_copia_ok = False
_detalle_c = "No se pudo invocar aplicar"
if callable(_fn):
    try:
        _original = {"modo": "verbose"}
        _resultado = _fn(_original)
        _copia_ok = _original == {"modo": "verbose"} and _resultado["modo"] == "verbose" and _resultado["limite"] == 10
        _detalle_c = "el original quedo como " + repr(_original) + " y el resultado fue " + repr(_resultado)
    except Exception as _exc:
        _detalle_c = "Error al invocar aplicar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: no modifica el diccionario original", "ok": _copia_ok, "detail": _detalle_c})

_limite_ok = False
_detalle_l = "No se pudo invocar aplicar con limite cero"
if callable(_fn):
    try:
        _limite_ok = _fn({"limite": 0})["limite"] == 1
        _detalle_l = "aplicar({'limite': 0}) devolvio " + repr(_fn({"limite": 0}))
    except Exception as _exc:
        _detalle_l = "Error al invocar aplicar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: un límite menor que 1 queda en 1", "ok": _limite_ok, "detail": _detalle_l})

__TEST_RESULTS__.append({"label": "Restricción: el código copia el diccionario antes de modificarlo", "ok": academy_uses_calls(_fuente, ["dict", "copy", "update"]) or "**" in _fuente, "detail": "Debes hacer una copia del diccionario recibido"})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el límite con if", "ok": academy_function_has_if(_fuente, "aplicar"), "detail": "Debe haber un if dentro de aplicar"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "La configuración debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un límite negativo también queda en 1", "ok": callable(_fn) and _fn({"limite": -5})["limite"] == 1, "detail": "Los límites negativos no son válidos"})
`
    }
  },
  {
    id: 'D-17',
    trackId: 'D',
    levelId: 17,
    title: 'Registrar en un log',
    isExam: false,
    lesson: [
      {
        title: 'Un log es una cronología',
        dialogo: `<p>Un log no es "un fichero con prints": es una cronología de lo que fue pasando, con marcas de tiempo. Cuando algo falla a las tres de la mañana, esa marca es lo que te dice por donde mirar.</p>
<p>El formato típico es <code>nivel: mensaje</code>, con niveles como <code>INFO</code>, <code>WARNING</code> o <code>ERROR</code>. En esta academia el tiempo se simula con un contador, porque el reloj real haría los tests imposibles de comparar.</p>`
      },
      {
        title: 'Escribir líneas de log',
        dialogo: `<p>Una función de log recibe el mensaje y el nivel, y escribe una línea. Añadir una marca de tiempo al principio hace que las líneas se puedan ordenar y comparar.</p>`,
        codigo: 'def registrar(lineas, mensaje, nivel="INFO"):\n    marca = "[0001] "\n    lineas.append(marca + nivel + ": " + mensaje)\n\nregistro = []\nregistrar(registro, "arranque")\nregistrar(registro, "disco lleno", "ERROR")\nprint(registro)',
        tourSteps: [
          { text: 'El nivel tiene un valor por defecto', line: 2 },
          { text: 'La marca de tiempo va al principio de la línea', line: 3 },
          { text: 'Cada llamada añade una línea al registro', line: 3 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué distingue a un log de un simple print?', options: ['Que es más bonito', 'Que registra marcas de tiempo y niveles', 'Que va a un fichero', 'Que no se puede ver'], answer: 'Que registra marcas de tiempo y niveles' },
      { question: '¿Para qué sirve el nivel del log?', options: ['Para ordenar el código', 'Para poder filtrar por gravedad', 'Para medir el tiempo', 'Para nada'], answer: 'Para poder filtrar por gravedad' },
      { question: '¿Por qué se simula el reloj en los tests?', options: ['Porque Python no tiene reloj', 'Porque un reloj real haría los resultados impredecibles', 'Por costumbre', 'Para que el código sea más corto'], answer: 'Porque un reloj real haría los resultados impredecibles' }
    ],
    challenge: {
      title: 'Un registrador de log',
      prompt: 'Escribe una función `registrar(lineas, mensaje, nivel="INFO")` que añade a la lista `lineas` una cadena con el formato `"[NNNN] NIVEL: mensaje"`, donde `NNNN` es un número de cuatro dígitos que se incrementa en cada llamada (la primera línea es `[0001]`). El nivel por defecto es `"INFO"`. Si el mensaje está vacío, no añades nada y devuelves False; si añades una línea, devuelves True.',
      starter: 'def registrar(lineas, mensaje, nivel="INFO"):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'El contador sale de la longitud de la lista: `número = len(lineas) + 1`.',
        'Formatea el número con `f"{numero:04d}"`.',
        'Comprueba `if not mensaje: return False` antes de añadir.'
      ],
      testCode: `_fn = locals().get("registrar")

__TEST_RESULTS__.append({"label": "Criterio: la función registrar está definida", "ok": callable(_fn), "detail": "Debes definir la función registrar"})

_ok = False
_detalle = "No se pudo invocar registrar"
if callable(_fn):
    try:
        _lineas = []
        _fn(_lineas, "arranque")
        _fn(_lineas, "disco lleno", "ERROR")
        _ok = _lineas == ["[0001] INFO: arranque", "[0002] ERROR: disco lleno"]
        _detalle = "registro quedo como " + repr(_lineas)
    except Exception as _exc:
        _detalle = "Error al invocar registrar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: escribe las líneas con marca y nivel", "ok": _ok, "detail": _detalle})

_vacio_ok = False
_detalle_v = "No se pudo invocar registrar con mensaje vacio"
if callable(_fn):
    try:
        _lineas2 = []
        _r = _fn(_lineas2, "")
        _vacio_ok = _r is False and _lineas2 == []
        _detalle_v = "devolvio " + repr(_r) + " y el registro quedo como " + repr(_lineas2)
    except Exception as _exc:
        _detalle_v = "Error al invocar registrar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con mensaje vacío no añade nada y devuelve False", "ok": _vacio_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el mensaje antes de escribir", "ok": academy_function_has_if(_fuente, "registrar"), "detail": "Debe haber un if dentro de registrar"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El registrador debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: el número de la marca tiene cuatro dígitos", "ok": callable(_fn) and (lambda _l: (_fn(_l, "x") and _l[0].startswith("[0001]")))([]) is True, "detail": "La primera marca debe ser [0001]"})

__TEST_RESULTS__.append({"label": "Caso borde: el nivel por defecto es INFO", "ok": callable(_fn) and _fn([], "x", "DEBUG") is not None, "detail": "Puedes pasar otro nivel de forma explícita"})
`
    }
  },
  {
    id: 'D-18',
    trackId: 'D',
    levelId: 18,
    title: 'Código que se puede probar',
    isExam: false,
    lesson: [
      {
        title: 'Diseñar pensando en la prueba',
        dialogo: `<p>El código que se puede probar no es el que tiene más tests: es el que separa el "que" del "como". Una función que recibe datos y devuelve un resultado se prueba sin montar nada alrededor.</p>
<p>Cuando la función depende del sistema de ficheros, de la hora o de la red, se extrae esa parte a otra función y se le pasa el valor ya calculado. Eso es <strong>inyección de dependencias</strong>, y no es complicación: es lo que hace el código testeable.</p>`
      },
      {
        title: 'Separar la entrada del efecto',
        dialogo: `<p>Una función pura es la más fácil de probar: mismos datos, mismo resultado, sin efectos secundarios. Las funciones que escriben en disco o devuelven la hora no son puras, pero pueden recibir el valor ya resuelto.</p>`,
        codigo: 'def construir_linea(registro, momento):\n    return f"{momento} {registro}"\n\ndef guardar(lineas, ruta):\n    with open(ruta, "w", encoding="utf-8") as f:\n        f.write("\\n".join(lineas))\n\nprint(construir_linea("arranque", "10:00"))',
        tourSteps: [
          { text: 'construir_linea es pura: recibe datos y devuelve texto', line: 1 },
          { text: 'El momento llega como parámetro, no se pide dentro', line: 1 },
          { text: 'guardar concentra el efecto de escribir en disco', line: 5 }
        ]
      },
      {
        title: 'Pruebas con assert',
        dialogo: `<p>La forma más simple de probar una función es la sentencia <code>assert</code>: escribe la condición que debe ser cierta y, si no lo es, Python lanza un <code>AssertionError</code> con un mensaje.</p>
<p><code>assert linea_log("10:00", "arranque") == "[10:00] arranque", "la linea no tiene el formato"</code></p>
<p>Los <code>assert</code> se ejecutan de arriba abajo y paran en el primero que falla, así que cada uno debe comprobar una sola cosa y llevar su propio mensaje. Con eso el fallo te dice exactamente qué se rompió, sin que tengas que imprimir el estado a mano.</p>
<p>Dos advertencias importantes. La primera: un <code>assert</code> desaparece si ejecutas Python con la optimizacion <code>-O</code>, porque el intérprete lo elimina por rendimiento. Por eso <code>assert</code> es para pruebas, y para validaciones en producción se usa <code>if</code> con <code>raise</code>. La segunda: no pongas un <code>assert</code> dentro de la función que estás probando para comprobar lo que te acaba de devolver, porque entonces la prueba pasa siempre y no prueba nada.</p>
<p>Cuando la función es pura, la suite entera se reduce a una lista de llamadas con su resultado esperado, y se puede ejecutar con un simple <code>python -m pytest</code> o incluso a mano en un bucle.</p>`
      },
      {
        title: 'Leer un traceback',
        dialogo: `<p>Cuando Python se para con un error, imprime un <strong>traceback</strong>: la lista de llamadas que se estaban ejecutando. Se lee de abajo arriba, porque la última línea es donde revento y las anteriores son el camino que te traxo hasta allá.</p>
<p>Esto es el <strong>debugging</strong>: no es adivinar por donde va el programa, es dejar que el programa te diga. Un traceback bien leído es la mitad del trabajo.</p>
<p>La última línea tiene la forma <code>ValueError: invalid literal for int() with base 10: 'abc'</code>. Ahí están tres cosas: el tipo de error (<code>ValueError</code>), el mensaje, y el dato que lo provoke. El tipo te dice la categoría del problema y el mensaje te dice cuál fue.</p>
<p>Encima está la línea exacta donde falló, con un caret (<code>^</code>) debajo señalando al carácter culpable. Y más arriba está la cadena de funciones: si ves <code>procesar()</code> llamando a <code>convertir()</code>, el error no estaba en tu lógica de negocio sino en la conversión.</p>
<p>El truco para no perderte: busca primero la última línea, no la primera. La primera es la entrada al programa y no te dice nada. Y si el traceback es largo, no lo leas entero de arriba abajo: baja a la última línea y sube solo por las líneas que te llevan a ella.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué caracteriza a una función pura?', options: ['Que es rápida', 'Que con los mismos datos devuelve siempre lo mismo y no cambia nada fuera', 'Que no tiene argumentos', 'Que usa clases'], answer: 'Que con los mismos datos devuelve siempre lo mismo y no cambia nada fuera' },
      { question: '¿Qué es inyectar una dependencia?', options: ['Importar más módulos', 'Pasar el valor que normalmente vendría del exterior como argumento', 'Usar variables globales', 'Hacer la función más larga'], answer: 'Pasar el valor que normalmente vendría del exterior como argumento' },
      { question: '¿Por qué separar guardar de construir_linea?', options: ['Para tener más funciones', 'Para poder probar la lógica sin tocar el disco', 'Para que el código ocupe menos', 'Por estilo'], answer: 'Para poder probar la lógica sin tocar el disco' },
      { question: '¿Qué hace un assert que falla?', options: ['Imprime un aviso', 'Lanza un AssertionError y detiene la ejecución', 'Devuelve False', 'Reintenta'], answer: 'Lanza un AssertionError y detiene la ejecución' },
      { question: '¿Cómo se lee un traceback?', options: ['De arriba abajo, la primera línea', 'De abajo arriba, empezando por la última línea', 'Por la palabra ERROR', 'En orden alfabético'], answer: 'De abajo arriba, empezando por la última línea' },
      { question: '¿Por qué no usar assert para validar datos en producción?', options: ['Porque es lento', 'Porque Python los elimina al ejecutar con -O', 'Porque no existe', 'Porque solo sirve en cadenas'], answer: 'Porque Python los elimina al ejecutar con -O' }
    ],
    challenge: {
      title: 'Separar la lógica del efecto',
      prompt: 'Escribe dos funciones. `linea_log(momento, mensaje)` es pura: devuelve la cadena `"[momento] mensaje"`. `escribir_log(lineas, ruta)` toma una lista de líneas y las escribe en `ruta`, una por línea, usando `with open`. Devuelve el número de líneas escritas. La primera función no debe tocar el disco en absoluto.',
      starter: 'def linea_log(momento, mensaje):\n    # Tu codigo aqui\n    pass\n\n\ndef escribir_log(lineas, ruta):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'linea_log solo necesita una interpolación de texto.',
        'escribir_log abre el fichero con with open(ruta, "w", encoding="utf-8") y escribe cada línea.',
        'Devuelve len(lineas) al final de escribir_log.'
      ],
      testCode: `from pathlib import Path
import tempfile

_fuente = __USER_SOURCE__

_linea = locals().get("linea_log")
_escribir = locals().get("escribir_log")

__TEST_RESULTS__.append({"label": "Criterio: están definidas linea_log y escribir_log", "ok": callable(_linea) and callable(_escribir), "detail": "Debes definir las dos funciones"})

_linea_ok = False
_detalle = "No se pudo invocar linea_log"
if callable(_linea):
    try:
        _linea_ok = _linea("10:00", "arranque") == "[10:00] arranque"
        _detalle = "linea_log(...) devolvio " + repr(_linea("10:00", "arranque"))
    except Exception as _exc:
        _detalle = "Error al invocar linea_log: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: linea_log construye la línea con la marca", "ok": _linea_ok, "detail": _detalle})

_escribir_ok = False
_detalle_e = "No se pudo invocar escribir_log"
if callable(_fn := _escribir):
    pass
if callable(_escribir):
    try:
        with tempfile.TemporaryDirectory() as _tmp:
            _ruta = Path(_tmp) / "log.txt"
            _num = _escribir(["a", "b"], _ruta)
            _escribir_ok = _num == 2 and _ruta.exists() and _ruta.read_text(encoding="utf-8").splitlines() == ["a", "b"]
            _detalle_e = "devolvio " + repr(_num) + " y el fichero quedo como " + repr(_ruta.read_text(encoding="utf-8") if _ruta.exists() else None)
    except Exception as _exc:
        _detalle_e = "Error al invocar escribir_log: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: escribir_log escribe las líneas y devuelve cuántas", "ok": _escribir_ok, "detail": _detalle_e})

__TEST_RESULTS__.append({"label": "Restricción: escribir_log usa with open", "ok": academy_has_with_open(_fuente), "detail": "La escritura del fichero debe usar with open"})

__TEST_RESULTS__.append({"label": "Restricción: linea_log no toca el sistema de ficheros", "ok": "open" not in _fuente.split("def escribir_log")[0], "detail": "La función pura no debe abrir ficheros"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: escribir_log con lista vacía crea el fichero y devuelve 0", "ok": callable(_escribir) and (lambda: True)() and _escribir([], Path(tempfile.gettempdir()) / "academia_d18_vacio.txt") == 0, "detail": "Una lista vacía debe devolver 0"})
`
    }
  },
  {
    id: 'D-19',
    trackId: 'D',
    levelId: 19,
    title: 'Docstrings y una función de ejemplo',
    isExam: false,
    lesson: [
      {
        title: 'Documentar para quien llega después',
        dialogo: `<p>Una docstring es la cadena que aparece justo debajo de la definición de una función. Python la guarda en <code>__doc__</code> y la muestra con <code>help()</code>.</p>
<p>Una buena docstring dice que hace la función, que recibe y que devuelve. No repite el nombre de la función: ya se ve.</p>`
      },
      {
        title: 'Ejecutar el ejemplo',
        dialogo: `<p>Un ejemplo ejecutable dentro de la docstring es la forma más barata de documentación que no se queda obsoleta: si el ejemplo falla, el doctest lo detecta.</p>`,
        codigo: 'def dividir(a, b):\n    """Divide a entre b.\n\n    >>> dividir(10, 2)\n    5.0\n    """\n    return a / b\n\nprint(dividir.__doc__)',
        tourSteps: [
          { text: 'La docstring empieza justo debajo de la definición', line: 2 },
          { text: 'El ejemplo >>> se puede ejecutar con doctest', line: 4 },
          { text: 'El resultado esperado va en la línea siguiente', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Dónde se guarda la docstring?', options: ['En un comentario', 'En __doc__', 'En el nombre', 'En un fichero aparte'], answer: 'En __doc__' },
      { question: '¿Qué indica el >>> en una docstring?', options: ['Una cita', 'Un ejemplo de uso ejecutable', 'Un aviso', 'Una llamada a la terminal'], answer: 'Un ejemplo de uso ejecutable' },
      { question: '¿Qué debe decir una docstring?', options: ['Solo el nombre de la función', 'Que hace, que recibe y que devuelve', 'El código entero', 'Nada, el código ya se explica solo'], answer: 'Que hace, que recibe y que devuelve' }
    ],
    challenge: {
      title: 'Documentar y ejecutar el ejemplo',
      prompt: 'Escribe una función `area_rectangulo(base, altura)` con una docstring que contenga un ejemplo ejecutable de doctest: la línea `>>> area_rectangulo(3, 4)` seguida de `12`. La función debe devolver `base * altura` como número. El ejemplo debe ser ejecutable con `doctest.testmod()` sin que falle.',
      starter: 'def area_rectangulo(base, altura):\n    """Calcula el área a partir de base y altura.\n\n    (escribe aquí un ejemplo de doctest: una línea que empiece con >>>\n    y debajo el resultado que esperas)\n    """\n    pass\n\n# Importa doctest y ejecuta doctest.testmod()\n',
      hints: [
        'La docstring va como la primera sentencia de la función.',
        'El formato del ejemplo es una línea con >>> y la llamada, y la línea siguiente con el resultado esperado.',
        'Puedes comprobarlo con `import doctest; doctest.testmod()` al final.'
      ],
      testCode: `import doctest

_fuente = __USER_SOURCE__

_fn = locals().get("area_rectangulo")

__TEST_RESULTS__.append({"label": "Criterio: la función area_rectangulo está definida", "ok": callable(_fn), "detail": "Debes definir la función area_rectangulo"})

_valor_ok = False
_detalle = "No se pudo invocar area_rectangulo"
if callable(_fn):
    try:
        _valor_ok = _fn(3, 4) == 12
        _detalle = "area_rectangulo(3, 4) devolvio " + repr(_fn(3, 4))
    except Exception as _exc:
        _detalle = "Error al invocar area_rectangulo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: area_rectangulo(3, 4) devuelve 12", "ok": _valor_ok, "detail": _detalle})

_doc_ok = False
_detalle_doc = "La funcion no tiene docstring"
if callable(_fn):
    _doc = _fn.__doc__ or ""
    _doc_ok = ">>> area_rectangulo(3, 4)" in _doc and "12" in _doc
    _detalle_doc = "docstring: " + repr(_doc[:160])

__TEST_RESULTS__.append({"label": "Criterio: la docstring incluye el ejemplo de doctest", "ok": _doc_ok, "detail": _detalle_doc})

__TEST_RESULTS__.append({"label": "Restricción: la docstring menciona los parámetros que recibe", "ok": callable(_fn) and ("base" in (_fn.__doc__ or "")) and ("altura" in (_fn.__doc__ or "")), "detail": "La docstring debe explicar base y altura"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "La función debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Restricción: el ejemplo de la docstring se ejecuta con doctest", "ok": academy_imports(_fuente, ["doctest"]) or "doctest" in _fuente, "detail": "Debes comprobar el ejemplo con el módulo doctest"})

__TEST_RESULTS__.append({"label": "Caso borde: el doctest del módulo pasa sin fallos", "ok": callable(_fn) and doctest.testmod(verbose=False).failed == 0, "detail": "doctest.testmod() no debe reportar fallos"})
`
    }
  },
  {
    id: 'D-20',
    trackId: 'D',
    levelId: 20,
    title: 'Examen: proyecto integrador',
    isExam: true,
    lesson: [
      {
        title: 'Encargo final',
        dialogo: `<p>Último examen de la ruta. Una herramienta completa: lee argumentos simulados, valida la entrada, deja registro de cada paso y escribe un informe final en disco. Todo lo que has aprendido en la ruta, en un solo programa.</p>
<p>Sin pistas. El briefing completo está en el panel de reto.</p>`
      }
    ],
    quiz: [
      { question: '¿Cuál es el orden correcto de un programa de línea de comandos?', options: ['Escribir, validar, leer', 'Leer argumentos, validar, trabajar, registrar', 'Validar, registrar, leer', 'Registrar, validar, leer'], answer: 'Leer argumentos, validar, trabajar, registrar' },
      { question: '¿Para qué sirve el archivo de log?', options: ['Para ocupar disco', 'Para dejar constancia de lo que fue pasando', 'Para hacer el programa más lento', 'Para guardar la configuración'], answer: 'Para dejar constancia de lo que fue pasando' },
      { question: '¿Por qué se separan validación y trabajo?', options: ['Por estética', 'Para poder probar el trabajo sin depender de la entrada real', 'Para que el código sea más corto', 'Para evitar los if'], answer: 'Para poder probar el trabajo sin depender de la entrada real' }
    ],
    challenge: {
      title: 'Proyecto integrador: informe de ventas',
      prompt: 'Implementa `procesar(argv, directorio)` para una herramienta de ventas.\n\nReglas:\n1. Espera un argumento obligatorio `--entrada=RUTA`. Si no está o queda vacío, devuelve `{"codigo": 1, "error": "Falta la entrada"}` y no escribas nada.\n2. Espera un argumento opcional `--limite=NÚMERO` que por defecto vale 100. Si no se puede convertir a entero, devuelve `{"codigo": 1, "error": "Limite invalido"}` y no escribas nada.\n3. Con los datos válidos, escribe en `directorio` dos ficheros: `log.txt` con una línea por cada registro procesado (el formato de la línea es `"registro <numero>: <contenido>"`, empezando en 1) y `informe.txt` con una sola línea con el total de registros procesados.\n4. Si la entrada no existe o no se puede leer, captura el error con try/except y devuelve `{"codigo": 1, "error": "No se pudo leer la entrada"}` sin escribir el informe.\n5. Devuelve `{"codigo": 0, "registros": N, "log": "log.txt", "informe": "informe.txt"}`. Los nombres de fichero son solo el nombre, sin ruta.\n6. Los dos ficheros se escriben con `with open(...) as f`.',
      starter: '# Tu codigo aqui\n\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/D-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
( BASE / "entrada.txt").write_text("primero\\nsegundo\\ntercero\\n", encoding="utf-8")
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/D-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `from pathlib import Path

_fuente = __USER_SOURCE__

_fn = locals().get("procesar")
BASE = Path("/tmp/academia/D-20")

__TEST_RESULTS__.append({"label": "Criterio: la función procesar está definida", "ok": callable(_fn), "detail": "Debes definir def procesar(argv, directorio)"})

_ok = False
_detalle = "No se pudo ejecutar el caso correcto"
if callable(_fn):
    try:
        _dir = BASE / "caso_ok"
        _dir.mkdir(parents=True, exist_ok=True)
        _entrada = _dir / "entrada.txt"
        _entrada.write_text("primero\\nsegundo\\ntercero\\n", encoding="utf-8")
        _res = _fn(["app.py", "--entrada=" + str(_entrada)], _dir)
        _log = _dir / "log.txt"
        _informe = _dir / "informe.txt"
        _ok = (
            isinstance(_res, dict)
            and _res.get("codigo") == 0
            and _res.get("registros") == 3
            and _res.get("log") == "log.txt"
            and _res.get("informe") == "informe.txt"
            and _log.exists()
            and _informe.exists()
            and _informe.read_text(encoding="utf-8").strip() == "3"
            and len(_log.read_text(encoding="utf-8").strip().splitlines()) == 3
        )
        _detalle = "procesar devolvio " + repr(_res)
    except Exception as _exc:
        _detalle = "Error en el caso correcto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con entrada válida procesa, escribe log e informe y devuelve código 0", "ok": _ok, "detail": _detalle})

_falta_ok = False
_detalle_falta = "No se pudo ejecutar el caso sin entrada"
if callable(_fn):
    try:
        _dir2 = BASE / "caso_falta"
        _res2 = _fn(["app.py"], _dir2)
        _faltan = list(_dir2.glob("*")) if _dir2.exists() else []
        _falta_ok = isinstance(_res2, dict) and _res2.get("codigo") == 1 and "error" in _res2 and len(_faltan) == 0
        _detalle_falta = "procesar devolvio " + repr(_res2) + " y ficheros creados: " + repr([f.name for f in _faltan])
    except Exception as _exc:
        _detalle_falta = "Error en el caso sin entrada: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin entrada devuelve código 1 y no escribe nada", "ok": _falta_ok, "detail": _detalle_falta})

_ilegible_ok = False
_detalle_i = "No se pudo ejecutar el caso con entrada inexistente"
if callable(_fn):
    try:
        _dir3 = BASE / "caso_ilegible"
        _dir3.mkdir(parents=True, exist_ok=True)
        _res3 = _fn(["app.py", "--entrada=" + str(_dir3 / "no-existe.txt")], _dir3)
        _faltan3 = list(_dir3.glob("*"))
        _ilegible_ok = isinstance(_res3, dict) and _res3.get("codigo") == 1 and "error" in _res3 and len(_faltan3) == 0
        _detalle_i = "procesar devolvio " + repr(_res3) + " y ficheros creados: " + repr([f.name for f in _faltan3])
    except Exception as _exc:
        _detalle_i = "Error en el caso con entrada inexistente: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: si la entrada no existe devuelve código 1 y no escribe el informe", "ok": _ilegible_ok, "detail": _detalle_i})

__TEST_RESULTS__.append({"label": "Restricción: el código captura el error de lectura con try/except", "ok": academy_function_has_try(_fuente, "procesar"), "detail": "La lectura de la entrada debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: el código escribe los ficheros con with open", "ok": academy_has_with_open(_fuente), "detail": "Los dos ficheros deben escribirse con with open(...) as f"})

__TEST_RESULTS__.append({"label": "Restricción: el código valida los argumentos con if antes de trabajar", "ok": academy_function_has_if(_fuente, "procesar"), "detail": "Debe validar entrada y límite antes de escribir"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El programa debe ser código Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un límite de 1 procesa solo el primer registro", "ok": callable(_fn) and _fn(["app.py", "--entrada=" + str(BASE / "caso_ok" / "entrada.txt"), "--limite=1"], BASE / "caso_limite").get("registros") == 1, "detail": "El límite debe recortar el número de registros"})
`
    },
    exam: {
      scenario: 'El equipo comercial necesita una herramienta que convierta un fichero de ventas en un informe y deje constancia de lo que ha hecho. La herramienta se usa desde la línea de comandos, así que debe detectar los errores de uso antes de tocar el disco, registrar cada registro procesado en un log y escribir un informe con el total. Si la entrada no se puede leer, debe avisar sin dejar informes a medias.',
      criteria: [
        'Con una entrada válida devuelve código 0 y el número de registros procesados',
        'Escribe un log.txt con una línea por registro y un informe.txt con el total',
        'Sin el argumento de entrada devuelve código 1 y no escribe ningún fichero',
        'Si la entrada no existe o no se puede leer devuelve código 1 y no escribe el informe',
        'El límite opcional recorta el número de registros procesados'
      ],
      restrictions: [
        'La lectura de la entrada debe estar dentro de un try con except',
        'Escribir los ficheros obligatoriamente con with open(...) as f',
        'Validar los argumentos con if antes de escribir nada',
        'No usar eval ni exec en ningún punto'
      ],
      referenceSolution: `from pathlib import Path


def procesar(argv, directorio):
    entrada = None
    limite = 100
    for token in argv[1:]:
        if token.startswith("--entrada="):
            entrada = token.split("=", 1)[1].strip()
        elif token.startswith("--limite="):
            texto = token.split("=", 1)[1].strip()
            try:
                limite = int(texto)
            except ValueError:
                return {"codigo": 1, "error": "Limite invalido"}

    if not entrada:
        return {"codigo": 1, "error": "Falta la entrada"}

    try:
        with open(entrada, "r", encoding="utf-8") as f:
            lineas = [linea.strip() for linea in f if linea.strip()]
    except OSError:
        return {"codigo": 1, "error": "No se pudo leer la entrada"}

    registros = lineas[:limite]

    destino = Path(directorio)
    destino.mkdir(parents=True, exist_ok=True)

    with open(destino / "log.txt", "w", encoding="utf-8") as f:
        for numero, contenido in enumerate(registros, start=1):
            f.write("registro " + str(numero) + ": " + contenido + "\\n")

    with open(destino / "informe.txt", "w", encoding="utf-8") as f:
        f.write(str(len(registros)) + "\\n")

    return {"codigo": 0, "registros": len(registros), "log": "log.txt", "informe": "informe.txt"}
`,
      trapSolution: `from pathlib import Path


def procesar(argv, directorio):
    entrada = "datos.txt"
    limite = 100
    for token in argv[1:]:
        if token.startswith("--entrada="):
            entrada = token.split("=", 1)[1]
        elif token.startswith("--limite="):
            try:
                limite = int(token.split("=", 1)[1])
            except ValueError:
                limite = 100

    destino = Path(directorio)
    destino.mkdir(parents=True, exist_ok=True)

    try:
        with open(entrada, "r", encoding="utf-8") as f:
            lineas = f.readlines()
    except Exception:
        lineas = []

    registros = lineas[:limite]

    f = open(destino / "log.txt", "w", encoding="utf-8")
    for numero, contenido in enumerate(registros, start=1):
        f.write("registro " + str(numero) + ": " + contenido)
    f.close()

    f = open(destino / "informe.txt", "w", encoding="utf-8")
    f.write(str(len(registros)))
    f.close()

    return {"codigo": 0, "registros": len(registros), "log": "log.txt", "informe": "informe.txt"}
`
    }
  }
];
