export const TRACK_B_LEVELS = [
  {
    id: 'B-01',
    trackId: 'B',
    levelId: 1,
    title: 'Leer un JSON y sacarle un campo',
    isExam: false,
    lesson: [
      {
        title: 'JSON es texto con estructura',
        dialogo: `<p>JSON es un formato de texto para representar datos con estructura: listas, objetos, cadenas, números. Python lo trae de serie en el módulo <code>json</code>.</p>
<p>Cuando lees un JSON obtienes estructuras de Python: un objeto JSON se convierte en un <strong>diccionario</strong> y una lista JSON en una <strong>lista</strong>. Por eso los dos son casi el mismo objeto en la memoria.</p>`
      },
      {
        title: 'Del fichero al diccionario',
        dialogo: `<p><code>json.load</code> lee de un fichero ya abierto y <code>json.loads</code> de una cadena. La diferencia es solo de dónde sale el texto.</p>`,
        codigo: 'import json\n\ndatos = {"producto": "pan", "precio": 2.5, "etiquetas": ["horneado", "dia"]}\ntexto = json.dumps(datos)\nrecuperado = json.loads(texto)\nprint(recuperado["producto"])\nprint(recuperado["precio"] * 2)\nprint(recuperado["etiquetas"][0])',
        tourSteps: [
          { text: 'json.dumps convierte la estructura de Python a texto JSON', line: 6 },
          { text: 'json.loads convierte el texto JSON a estructura de Python', line: 7 },
          { text: 'El objeto JSON se comporta como un diccionario', line: 8 },
          { text: 'Las listas JSON se comportan como listas de Python', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué función convierte texto JSON a estructura de Python?', options: ['json.dumps', 'json.loads', 'json.load', 'json.dump'], answer: 'json.loads' },
      { question: '¿Qué tipo tiene un objeto JSON en Python?', options: ['Una lista', 'Un diccionario', 'Una cadena', 'Una tupla'], answer: 'Un diccionario' },
      { question: '¿Cuál es la diferencia entre json.load y json.loads?', options: ['Ninguna', 'load lee de un fichero y loads de una cadena', 'load es más rápido', 'loads solo funciona con listas'], answer: 'load lee de un fichero y loads de una cadena' }
    ],
    challenge: {
      title: 'Extraer un campo de un JSON',
      prompt: 'Escribe una función `precio_producto(texto_json)` que reciba una cadena con un JSON y devuelva el valor de la clave `"precio"`. Si el JSON no es válido, devuelve `None`. Si el JSON es válido pero no tiene la clave `"precio"`, devuelve también `None`. Si el precio no es un número, devuelve `None`.',
      starter: 'import json\n\n\ndef precio_producto(texto_json):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Envuelve la llamada a json.loads en un try/except ValueError.',
        'Después comprueba que el resultado sea un diccionario con la clave "precio".',
        'Comprueba también que el valor sea un número: `isinstance(valor, (int, float))` y que no sea booleano.'
      ],
      testCode: `import json

_fuente = __USER_SOURCE__

_fn = locals().get("precio_producto")

__TEST_RESULTS__.append({"label": "Criterio: la función precio_producto está definida", "ok": callable(_fn), "detail": "Debes definir la función precio_producto"})

_ok = False
_detalle = "No se pudo invocar precio_producto"
if callable(_fn):
    try:
        _ok = _fn('{"producto": "pan", "precio": 2.5}') == 2.5
        _detalle = "precio_producto(...) devolvio " + repr(_fn('{"producto": "pan", "precio": 2.5}'))
    except Exception as _exc:
        _detalle = "Error al invocar precio_producto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: devuelve el valor de la clave precio", "ok": _ok, "detail": _detalle})

_invalido_ok = False
_detalle_i = "No se pudo invocar precio_producto con texto invalido"
if callable(_fn):
    try:
        _invalido_ok = _fn("{esto no es json") is None
        _detalle_i = "precio_producto('...') devolvio " + repr(_fn("{esto no es json"))
    except Exception as _exc:
        _detalle_i = "Error al invocar precio_producto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con JSON inválido devuelve None", "ok": _invalido_ok, "detail": _detalle_i})

_sin_clave_ok = False
_detalle_s = "No se pudo invocar precio_producto sin la clave"
if callable(_fn):
    try:
        _sin_clave_ok = _fn('{"producto": "pan"}') is None
        _detalle_s = "precio_producto(...) devolvio " + repr(_fn('{"producto": "pan"}'))
    except Exception as _exc:
        _detalle_s = "Error al invocar precio_producto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin la clave precio devuelve None", "ok": _sin_clave_ok, "detail": _detalle_s})

__TEST_RESULTS__.append({"label": "Restricción: el código usa el módulo json", "ok": academy_imports(_fuente, ["json"]), "detail": "Debes importar json"})

__TEST_RESULTS__.append({"label": "Restricción: el código captura el error de conversión con except", "ok": academy_function_has_try(_fuente, "precio_producto"), "detail": "El json.loads debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un precio que es texto devuelve None", "ok": callable(_fn) and _fn('{"precio": "2.5"}') is None, "detail": "El precio debe ser un número, no una cadena"})

__TEST_RESULTS__.append({"label": "Caso borde: un JSON que es una lista devuelve None", "ok": callable(_fn) and _fn('[1, 2, 3]') is None, "detail": "Una lista no tiene clave precio"})
`
    }
  },
  {
    id: 'B-02',
    trackId: 'B',
    levelId: 2,
    title: 'Escribir un JSON con formato',
    isExam: false,
    lesson: [
      {
        title: 'Guardar legible, no solo guardar',
        dialogo: `<p>Un JSON escrito en una sola línea es válido, pero ni una persona lo puede leer. <code>json.dump</code> y <code>json.dumps</code> aceptan <code>indent</code> para partir el texto en líneas y <code>ensure_ascii=False</code> para que los acentos se queden como acentos y no como <code>\\u00e1</code>.</p>
<p>Un fichero de configuración que nadie puede leer es un fichero que nadie va a corregir.</p>`
      },
      {
        title: 'Escribir con indentación',
        dialogo: `<p>El patrón de escritura es siempre el mismo: abrir el fichero, volcar el contenido, cerrar. Con <code>with</code> el cierre está garantizado, incluso si algo falla.</p>`,
        codigo: 'import json\n\ndatos = {"ciudad": "Córdoba", "poblacion": 325000}\n\ntexto = json.dumps(datos, indent=2, ensure_ascii=False)\nprint(texto)\n\nwith open("ciudad.json", "w", encoding="utf-8") as f:\n    json.dump(datos, f, indent=2, ensure_ascii=False)',
        tourSteps: [
          { text: 'indent=2 parte el JSON en líneas de dos espacios', line: 6 },
          { text: 'ensure_ascii=False deja los acentos tal cual', line: 6 },
          { text: 'with open abre, escribe y cierra solo', line: 9 },
          { text: 'json.dump vuelca la estructura al fichero', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace el parámetro indent?', options: ['Indenta el código Python', 'Parte el JSON en varias líneas', 'Recorta el texto', 'Nada especial'], answer: 'Parte el JSON en varias líneas' },
      { question: '¿Qué hace ensure_ascii=False?', options: ['Oculta los acentos', 'Deja los acentos y demás caracteres tal cual', 'Convierte a binario', 'Añade espacios'], answer: 'Deja los acentos y demás caracteres tal cual' },
      { question: '¿Por qué se usa with open al escribir?', options: ['Porque es más rápido', 'Porque cierra el fichero aunque haya un error', 'Por costumbre', 'Porque json lo exige'], answer: 'Porque cierra el fichero aunque haya un error' }
    ],
    challenge: {
      title: 'Escribir un JSON legible',
      prompt: 'Escribe una función `guardar_json(ruta, datos)` que escriba la estructura `datos` en el fichero `ruta` como JSON con dos espacios de indentación y con los acentos sin escapar. Devuelve el número de caracteres escritos en el fichero. Usa `with open(...) as f` y `json.dump` con `indent=2` y `ensure_ascii=False`.',
      starter: 'import json\n\n\ndef guardar_json(ruta, datos):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Abre con `with open(ruta, "w", encoding="utf-8") as f:`.',
        'Llama a `json.dump(datos, f, indent=2, ensure_ascii=False)`.',
        'Para contar los caracteres, lee el fichero después con `open(ruta, encoding="utf-8").read()`.'
      ],
      testCode: `from pathlib import Path
import tempfile
import json

_fuente = __USER_SOURCE__

_fn = locals().get("guardar_json")

__TEST_RESULTS__.append({"label": "Criterio: la función guardar_json está definida", "ok": callable(_fn), "detail": "Debes definir la función guardar_json"})

_ok = False
_detalle = "No se pudo invocar guardar_json"
if callable(_fn):
    try:
        with tempfile.TemporaryDirectory() as _tmp:
            _ruta = Path(_tmp) / "datos.json"
            _n = _fn(_ruta, {"ciudad": "Córdoba", "poblacion": 325000})
            _texto = _ruta.read_text(encoding="utf-8")
            _ok = (
                _n == len(_texto)
                and "\\n" in _texto
                and "Córdoba" in _texto
                and json.loads(_texto) == {"ciudad": "Córdoba", "poblacion": 325000}
            )
            _detalle = "devolvio " + repr(_n) + " y el fichero quedo como " + repr(_texto)
    except Exception as _exc:
        _detalle = "Error al invocar guardar_json: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: escribe un JSON con indentación y acentos legibles", "ok": _ok, "detail": _detalle})

__TEST_RESULTS__.append({"label": "Restricción: el código usa with open", "ok": academy_has_with_open(_fuente), "detail": "La escritura debe usar with open(...) as f"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa json.dump con indent y ensure_ascii", "ok": academy_uses_calls(_fuente, ["dump"]) and ("indent" in _fuente) and ("ensure_ascii" in _fuente), "detail": "Debes pasar indent=2 y ensure_ascii=False"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía se escribe como []", "ok": callable(_fn) and (lambda: True)() and _fn(Path(tempfile.gettempdir()) / "academia_b02_vacia.json", []) >= 2, "detail": "Una lista vacía debe escribirse sin romper nada"})

__TEST_RESULTS__.append({"label": "Caso borde: el número de caracteres coincide con el fichero escrito", "ok": callable(_fn) and (lambda _p: _fn(_p, {"a": 1}) == len(_p.read_text(encoding="utf-8")))(Path(tempfile.gettempdir()) / "academia_b02_conteo.json"), "detail": "El valor devuelto debe ser el número de caracteres del fichero"})
`
    }
  },
  {
    id: 'B-03',
    trackId: 'B',
    levelId: 3,
    title: 'Leer un CSV con el módulo csv',
    isExam: false,
    lesson: [
      {
        title: 'El CSV es texto con separadores',
        dialogo: `<p>Un CSV es un fichero de texto donde cada línea es un registro y los campos se separan por un carácter, normalmente una coma. Python trae el módulo <code>csv</code> para no partirlo a mano.</p>
<p><code>DictReader</code> es la forma cómoda: convierte cada línea en un <strong>diccionario</strong> usando la primera línea como claves. Así accedes a los campos por nombre y no por posición.</p>`
      },
      {
        title: 'DictReader en acción',
        dialogo: `<p>La primera línea del fichero se usa como cabecera. Cada fila siguiente es un diccionario con esas claves.</p>`,
        codigo: 'import csv\nimport io\n\ntexto = "producto,precio\\npan,2.5\\nleche,1.1\\n"\nlector = csv.DictReader(io.StringIO(texto))\nfor fila in lector:\n    print(fila["producto"], fila["precio"])',
        tourSteps: [
          { text: 'DictReader toma la primera línea como nombres de campo', line: 6 },
          { text: 'Cada fila es un diccionario con esas claves', line: 7 },
          { text: 'Los valores llegan como cadenas, hay que convertirlos', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve cada fila de un DictReader?', options: ['Una lista', 'Un diccionario', 'Una tupla', 'Una cadena'], answer: 'Un diccionario' },
      { question: '¿De dónde salen las claves del diccionario?', options: ['Del nombre del fichero', 'De la primera línea del CSV', 'Del separador', 'Son fijas'], answer: 'De la primera línea del CSV' },
      { question: '¿De qué tipo son los valores que devuelve?', options: ['Siempre cadenas', 'Depende de la columna', 'Siempre números', 'Depende del fichero'], answer: 'Siempre cadenas' }
    ],
    challenge: {
      title: 'Leer un CSV en memoria',
      prompt: 'Escribe una función `leer_csv(texto_csv)` que reciba el contenido de un CSV como cadena y devuelva una lista de diccionarios, uno por fila de datos. La primera línea es la cabecera. Si el texto está vacío o solo contiene espacios, devuelve una lista vacía. Cada fila debe tener como claves las de la cabecera.',
      starter: 'import csv\nimport io\n\n\ndef leer_csv(texto_csv):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Usa `csv.DictReader(io.StringIO(texto_csv))`.',
        'Convierte el lector en lista con `list(...)`.',
        'Si el texto no tiene contenido útil, devuelve `[]` antes de nada.'
      ],
      testCode: `import csv
import io

_fuente = __USER_SOURCE__

_fn = locals().get("leer_csv")

__TEST_RESULTS__.append({"label": "Criterio: la función leer_csv está definida", "ok": callable(_fn), "detail": "Debes definir la función leer_csv"})

_ok = False
_detalle = "No se pudo invocar leer_csv"
if callable(_fn):
    try:
        _filas = _fn("producto,precio\\npan,2.5\\nleche,1.1\\n")
        _ok = _filas == [{"producto": "pan", "precio": "2.5"}, {"producto": "leche", "precio": "1.1"}]
        _detalle = "leer_csv(...) devolvio " + repr(_filas)
    except Exception as _exc:
        _detalle = "Error al invocar leer_csv: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: devuelve una lista de diccionarios con las claves de la cabecera", "ok": _ok, "detail": _detalle})

__TEST_RESULTS__.append({"label": "Restricción: el código usa el módulo csv", "ok": academy_imports(_fuente, ["csv"]), "detail": "Debes importar csv"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa DictReader", "ok": "DictReader" in _fuente, "detail": "Debes usar csv.DictReader"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un texto vacío devuelve una lista vacía", "ok": callable(_fn) and _fn("") == [], "detail": "Sin contenido no hay filas"})

__TEST_RESULTS__.append({"label": "Caso borde: un CSV solo con cabecera devuelve una lista vacía", "ok": callable(_fn) and _fn("producto,precio\\n") == [], "detail": "Una cabecera sin filas no da registros"})

__TEST_RESULTS__.append({"label": "Caso borde: una fila con menos campos no rompe nada", "ok": callable(_fn) and isinstance(_fn("a,b\\n1\\n"), list), "detail": "Las filas incompletas no deben lanzar una excepción"})
`
    }
  },
  {
    id: 'B-04',
    trackId: 'B',
    levelId: 4,
    title: 'Escribir un CSV con DictWriter',
    isExam: false,
    lesson: [
      {
        title: 'Escribir también tiene su módulo',
        dialogo: `<p><code>csv.DictWriter</code> es el espejo de <code>DictReader</code>: le das los nombres de las columnas y una lista de diccionarios, y escribe el CSV con la cabecera.</p>
<p>Hay que declarar <code>fieldnames</code> porque el escritor necesita saber el orden de las columnas. Si un diccionario trae una clave que no está en la lista, <code>DictWriter</code> lanza un error: es una protección, no un fallo.</p>`
      },
      {
        title: 'Escribir filas',
        dialogo: `<p>Con <code>newline=""</code> el módulo csv gestiona los saltos de línea por su cuenta, que es lo que recomienda la documentación.</p>`,
        codigo: 'import csv\nimport io\n\nsalida = io.StringIO()\nescritor = csv.DictWriter(salida, fieldnames=["producto", "precio"])\nescritor.writeheader()\nescritor.writerow({"producto": "pan", "precio": "2.5"})\nescritor.writerow({"producto": "leche", "precio": "1.1"})\nprint(salida.getvalue())',
        tourSteps: [
          { text: 'El escritor necesita saber las columnas y su orden', line: 6 },
          { text: 'writeheader escribe la línea de cabecera', line: 7 },
          { text: 'writerow escribe un registro por llamada', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué hay que pasar fieldnames?', options: ['Por estilo', 'Para que el escritor sepa las columnas y su orden', 'Para indicar el separador', 'No hace falta'], answer: 'Para que el escritor sepa las columnas y su orden' },
      { question: '¿Qué hace writeheader?', options: ['Escribe la línea de cabecera', 'Escribe una fila de datos', 'Lee el fichero', 'Cierra el fichero'], answer: 'Escribe la línea de cabecera' },
      { question: '¿Qué pasa si un diccionario tiene una clave que no está en fieldnames?', options: ['Se ignora', 'Saltar la fila', 'Da error', 'Se aniade al final'], answer: 'Da error' }
    ],
    challenge: {
      title: 'Escribir filas en CSV',
      prompt: 'Escribe una función `escribir_csv(filas)` que reciba una lista de diccionarios y devuelva el texto CSV correspondiente, con la cabecera y una línea por fila. La cabecera debe ser la unión de todas las claves que aparecen en las filas, en el orden en que se encontraron por primera vez. Si la lista está vacía, devuelve la cadena vacía. Los valores deben ir tal cual, sin convertir.',
      starter: 'import csv\nimport io\n\n\ndef escribir_csv(filas):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Recorre las filas y añade las claves nuevas a una lista de columnas.',
        'Crea el escritor con `csv.DictWriter(salida, fieldnames=columnas)`.',
        'Llama a writeheader() y después a writerow() por cada fila.'
      ],
      testCode: `import csv
import io

_fuente = __USER_SOURCE__

_fn = locals().get("escribir_csv")

__TEST_RESULTS__.append({"label": "Criterio: la función escribir_csv está definida", "ok": callable(_fn), "detail": "Debes definir la función escribir_csv"})

_ok = False
_detalle = "No se pudo invocar escribir_csv"
if callable(_fn):
    try:
        _texto = _fn([{"producto": "pan", "precio": "2.5"}, {"producto": "leche", "precio": "1.1"}])
        _ok = _texto == "producto,precio\\r\\npan,2.5\\r\\nleche,1.1\\r\\n"
        _detalle = "escribir_csv(...) devolvio " + repr(_texto)
    except Exception as _exc:
        _detalle = "Error al invocar escribir_csv: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: escribe cabecera y filas en el orden de las claves", "ok": _ok, "detail": _detalle})

_extra_ok = False
_detalle_x = "No se pudo invocar escribir_csv con claves dispares"
if callable(_fn):
    try:
        _texto2 = _fn([{"a": "1"}, {"b": "2"}])
        _lineas = list(csv.reader(io.StringIO(_texto2)))
        _extra_ok = _lineas[0] == ["a", "b"] and _lineas[1] == ["1", ""] and _lineas[2] == ["", "2"]
        _detalle_x = "el texto fue " + repr(_texto2)
    except Exception as _exc:
        _detalle_x = "Error al invocar escribir_csv: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: la cabecera une las claves de todas las filas", "ok": _extra_ok, "detail": _detalle_x})

__TEST_RESULTS__.append({"label": "Restricción: el código usa el módulo csv", "ok": academy_imports(_fuente, ["csv"]), "detail": "Debes importar csv"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa DictWriter", "ok": "DictWriter" in _fuente, "detail": "Debes usar csv.DictWriter"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve la cadena vacía", "ok": callable(_fn) and _fn([]) == "", "detail": "Sin filas no hay nada que escribir"})

__TEST_RESULTS__.append({"label": "Caso borde: una sola fila funciona igual", "ok": callable(_fn) and _fn([{"a": "1"}]).startswith("a"), "detail": "Una fila debe producir cabecera y una línea"})
`
    }
  },
  {
    id: 'B-05',
    trackId: 'B',
    levelId: 5,
    title: 'Un registro por línea en texto plano',
    isExam: false,
    lesson: [
      {
        title: 'Cuando el destino no es un CSV',
        dialogo: `<p>Muchos ficheros de log y de intercambio usan un formato más simple: campos separados por un carácter y registros separados por saltos de línea. Es el formato que aparece en los ficheros <code>.log</code> de casi todo servidor.</p>
<p>La idea es la misma: unir los valores con un separador. Solo que aquí lo decides tú.</p>`
      },
      {
        title: 'Unir con separador',
        dialogo: `<p>La forma más legible de unir es <code>str.join</code> con un generador. Y para partirlo, <code>str.split</code> con el mismo separador.</p>`,
        codigo: 'def a_linea(campos, separador=";"):\n    return separador.join(str(campo) for campo in campos)\n\ndef a_campos(linea, separador=";"):\n    return linea.split(separador)\n\nprint(a_linea(["2026-01-05", "INFO", "arranque"]))\nprint(a_campos("2026-01-05;INFO;arranque"))',
        tourSteps: [
          { text: 'join uneconvertiendo cada campo a texto', line: 2 },
          { text: 'El separador es un parámetro con valor por defecto', line: 2 },
          { text: 'split deshace lo que hizo join', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué método une varios valores en una cadena?', options: ['split', 'join', 'strip', 'replace'], answer: 'join' },
      { question: '¿Qué hace join con un generador?', options: ['Lo consume entero', 'Convierte cada elemento a texto y los une', 'Da error', 'Los ordena'], answer: 'Convierte cada elemento a texto y los une' },
      { question: '¿Por qué str(campo) dentro del join?', options: ['Por costumbre', 'Porque join necesita cadenas y no todos los valores lo son', 'Para quitar espacios', 'Para convertirlos a números'], answer: 'Porque join necesita cadenas y no todos los valores lo son' }
    ],
    challenge: {
      title: 'Serializar registros',
      prompt: 'Escribe una función `a_linea(campos)` que reciba una lista de valores y devuelva la cadena con los valores unidos por `"|"`, en ese orden. Los valores que sean `None` se deben escribir como la cadena vacía. Escribe también `a_campos(linea)` que haga lo contrario: partir una cadena por `"|"` y devolver la lista de partes.',
      starter: 'def a_linea(campos):\n    # Tu codigo aqui\n    pass\n\n\ndef a_campos(linea):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Para convertir None en cadena vacía, puedes usar una expresión condicional dentro del generador.',
        '`"|".join(...)` es el núcleo de a_linea.',
        'a_campos es simplemente `linea.split("|")`.'
      ],
      testCode: `_linea = locals().get("a_linea")
_campos = locals().get("a_campos")

__TEST_RESULTS__.append({"label": "Criterio: están definidas a_linea y a_campos", "ok": callable(_linea) and callable(_campos), "detail": "Debes definir las dos funciones"})

_ok = False
_detalle = "No se pudo invocar a_linea"
if callable(_linea):
    try:
        _ok = _linea(["a", "b", "c"]) == "a|b|c"
        _detalle = "a_linea(...) devolvio " + repr(_linea(["a", "b", "c"]))
    except Exception as _exc:
        _detalle = "Error al invocar a_linea: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: a_linea une los campos con el separador", "ok": _ok, "detail": _detalle})

_none_ok = False
_detalle_n = "No se pudo invocar a_linea con None"
if callable(_linea):
    try:
        _none_ok = _linea(["a", None, "c"]) == "a||c"
        _detalle_n = "a_linea([...]) devolvio " + repr(_linea(["a", None, "c"]))
    except Exception as _exc:
        _detalle_n = "Error al invocar a_linea: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: un valor None se escribe como cadena vacía", "ok": _none_ok, "detail": _detalle_n})

_vuelta_ok = False
_detalle_v = "No se pudo invocar a_campos"
if callable(_campos):
    try:
        _vuelta_ok = _campos("a|b|c") == ["a", "b", "c"]
        _detalle_v = "a_campos(...) devolvio " + repr(_campos("a|b|c"))
    except Exception as _exc:
        _detalle_v = "Error al invocar a_campos: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: a_campos deshace la unión", "ok": _vuelta_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código usa join y no concatenación manual", "ok": academy_uses_calls(_fuente, ["join"]), "detail": "Debes usar str.join"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa split para deshacer", "ok": academy_uses_calls(_fuente, ["split"]), "detail": "Debes usar str.split"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve la cadena vacía", "ok": callable(_linea) and _linea([]) == "", "detail": "Sin campos no hay línea"})

__TEST_RESULTS__.append({"label": "Caso borde: a_campos de una línea sin separador devuelve una sola parte", "ok": callable(_campos) and _campos("solo") == ["solo"], "detail": "Una línea sin separador es un único campo"})
`
    }
  },
  {
    id: 'B-06',
    trackId: 'B',
    levelId: 6,
    title: 'Limpiar espacios y vacíos',
    isExam: false,
    lesson: [
      {
        title: 'El dato sucio viene siempre',
        dialogo: `<p>Cualquier dato que venga de fuera llega con basura: espacios al principio y al final, líneas vacías, valores que en realidad son guiones. Limpiar antes de procesar es un trabajo real, no decorativo.</p>
<p>Python tiene las herramientas justas: <code>strip()</code> quita los espacios de los extremos, y <code>splitlines()</code> parte un texto en líneas sin arrastrar los saltos.</p>`
      },
      {
        title: 'Las tres operaciones básicas',
        dialogo: `<p>Lo típico es combinar <code>strip()</code> con un filtro que se queda solo con lo que tiene contenido.</p>`,
        codigo: 'texto = "  hola  \\n\\n   \\nmundo  \\n"\n\nlineas = texto.splitlines()\nlimpias = [linea.strip() for linea in lineas if linea.strip()]\nprint(limpias)\n\nprint("  datos  ".strip())\nprint("\\tcon tabulador\\t".strip())',
        tourSteps: [
          { text: 'splitlines parte el texto en líneas', line: 3 },
          { text: 'strip quita los espacios de cada línea', line: 4 },
          { text: 'La comprehension filtra las líneas vacías', line: 4 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué quita strip()?', options: ['Todos los espacios del medio', 'Los espacios de los extremos', 'Los saltos de línea', 'Solo las tabulaciones'], answer: 'Los espacios de los extremos' },
      { question: '¿Qué hace splitlines()?', options: ['Parte el texto en líneas', 'Une las líneas', 'Quita los espacios', 'Divide el texto en palabras'], answer: 'Parte el texto en líneas' },
      { question: '¿Por qué el filtro comprueba la línea dos veces?', options: ['Por descuido', 'Para no perder líneas con espacios que no se ven', 'Porque Python lo exige', 'Para que el código sea más rápido'], answer: 'Para no perder líneas con espacios que no se ven' }
    ],
    challenge: {
      title: 'Limpiar una lista de cadenas',
      prompt: 'Escribe una función `limpiar(valores)` que reciba una lista de cadenas y devuelva una nueva lista con cada cadena sin espacios en los extremos, y sin las entradas que quedan vacías. El orden se conserva. Si un valor de la lista no es una cadena, se descarta.',
      starter: 'def limpiar(valores):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Filtra primero con `isinstance(valor, str)` y después quita los espacios.',
        'La comprobación de vacío se hace sobre la cadena ya recortada.',
        'Una comprehension con dos if resuelve el caso.'
      ],
      testCode: `_fn = locals().get("limpiar")

__TEST_RESULTS__.append({"label": "Criterio: la función limpiar está definida", "ok": callable(_fn), "detail": "Debes definir la función limpiar"})

_ok = False
_detalle = "No se pudo invocar limpiar"
if callable(_fn):
    try:
        _ok = _fn(["  hola ", "", "   ", "mundo  "]) == ["hola", "mundo"]
        _detalle = "limpiar(...) devolvio " + repr(_fn(["  hola ", "", "   ", "mundo  "]))
    except Exception as _exc:
        _detalle = "Error al invocar limpiar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: recorta los espacios y descarta las vacías", "ok": _ok, "detail": _detalle})

_orden_ok = False
_detalle_o = "No se pudo invocar limpiar"
if callable(_fn):
    try:
        _orden_ok = _fn(["b", "a", "c"]) == ["b", "a", "c"]
        _detalle_o = "limpiar(...) devolvio " + repr(_fn(["b", "a", "c"]))
    except Exception as _exc:
        _detalle_o = "Error al invocar limpiar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: conserva el orden original", "ok": _orden_ok, "detail": _detalle_o})

__TEST_RESULTS__.append({"label": "Restricción: el código usa strip", "ok": academy_uses_calls(_fuente, ["strip"]), "detail": "Debes usar str.strip"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa una comprensión", "ok": academy_has_comprehension(_fuente), "detail": "Debes usar una comprehension de lista"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve una lista vacía", "ok": callable(_fn) and _fn([]) == [], "detail": "Sin entradas no hay salida"})

__TEST_RESULTS__.append({"label": "Caso borde: un valor que no es cadena se descarta", "ok": callable(_fn) and _fn(["ok", 5, None, "bien"]) == ["ok", "bien"], "detail": "Solo deben sobrevivir las cadenas"})
`
    }
  },
  {
    id: 'B-07',
    trackId: 'B',
    levelId: 7,
    title: 'Normalizar claves: sin acentos y en minúsculas',
    isExam: false,
    lesson: [
      {
        title: 'El mismo nombre, cinco formas',
        dialogo: `<p>Los datos que exporta una aplicación traicionan al que los lee: la misma columna puede llamarse <code>Nombre</code>, <code>nombre</code>, <code>NOMBRE</code> o <code>nom bre</code>. Si no normalizas, cada consulta que escribas tendrá que recordar la forma exacta.</p>
<p>La normalización es una función que convierte cualquier variante a una forma canónica. Con eso, buscar es comparar.</p>`
      },
      {
        title: 'Quitar acentos sin descomponer el texto',
        dialogo: `<p>El módulo <code>unicodedata</code> trae <code>normalize</code>, que separa la letra de su acento. La forma técnica sería descomponer, quitar los diacriticos y recomponer. Pero hay una forma más simple que funciona para el español de cada día.</p>`,
        codigo: 'import unicodedata\n\ndef normalizar(texto):\n    texto = texto.strip().lower()\n    plano = unicodedata.normalize("NFKD", texto)\n    return "".join(c for c in plano if not unicodedata.combining(c))\n\nprint(normalizar("  NOMBRE Completo "))',
        tourSteps: [
          { text: 'Primero se recorta y se pasa a minúsculas', line: 4 },
          { text: 'NFKD separa cada carácter en letra base más acento', line: 5 },
          { text: 'Se descartan los caracteres de combinación, que son los acentos', line: 6 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué problema resuelve normalizar las claves?', options: ['Que los datos ocupen menos', 'Que la misma columna aparezca siempre con el mismo nombre', 'Que el JSON sea válido', 'Que las claves sean secretas'], answer: 'Que la misma columna aparezca siempre con el mismo nombre' },
      { question: '¿Qué hace unicodedata.combining?', options: ['Combina dos cadenas', 'Indica si un carácter es un acento combinante', 'Divide el texto', 'Nada especial'], answer: 'Indica si un carácter es un acento combinante' },
      { question: '¿Qué hace normalize con NFKD?', options: ['Quita los espacios', 'Separa las letras de sus diacriticos', 'Pone el texto en mayúsculas', 'Convierte a JSON'], answer: 'Separa las letras de sus diacriticos' }
    ],
    challenge: {
      title: 'Una clave canónica',
      prompt: 'Escribe una función `normalizar(texto)` que reciba una cadena y devuelva su forma canónica: sin espacios al principio ni al final, en minúsculas, sin acentos y con cada espacio interior convertido en un guion bajo (dos espacios seguidos dan dos guiones). Por ejemplo, `"  Nombre Completo  "` debe devolver `"nombre_completo"`. Si la cadena está vacía después de recortarla, devuelve la cadena vacía.',
      starter: 'import unicodedata\n\n\ndef normalizar(texto):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Recorta y pasa a minúsculas con strip().lower().',
        'Después quita los acentos con unicodedata.normalize y filtrando los caracteres combinantes.',
        'Los espacios interiores se convierten con texto.replace(" ", "_").'
      ],
      testCode: `import unicodedata

_fuente = __USER_SOURCE__

_fn = locals().get("normalizar")

__TEST_RESULTS__.append({"label": "Criterio: la función normalizar está definida", "ok": callable(_fn), "detail": "Debes definir la función normalizar"})

_ok = False
_detalle = "No se pudo invocar normalizar"
if callable(_fn):
    try:
        _ok = _fn("  Nombre Completo  ") == "nombre_completo"
        _detalle = "normalizar(...) devolvio " + repr(_fn("  Nombre Completo  "))
    except Exception as _exc:
        _detalle = "Error al invocar normalizar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: recorta, pasa a minúsculas y cambia espacios por guiones", "ok": _ok, "detail": _detalle})

_acentos_ok = False
_detalle_a = "No se pudo invocar normalizar con acentos"
if callable(_fn):
    try:
        _acentos_ok = _fn("Añadir Producto") == "anadir_producto"
        _detalle_a = "normalizar(...) devolvio " + repr(_fn("Añadir Producto"))
    except Exception as _exc:
        _detalle_a = "Error al invocar normalizar: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: quita los acentos", "ok": _acentos_ok, "detail": _detalle_a})

__TEST_RESULTS__.append({"label": "Restricción: el código usa el módulo unicodedata", "ok": academy_imports(_fuente, ["unicodedata"]), "detail": "Debes importar unicodedata"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa strip y lower", "ok": academy_uses_calls(_fuente, ["strip", "lower"]), "detail": "Debes recortar y pasar a minúsculas"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una cadena vacía devuelve la cadena vacía", "ok": callable(_fn) and _fn("   ") == "", "detail": "Sin contenido no hay clave"})

__TEST_RESULTS__.append({"label": "Caso borde: dos espacios internos se convierten en dos guiones", "ok": callable(_fn) and _fn("a  b") == "a__b", "detail": "El replace no debe colapsar los espacios"})
`
    }
  },
  {
    id: 'B-08',
    trackId: 'B',
    levelId: 8,
    title: 'Agrupar registros por una clave',
    isExam: false,
    lesson: [
      {
        title: 'El group by de SQL, en Python',
        dialogo: `<p>Agrupar por una clave es una de las operaciones más comunes: ventas por región, errores por servicio, pedidos por cliente. En Python se hace con un diccionario cuyo valor es la lista de los elementos de cada grupo.</p>
<p>La estructura es un <code>defaultdict</code> con una lista: si la clave no existe, se crea sola con una lista vacía y se añade el elemento.</p>`
      },
      {
        title: 'Agrupar con defaultdict',
        dialogo: `<p>El bucle es siempre el mismo: obtener el grupo de la clave y añadir el elemento.</p>`,
        codigo: 'from collections import defaultdict\n\nventas = [\n    {"region": "norte", "importe": 10},\n    {"region": "sur", "importe": 20},\n    {"region": "norte", "importe": 30},\n]\n\ngrupos = defaultdict(list)\nfor venta in ventas:\n    grupos[venta["region"]].append(venta)\n\nfor region, items in grupos.items():\n    print(region, len(items))',
        tourSteps: [
          { text: 'defaultdict(list) crea la lista vacía si la clave no existe', line: 11 },
          { text: 'Cada venta se añade al grupo de su región', line: 12 },
          { text: 'items() recorre los pares clave-valor', line: 15 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué tipo de diccionario usa el group by?', options: ['Un defaultdict con listas', 'Un OrderedDict con cadenas', 'Un set', 'Una tupla'], answer: 'Un defaultdict con listas' },
      { question: '¿Qué ventaja tiene defaultdict?', options: ['Es más rápido', 'Crea el valor por defecto si la clave no existe', 'Ordena las claves', 'Evita los bucles'], answer: 'Crea el valor por defecto si la clave no existe' },
      { question: '¿Qué estructura tiene un grupo?', options: ['Una cadena', 'Una lista de los elementos de ese grupo', 'Un número', 'Un diccionario anidado'], answer: 'Una lista de los elementos de ese grupo' }
    ],
    challenge: {
      title: 'Agrupar ventas por región',
      prompt: 'Escribe una función `agrupar_por(registros, clave)` que reciba una lista de diccionarios y el nombre de la clave por la que agrupar, y devuelva un diccionario con la lista de registros de cada grupo. Los registros que no tengan esa clave se descartan. Si la clave existe pero su valor es None, ese registro se agrupa bajo la clave `None`. Usa `defaultdict`.',
      starter: 'from collections import defaultdict\n\n\ndef agrupar_por(registros, clave):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Crea `grupos = defaultdict(list)`.',
        'Dentro del bucle, comprueba `if clave not in registro: continue`.',
        'Añade el registro con `grupos[registro[clave]].append(registro)`.'
      ],
      testCode: `_fn = locals().get("agrupar_por")

__TEST_RESULTS__.append({"label": "Criterio: la función agrupar_por está definida", "ok": callable(_fn), "detail": "Debes definir la función agrupar_por"})

_ok = False
_detalle = "No se pudo invocar agrupar_por"
if callable(_fn):
    try:
        _grupos = _fn([{"region": "norte", "importe": 10}, {"region": "sur", "importe": 20}, {"region": "norte", "importe": 30}], "region")
        _ok = _grupos == {"norte": [{"region": "norte", "importe": 10}, {"region": "norte", "importe": 30}], "sur": [{"region": "sur", "importe": 20}]}
        _detalle = "agrupar_por(...) devolvio " + repr(_grupos)
    except Exception as _exc:
        _detalle = "Error al invocar agrupar_por: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: agrupa los registros por el valor de la clave", "ok": _ok, "detail": _detalle})

_descarta_ok = False
_detalle_d = "No se pudo invocar agrupar_por con registros incompletos"
if callable(_fn):
    try:
        _grupos2 = _fn([{"region": "norte"}, {"otra": "x"}, {"region": "sur"}], "region")
        _descarta_ok = set(_grupos2.keys()) == {"norte", "sur"} and len(_grupos2["norte"]) == 1
        _detalle_d = "agrupar_por(...) devolvio " + repr(_grupos2)
    except Exception as _exc:
        _detalle_d = "Error al invocar agrupar_por: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: descarta los registros sin la clave", "ok": _descarta_ok, "detail": _detalle_d})

__TEST_RESULTS__.append({"label": "Restricción: el código usa collections.defaultdict", "ok": academy_imports(_fuente, ["collections"]) and "defaultdict" in _fuente, "detail": "Debes usar defaultdict"})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los registros con un bucle", "ok": academy_function_has_loop(_fuente, "agrupar_por"), "detail": "Debe haber un for o while dentro de agrupar_por"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve un diccionario vacío", "ok": callable(_fn) and _fn([], "region") == {}, "detail": "Sin registros no hay grupos"})

__TEST_RESULTS__.append({"label": "Caso borde: un valor None se agrupa bajo la clave None", "ok": callable(_fn) and None in _fn([{"region": None}, {"region": "norte"}], "region"), "detail": "La clave None debe existir como grupo"})
`
    }
  },
  {
    id: 'B-09',
    trackId: 'B',
    levelId: 9,
    title: 'Calcular totales por grupo',
    isExam: false,
    lesson: [
      {
        title: 'Del grupo al número',
        dialogo: `<p>Ya sabes agrupar. El paso siguiente es reducir cada grupo a un número: el total, la media, el máximo. Python trae <code>sum</code>, <code>len</code> y las funciones de <code>math</code>, pero también <code>statistics</code> para las medidas más finas.</p>
<p>La parte importante no es la suma: es decidir qué haces con los registros que no tienen el campo numérico. Saltearlos, contarlos como cero o fallar: cada política cambia el resultado.</p>`
      },
      {
        title: 'Sumar ignorando lo que no es número',
        dialogo: `<p>Un patrón muy útil es filtrar primero y reducir después, con una comprehension. Así el total nunca falla por un dato sucio.</p>`,
        codigo: 'def total_importe(registros):\n    importes = [r["importe"] for r in registros if "importe" in r and isinstance(r["importe"], (int, float))]\n    return sum(importes)\n\ndef media(registros):\n    importes = [r["importe"] for r in registros if "importe" in r and isinstance(r["importe"], (int, float))]\n    if not importes:\n        return 0\n    return sum(importes) / len(importes)',
        tourSteps: [
          { text: 'La comprehension filtra los registros sin importe numérico', line: 2 },
          { text: 'sum reduce la lista a un único número', line: 3 },
          { text: 'Sin importes válidos la media es 0, no un error', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué función reduce una lista de números a su suma?', options: ['reduce', 'sum', 'total', 'count'], answer: 'sum' },
      { question: '¿Qué hay que decidir con los registros que no tienen el campo numérico?', options: ['Nada, se ignoran solos', 'Que política aplicar: saltarlos, contarlos como cero o fallar', 'El color del texto', 'El orden de las claves'], answer: 'Que política aplicar: saltarlos, contarlos como cero o fallar' },
      { question: '¿Qué devuelve la media de una lista sin importes válidos?', options: ['Un error', 'None', '0', 'NaN'], answer: '0' }
    ],
    challenge: {
      title: 'Totales y medias por grupo',
      prompt: 'Escribe una función `resumir(registros)` que reciba una lista de diccionarios con la clave `"importe"` y devuelva un diccionario con tres claves: `"total"` (la suma de los importes numéricos), `"media"` (la media de esos importes, 0 si no hay ninguno) y `"cuenta"` (el número de registros con un importe numérico). Los registros sin la clave `"importe"` o con un valor que no sea número se ignoran, pero no cuentan. Filtra los importes con una comprensión y súmalos con `sum`.',
      starter: 'def resumir(registros):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Filtra primero con una comprehension que compruebe la clave y el tipo.',
        'Con la lista filtrada, total es sum(...), cuenta es len(...) y media es total / cuenta.',
        'Comprueba `if not importes: return {"total": 0, "media": 0, "cuenta": 0}`.'
      ],
      testCode: `_fn = locals().get("resumir")

__TEST_RESULTS__.append({"label": "Criterio: la función resumir está definida", "ok": callable(_fn), "detail": "Debes definir la función resumir"})

_ok = False
_detalle = "No se pudo invocar resumir"
if callable(_fn):
    try:
        _ok = _fn([{"importe": 10}, {"importe": 20}, {"importe": 30}]) == {"total": 60, "media": 20.0, "cuenta": 3}
        _detalle = "resumir(...) devolvio " + repr(_fn([{"importe": 10}, {"importe": 20}, {"importe": 30}]))
    except Exception as _exc:
        _detalle = "Error al invocar resumir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: calcula total, media y cuenta", "ok": _ok, "detail": _detalle})

_sucio_ok = False
_detalle_s = "No se pudo invocar resumir con datos sucios"
if callable(_fn):
    try:
        _r = _fn([{"importe": 10}, {"importe": "abc"}, {"nombre": "x"}, {"importe": 20}])
        _sucio_ok = _r["total"] == 30 and _r["cuenta"] == 2 and _r["media"] == 15.0
        _detalle_s = "resumir(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle_s = "Error al invocar resumir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: ignora los importes que no son números", "ok": _sucio_ok, "detail": _detalle_s})

__TEST_RESULTS__.append({"label": "Restricción: el código usa sum para el total", "ok": academy_uses_calls(_fuente, ["sum"]), "detail": "Debes usar sum"})

__TEST_RESULTS__.append({"label": "Restricción: el código filtra con una comprensión", "ok": academy_has_comprehension(_fuente), "detail": "Debes filtrar los importes con una comprehension"})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba que la lista no esté vacía", "ok": academy_function_has_if(_fuente, "resumir"), "detail": "Debe haber un if dentro de resumir"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: sin registros devuelve totales a cero", "ok": callable(_fn) and _fn([]) == {"total": 0, "media": 0, "cuenta": 0}, "detail": "Una lista vacía no debe dar error"})

__TEST_RESULTS__.append({"label": "Caso borde: un booleano no cuenta como importe", "ok": callable(_fn) and _fn([{"importe": True}])["cuenta"] == 0, "detail": "En Python un booleano es un int, pero no es un importe"})
`
    }
  },
  {
    id: 'B-10',
    trackId: 'B',
    levelId: 10,
    title: 'Examen: facturas sucias',
    isExam: true,
    lesson: [
      {
        title: 'Encargo',
        dialogo: `<p>Te llega un export de facturas donde nada está como debería: hay campos vacíos, importes escritos como texto, fechas en dos formatos distintos y filas que no son facturas. Hay que limpiarlo todo y devolver un resultado utilizable.</p>
<p>Sin pistas. El briefing completo está en el panel de reto.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué hay que decidir antes de limpiar un campo numérico?', options: ['El color', 'Que hacer con los valores que no se pueden convertir', 'El nombre del fichero', 'Nada'], answer: 'Que hacer con los valores que no se pueden convertir' },
      { question: '¿Por qué conviene devolver los registros descartados?', options: ['Porque es más rápido', 'Para que quien revisa vea que se ha perdido algo', 'Por obligación de Python', 'Para poder repetirlos'], answer: 'Para que quien revisa vea que se ha perdido algo' },
      { question: '¿Qué dos formatos de fecha aparecen en el enunciado?', options: ['Solo ISO', 'Uno con guiones y otro con barras', 'Uno con horas', 'Ninguno'], answer: 'Uno con guiones y otro con barras' }
    ],
    challenge: {
      title: 'Limpiar un export de facturas',
      prompt: 'Implementa `limpiar_facturas(registros)` que reciba una lista de diccionarios y devuelva un diccionario con tres claves.\n\nReglas:\n1. Una factura es válida si tiene la clave `"id"`, la clave `"importe"` y la clave `"fecha"`. Los registros que no la tienen se descartan.\n2. El importe debe convertirse a float. Si no se puede convertir, la factura se descarta.\n3. La fecha debe estar en formato `"YYYY-MM-DD"` o `"YYYY/MM/DD"`. Normaliza siempre al formato `"YYYY-MM-DD"`. Si la fecha no tiene uno de esos dos formatos, la factura se descarta.\n4. `"total"` es la suma de los importes de las facturas validas, como float.\n5. `"validas"` es la lista de las facturas validas ya normalizadas, con las claves `"id"`, `"importe"` (float) y `"fecha"` (normalizada).\n6. `"descartadas"` es la lista de los índices de los registros descartados, empezando en 0.\n\nLa función debe devolver el resultado, no imprimirlo.',
      starter: '# Tu codigo aqui\n\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/B-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/B-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `_fuente = __USER_SOURCE__

_fn = locals().get("limpiar_facturas")

__TEST_RESULTS__.append({"label": "Criterio: la función limpiar_facturas está definida", "ok": callable(_fn), "detail": "Debes definir def limpiar_facturas(registros)"})

_ok = False
_detalle = "No se pudo ejecutar el caso correcto"
if callable(_fn):
    try:
        _registros = [
            {"id": "F-001", "importe": "120.50", "fecha": "2026-01-05"},
            {"id": "F-002", "importe": 80, "fecha": "2026/02/11"},
            {"id": "F-003", "importe": "abc", "fecha": "2026-01-06"},
            {"id": "F-004", "fecha": "2026-01-07"},
            {"id": "F-005", "importe": "50", "fecha": "05-01-2026"},
            {"nombre": "correo"},
        ]
        _res = _fn(_registros)
        _ok = (
            isinstance(_res, dict)
            and _res.get("total") == 200.5
            and len(_res.get("validas", [])) == 2
            and _res["validas"][1]["fecha"] == "2026-02-11"
            and _res["validas"][0]["importe"] == 120.5
            and _res.get("descartadas") == [2, 3, 4, 5]
        )
        _detalle = "limpiar_facturas(...) devolvio " + repr(_res)
    except Exception as _exc:
        _detalle = "Error en el caso correcto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: limpia, normaliza las fechas y suma los importes válidos", "ok": _ok, "detail": _detalle})

_vacias_ok = False
_detalle_v = "No se pudo ejecutar el caso sin facturas validas"
if callable(_fn):
    try:
        _res2 = _fn([{"id": "X", "importe": "nada", "fecha": "2026-01-05"}])
        _vacias_ok = _res2.get("total") == 0 and _res2.get("validas") == [] and _res2.get("descartadas") == [0]
        _detalle_v = "limpiar_facturas(...) devolvio " + repr(_res2)
    except Exception as _exc:
        _detalle_v = "Error en el caso sin facturas validas: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin facturas validas devuelve total 0 y la lista de descartadas", "ok": _vacias_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los registros con un bucle", "ok": academy_function_has_loop(_fuente, "limpiar_facturas"), "detail": "Debe haber un for o while dentro de limpiar_facturas"})

__TEST_RESULTS__.append({"label": "Restricción: el código convierte los importes con try/except", "ok": academy_function_has_try(_fuente, "limpiar_facturas"), "detail": "La conversión del importe debe ir dentro de un try con except"})

__TEST_RESULTS__.append({"label": "Restricción: el código normaliza las dos formas de fecha", "ok": ("/" in _fuente) and ("-" in _fuente), "detail": "Debe aceptar la fecha con barras y la fecha con guiones"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Restricción: la función devuelve el resultado en vez de imprimirlo", "ok": academy_function_has_return(_fuente, "limpiar_facturas"), "detail": "limpiar_facturas debe devolver un diccionario"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve total 0 y listas vacías", "ok": callable(_fn) and _fn([]) == {"total": 0, "validas": [], "descartadas": []}, "detail": "Sin registros el resultado es el vacío"})
`
    },
    exam: {
      scenario: 'El export de facturas que llega del sistema de ventas no sirve para nada tal cual: hay filas a las que les falta el identificador, importes que llegan como texto, fechas escritas de dos maneras distintas y algún registro que ni siquiera es una factura. Nadie quiere corregirlo a mano, así que hace falta un limpiador que decida que se conserva, que se descarta y cuánto dinero suma lo que queda.',
      criteria: [
        'Conserva solo las facturas con id, importe y fecha',
        'Convierte los importes a float y descarta los que no se pueden convertir',
        'Normaliza las fechas con barras al formato YYYY-MM-DD y descarta las de otros formatos',
        'Devuelve el total como float y la lista de índices descartados',
        'Devuelve las facturas validas ya normalizadas con id, importe y fecha'
      ],
      restrictions: [
        'Recorrer los registros con un bucle, no con una comprehension que descarte el índice',
        'Convertir los importes dentro de un try con except',
        'No usar eval ni exec en ningún punto',
        'La función debe devolver el resultado, no imprimirlo'
      ],
      referenceSolution: `def _normalizar_fecha(texto):
    partes = texto.strip().split("/")
    if len(partes) == 3 and all(len(p) == 2 for p in partes[1:]):
        return partes[0] + "-" + partes[1] + "-" + partes[2]
    partes = texto.strip().split("-")
    if len(partes) == 3 and len(partes[0]) == 4 and len(partes[1]) == 2 and len(partes[2]) == 2:
        return texto.strip()
    return None


def limpiar_facturas(registros):
    validas = []
    descartadas = []
    total = 0.0

    for indice, registro in enumerate(registros):
        if "id" not in registro or "importe" not in registro or "fecha" not in registro:
            descartadas.append(indice)
            continue

        try:
            importe = float(registro["importe"])
        except (TypeError, ValueError):
            descartadas.append(indice)
            continue

        fecha = _normalizar_fecha(str(registro["fecha"]))
        if fecha is None:
            descartadas.append(indice)
            continue

        validas.append({"id": registro["id"], "importe": importe, "fecha": fecha})
        total += importe

    return {"total": total, "validas": validas, "descartadas": descartadas}
`,
      trapSolution: `def limpiar_facturas(registros):
    validas = []
    total = 0.0
    for registro in registros:
        if "importe" not in registro:
            continue
        try:
            importe = float(registro["importe"])
        except (TypeError, ValueError):
            continue
        validas.append(registro)
        total += importe
    return {"total": total, "validas": validas, "descartadas": []}
`
    }
  },
  {
    id: 'B-11',
    trackId: 'B',
    levelId: 11,
    title: 'La media y por qué miente',
    isExam: false,
    lesson: [
      {
        title: 'Una media puede esconder lo que pasa',
        dialogo: `<p>La media es el primer número que se calcula y el que más engaña. Con los salarios de 3000, 3200 y 100000 euros, la media es 35400: un número que no describe a nadie de esa lista.</p>
<p>Por eso la media se acompaña de la mediana, que es el valor central, y de los percentiles, que dicen donde se acumula la gente.</p>`
      },
      {
        title: 'Media, mediana y módulo statistics',
        dialogo: `<p>La mediana se calcula ordenando los datos y tomando el del centro. Si hay un número par de valores, es la media de los dos centrales. El módulo <code>statistics</code> la trae hecha, y también la moda.</p>`,
        codigo: 'import statistics\n\nvalores = [3000, 3200, 100000]\n\nprint(statistics.mean(valores))\nprint(statistics.median(valores))\nprint(statistics.mode([1, 2, 2, 3]))',
        tourSteps: [
          { text: 'mean da la media aritmética', line: 6 },
          { text: 'median ordena por dentro y devuelve el valor central', line: 7 },
          { text: 'mode devuelve el valor que más se repite', line: 8 }
        ]
      },
      {
        title: 'Métricas que sí se pueden defender',
        dialogo: `<p>Un conjunto de números solo cuenta algo cuando viene con las <strong>métricas</strong> que los describen. La media es una métrica, y como toda métrica tiene un alcance y un límite: describe el conjunto entero y nada más.</p>
<p>Por eso un informe de datos nunca da una sola métrica, sino un pequeño juego de ellas: el total y la media para el volumen, la mediana para el valor típico, los percentiles para la distribución, y el mínimo y el máximo para los límites. Con esa combinación ya se puede responder a la pregunta importante: <em>¿esto es normal o es una excepción?</em></p>
<p>Y hay un par de métricas de régimen que conviene tener a mano: la <strong>varianza</strong>, que mide cuánto se dispersan los valores alrededor de la media, y la <strong>desviación típica</strong>, que es su raíz cuadrada y por eso se expresa en las mismas unidades que los datos. Si la desviación típica es de 3000 euros, un salario de 100000 está muy lejos de lo normal; si es de 200, es un dato normal dentro de un equipo con muchos salarios altos.</p>
<p>La regla práctica al escribir un informe: ninguna métrica sin su contexto. Una media sin el número de datos ni la mediana al lado no dice nada, y una comparativa sin saber qué período cubre no se puede interpretar.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué dato revela la mediana que la media esconde?', options: ['El número total', 'Cómo se reparten los valores extremos', 'El nombre de la columna', 'La fecha del dato'], answer: 'Cómo se reparten los valores extremos' },
      { question: '¿Cómo se calcula la mediana con un número par de valores?', options: ['Se descarta la mitad', 'Es la media de los dos valores centrales', 'Es el máximo', 'Es el primero'], answer: 'Es la media de los dos valores centrales' },
      { question: '¿Qué devuelve statistics.mode?', options: ['La media', 'El valor que más se repite', 'El mínimo', 'La desviación'], answer: 'El valor que más se repite' },
      { question: '¿Por qué la desviación típica se expresa en las mismas unidades que los datos?', options: ['Por costumbre', 'Porque es la raíz cuadrada de la varianza, que va al cuadrado', 'Porque es la moda', 'Porque Python lo decide así'], answer: 'Porque es la raíz cuadrada de la varianza, que va al cuadrado' }
    ],
    challenge: {
      title: 'Media y mediana de una serie',
      prompt: 'Escribe una función `resumen_numerico(valores)` que reciba una lista de números y devuelva un diccionario con `"media"`, `"mediana"` y `"total"`. Ignora los valores que no sean números (ni booleanos). Si no queda ningún número válido, devuelve `{"media": 0, "mediana": 0, "total": 0}`. La mediana debe ser el valor central de la lista ordenada, y con un número par de valores debe ser la media de los dos centrales.',
      starter: 'import statistics\n\n\ndef resumen_numerico(valores):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Filtra con una comprehension que compruebe `isinstance(v, (int, float))` y que no sea booleano.',
        'Con la lista filtrada, total es sum(...), media es statistics.mean(...).',
        'Para la mediana con número par: `statistics.median` ya lo hace, pero también puedes implementarlo a mano.'
      ],
      testCode: `import statistics

_fuente = __USER_SOURCE__

_fn = locals().get("resumen_numerico")

__TEST_RESULTS__.append({"label": "Criterio: la función resumen_numerico está definida", "ok": callable(_fn), "detail": "Debes definir la función resumen_numerico"})

_ok = False
_detalle = "No se pudo invocar resumen_numerico"
if callable(_fn):
    try:
        _r = _fn([3000, 3200, 100000])
        _ok = _r["total"] == 106200 and _r["media"] == 35400 and _r["mediana"] == 3200
        _detalle = "resumen_numerico(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar resumen_numerico: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: calcula total, media y mediana", "ok": _ok, "detail": _detalle})

_par_ok = False
_detalle_p = "No se pudo invocar resumen_numerico con un numero par de valores"
if callable(_fn):
    try:
        _r2 = _fn([1, 2, 3, 4])
        _par_ok = _r2["mediana"] == 2.5 and _r2["media"] == 2.5
        _detalle_p = "resumen_numerico([1,2,3,4]) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_p = "Error al invocar resumen_numerico: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con número par de valores la mediana es la media de los dos centrales", "ok": _par_ok, "detail": _detalle_p})

__TEST_RESULTS__.append({"label": "Restricción: el código usa statistics", "ok": academy_imports(_fuente, ["statistics"]), "detail": "Debes importar statistics"})

__TEST_RESULTS__.append({"label": "Restricción: el código filtra con una comprensión", "ok": academy_has_comprehension(_fuente), "detail": "Debes filtrar los valores con una comprehension"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: sin valores válidos devuelve todo a cero", "ok": callable(_fn) and _fn(["abc", None, True]) == {"media": 0, "mediana": 0, "total": 0}, "detail": "Una lista sin números útiles devuelve ceros"})

__TEST_RESULTS__.append({"label": "Caso borde: un solo valor es su propia media y mediana", "ok": callable(_fn) and _fn([7])["mediana"] == 7, "detail": "Con un solo valor no hay ambigüedad"})
`
    }
  },
  {
    id: 'B-12',
    trackId: 'B',
    levelId: 12,
    title: 'Máximo, mínimo y su posición',
    isExam: false,
    lesson: [
      {
        title: 'El valor extremo y dónde está',
        dialogo: `<p><code>max</code> y <code>min</code> dan el valor, pero en datos reales casi siempre necesitas también saber <strong>donde</strong> está: qué fila lo produjo, qué día fue el pico.</p>
<p>Para eso existe <code>index</code>: la posición del elemento. Y para varios empates, hay que decidir si te quedas con el primero o con el último.</p>`
      },
      {
        title: 'El valor y su índice',
        dialogo: `<p>Una forma clara de trabajar es encontrar el índice del máximo y luego usar ese índice para todo lo demás. Así el índice y el valor nunca se desincronizan.</p>`,
        codigo: 'def maximo(lista):\n    if not lista:\n        return None\n    mejor = 0\n    for i in range(1, len(lista)):\n        if lista[i] > lista[mejor]:\n            mejor = i\n    return {"valor": lista[mejor], "indice": mejor}\n\nprint(maximo([3, 9, 4]))',
        tourSteps: [
          { text: 'Sin datos no hay máximo: se devuelve None', line: 2 },
          { text: 'El índice se actualiza solo cuando se encuentra algo mayor', line: 6 },
          { text: 'Se devuelve el valor y su posición', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué max() por si solo no basta en datos reales?', options: ['Porque es lento', 'Porque también hace falta saber dónde se produjo el valor', 'Porque no funciona con listas', 'Porque devuelve texto'], answer: 'Porque también hace falta saber dónde se produjo el valor' },
      { question: '¿Qué devuelve index()?', options: ['El valor máximo', 'La posición de un elemento', 'Una lista', 'El número de elementos'], answer: 'La posición de un elemento' },
      { question: '¿Con dos máximos iguales, qué índice devuelve index()?', options: ['El último', 'El primero', 'Uno al azar', 'Da error'], answer: 'El primero' }
    ],
    challenge: {
      title: 'El valor extremo y su posición',
      prompt: 'Escribe una función `maximo(lista)` que reciba una lista de números y devuelva un diccionario con `"valor"` (el mayor número) y `"indice"` (su posición en la lista, empezando en 0). Si hay varios máximos iguales, devuelve el índice del primero. Si la lista está vacía, devuelve `None`.',
      starter: 'def maximo(lista):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Comprueba `if not lista: return None` al principio.',
        'Recorre con un for usando el índice, o usa `max(lista)` y `lista.index(max(lista))`.',
        'Con `>` en lugar de `>=` te quedas con el primer máximo.'
      ],
      testCode: `_fn = locals().get("maximo")

__TEST_RESULTS__.append({"label": "Criterio: la función máximo está definida", "ok": callable(_fn), "detail": "Debes definir la función máximo"})

_ok = False
_detalle = "No se pudo invocar maximo"
if callable(_fn):
    try:
        _ok = _fn([3, 9, 4]) == {"valor": 9, "indice": 1}
        _detalle = "maximo([3, 9, 4]) devolvio " + repr(_fn([3, 9, 4]))
    except Exception as _exc:
        _detalle = "Error al invocar maximo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: devuelve el valor máximo y su índice", "ok": _ok, "detail": _detalle})

_empate_ok = False
_detalle_e = "No se pudo invocar maximo con empates"
if callable(_fn):
    try:
        _empate_ok = _fn([5, 5, 2])["indice"] == 0
        _detalle_e = "maximo([5, 5, 2]) devolvio " + repr(_fn([5, 5, 2]))
    except Exception as _exc:
        _detalle_e = "Error al invocar maximo: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con máximos empatados devuelve el índice del primero", "ok": _empate_ok, "detail": _detalle_e})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba la lista vacía con if", "ok": academy_function_has_if(_fuente, "maximo"), "detail": "Debe haber un if dentro de máximo"})

__TEST_RESULTS__.append({"label": "Restricción: el código no usa eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve None", "ok": callable(_fn) and _fn([]) is None, "detail": "Sin elementos no hay máximo"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista de un solo elemento devuelve índice 0", "ok": callable(_fn) and _fn([42]) == {"valor": 42, "indice": 0}, "detail": "El único elemento es el máximo"})
`
    }
  },
  {
    id: 'B-13',
    trackId: 'B',
    levelId: 13,
    title: 'Contar repeticiones con Counter',
    isExam: false,
    lesson: [
      {
        title: 'Un conteo qué se hace solo',
        dialogo: `<p>Contar cuántas veces aparece cada valor es tan habitual que Python lo trae resuelto: <code>collections.Counter</code>. Le das una lista y te devuelve un diccionario donde cada elemento aparece como clave con su cuenta como valor.</p>
<p>Y hace más: los elementos más comunes, la intersección entre dos colecciones, la diferencia entre ellas.</p>`
      },
      {
        title: 'Counter en acción',
        dialogo: `<p>Counter también acepta una cadena y cuenta sus caracteres, y se puede sumar con otro Counter para tener las cuentas combined.</p>`,
        codigo: 'from collections import Counter\n\nventas = Counter(["pan", "leche", "pan", "pan", "leche"])\n\nprint(ventas["pan"])\nprint(ventas.most_common(2))\nprint(Counter("hola")["l"])\n\ntotal = Counter("abc") + Counter("bcd")\nprint(total["b"])',
        tourSteps: [
          { text: 'Counter cuenta cada elemento de la lista', line: 3 },
          { text: 'most_common devuelve los más frecuentes con su cuenta', line: 6 },
          { text: 'Counter también cuenta los caracteres de una cadena', line: 7 },
          { text: 'Sumar dos Counter combina las cuentas', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve Counter(lista)?', options: ['Una lista ordenada', 'Un diccionario con el elemento y su cuenta', 'Un número', 'Una cadena'], answer: 'Un diccionario con el elemento y su cuenta' },
      { question: '¿Qué hace most_common(2)?', options: ['Saca dos elementos', 'Devuelve los dos más frecuentes con su cuenta', 'Sustituye dos claves', 'Nada'], answer: 'Devuelve los dos más frecuentes con su cuenta' },
      { question: '¿Qué hace Counter("hola")?', options: ['Da error', 'Cuenta los caracteres de la cadena', 'Crea una lista', 'Cuenta las palabras'], answer: 'Cuenta los caracteres de la cadena' }
    ],
    challenge: {
      title: 'Contar y quedarse con los más comunes',
      prompt: 'Escribe una función `frecuencias(valores)` que reciba una lista de valores y devuelva un diccionario con dos claves: `"conteo"` (un diccionario con cada valor y su número de apariciones) y `"top"` (una lista con los dos valores más frecuentes, en orden, y en caso de empate el que aparezca primero en la lista original). Si hay menos de dos valores distintos, `"top"` solo tendrá los que haya.',
      starter: 'from collections import Counter\n\n\ndef frecuencias(valores):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Crea el contador con `Counter(valores)`.',
        'El top sale de `contador.most_common(2)`, tomando solo los elementos.',
        'Counter ya respeta el orden de aparición en caso de empate.'
      ],
      testCode: `_fn = locals().get("frecuencias")

__TEST_RESULTS__.append({"label": "Criterio: la función frecuencias está definida", "ok": callable(_fn), "detail": "Debes definir la función frecuencias"})

_ok = False
_detalle = "No se pudo invocar frecuencias"
if callable(_fn):
    try:
        _r = _fn(["pan", "leche", "pan", "pan", "leche"])
        _ok = _r["conteo"] == {"pan": 3, "leche": 2} and _r["top"] == ["pan", "leche"]
        _detalle = "frecuencias(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar frecuencias: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: cuenta las apariciones y devuelve los dos más comunes", "ok": _ok, "detail": _detalle})

_empate_ok = False
_detalle_e = "No se pudo invocar frecuencias con empate"
if callable(_fn):
    try:
        _r2 = _fn(["a", "b", "a", "b"])
        _empate_ok = _r2["top"] == ["a", "b"]
        _detalle_e = "frecuencias([...]) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_e = "Error al invocar frecuencias: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: en caso de empate gana el que aparece primero", "ok": _empate_ok, "detail": _detalle_e})

__TEST_RESULTS__.append({"label": "Restricción: el código usa collections.Counter", "ok": academy_imports(_fuente, ["collections"]) and "Counter" in _fuente, "detail": "Debes usar Counter"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa most_common", "ok": academy_uses_calls(_fuente, ["most_common"]), "detail": "Debes usar most_common para el top"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve conteo y top vacíos", "ok": callable(_fn) and _fn([]) == {"conteo": {}, "top": []}, "detail": "Sin valores no hay nada que contar"})

__TEST_RESULTS__.append({"label": "Caso borde: con un solo valor distinto el top tiene uno", "ok": callable(_fn) and _fn(["x", "x", "x"])["top"] == ["x"], "detail": "No se inventan elementos que no existen"})
`
    }
  },
  {
    id: 'B-14',
    trackId: 'B',
    levelId: 14,
    title: 'Unir dos datasets por una clave',
    isExam: false,
    lesson: [
      {
        title: 'El join de SQL, en Python',
        dialogo: `<p>Tener datos de clientes en una tabla y de pedidos en otra, y unirlos por el identificador del cliente, es una operación de todos los días. Python lo hace con diccionarios.</p>
<p>El patrón: indexas una de las dos listas por su clave en un diccionario, y luego recorres la otra buscando esa clave. Es un <strong>hash join</strong>, y es lo que hace el motor de una base de datos por debajo.</p>`
      },
      {
        title: 'Indexar y consultar',
        dialogo: `<p>Indexar una vez y consultar muchas es la clave del rendimiento. Si en cada fila hicieras una búsqueda lineal en la otra lista, sería O(n por m).</p>`,
        codigo: 'def unir(pedidos, clientes):\n    indice = {c["id"]: c for c in clientes}\n    resultado = []\n    for pedido in pedidos:\n        cliente = indice.get(pedido["cliente_id"])\n        if cliente is None:\n            continue\n        fila = dict(pedido)\n        fila["cliente"] = cliente["nombre"]\n        resultado.append(fila)\n    return resultado',
        tourSteps: [
          { text: 'Se indexa la tabla de clientes por su id', line: 2 },
          { text: 'Cada pedido busca su cliente en el índice', line: 5 },
          { text: 'Si no hay cliente, el pedido se descarta', line: 6 },
          { text: 'Se copia el pedido para no modificar el original', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cómo se llama la técnica de indexar una tabla y consultar con la otra?', options: ['Un hash join', 'Un bucle doble', 'Una recursión', 'Un filtro'], answer: 'Un hash join' },
      { question: '¿Por qué se indexa antes de unir?', options: ['Por estética', 'Para que la búsqueda no sea lineal en cada fila', 'Porque Python lo exige', 'Para que el código sea más corto'], answer: 'Para que la búsqueda no sea lineal en cada fila' },
      { question: '¿Qué pasa con un pedido cuyo cliente no existe?', options: ['Da error', 'Se descarta', 'Se crea el cliente', 'Se duplica'], answer: 'Se descarta' }
    ],
    challenge: {
      title: 'Unir pedidos con clientes',
      prompt: 'Escribe una función `unir(pedidos, clientes)` que reciba dos listas de diccionarios. Cada pedido tiene la clave `"cliente_id"` y cada cliente tiene la clave `"id"` y la clave `"nombre"`. Devuelve la lista de pedidos que tienen cliente, cada uno como un diccionario nuevo con las claves del pedido más la clave `"cliente"` con el nombre del cliente. Los pedidos sin cliente existente se descartan. No modifiques los diccionarios originales.',
      starter: 'def unir(pedidos, clientes):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Construye el índice: `{c["id"]: c for c in clientes}`.',
        'Recorre los pedidos y busca `indice.get(pedido["cliente_id"])`.',
        'Copia el pedido con `dict(pedido)` antes de añadir la clave "cliente".'
      ],
      testCode: `_fn = locals().get("unir")

__TEST_RESULTS__.append({"label": "Criterio: la función unir está definida", "ok": callable(_fn), "detail": "Debes definir la función unir"})

_ok = False
_detalle = "No se pudo invocar unir"
if callable(_fn):
    try:
        _pedidos = [{"id": 1, "cliente_id": 10, "total": 5}, {"id": 2, "cliente_id": 20, "total": 9}]
        _clientes = [{"id": 10, "nombre": "Ana"}, {"id": 20, "nombre": "Luis"}]
        _r = _fn(_pedidos, _clientes)
        _ok = len(_r) == 2 and _r[0]["cliente"] == "Ana" and _r[1]["cliente"] == "Luis" and _r[0]["total"] == 5
        _detalle = "unir(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar unir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: añade el nombre del cliente a cada pedido", "ok": _ok, "detail": _detalle})

_huerfano_ok = False
_detalle_h = "No se pudo invocar unir con un cliente inexistente"
if callable(_fn):
    try:
        _r2 = _fn([{"id": 1, "cliente_id": 99}], [{"id": 10, "nombre": "Ana"}])
        _huerfano_ok = _r2 == []
        _detalle_h = "unir(...) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_h = "Error al invocar unir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: descarta los pedidos sin cliente existente", "ok": _huerfano_ok, "detail": _detalle_h})

_no_muta_ok = False
_detalle_n = "No se pudo invocar unir"
if callable(_fn):
    try:
        _pedidos3 = [{"id": 1, "cliente_id": 10}]
        _fn(_pedidos3, [{"id": 10, "nombre": "Ana"}])
        _no_muta_ok = "cliente" not in _pedidos3[0]
        _detalle_n = "el pedido original quedo como " + repr(_pedidos3[0])
    except Exception as _exc:
        _detalle_n = "Error al invocar unir: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: no modifica los diccionarios originales", "ok": _no_muta_ok, "detail": _detalle_n})

__TEST_RESULTS__.append({"label": "Restricción: el código construye un índice con una comprehension", "ok": academy_has_comprehension(_fuente), "detail": "Debes construir el índice con una comprehension"})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los pedidos con un bucle", "ok": academy_function_has_loop(_fuente, "unir"), "detail": "Debe haber un for o while dentro de unir"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: sin pedidos devuelve una lista vacía", "ok": callable(_fn) and _fn([], [{"id": 1, "nombre": "Ana"}]) == [], "detail": "Sin pedidos no hay resultado"})
`
    }
  },
  {
    id: 'B-15',
    trackId: 'B',
    levelId: 15,
    title: 'Detectar valores ausentes o inválidos',
    isExam: false,
    lesson: [
      {
        title: 'La calidad se decide antes de procesar',
        dialogo: `<p>Antes de calcular nada hay que decidir qué datos son utilizables. Un valor ausente se puede marcar de tres maneras: con <code>None</code>, con la cadena vacía, o simplemente sin la clave.</p>
<p>La diferencia entre "no hay dato" y "el dato es cero" es importante: un precio de 0 es un dato válido, un precio ausente no lo es.</p>`
      },
      {
        title: 'Distinguir ausente de cero',
        dialogo: `<p>La comprobación correcta no es <code>if not valor</code>, porque eso también descarta el cero. Es <code>if valor is None</code>.</p>`,
        codigo: 'def es_ausente(registro, clave):\n    if clave not in registro:\n        return True\n    valor = registro[clave]\n    return valor is None or (isinstance(valor, str) and valor.strip() == "")\n\ndef incompletos(registros, claves):\n    return [i for i, r in enumerate(registros) if any(es_ausente(r, c) for c in claves)]',
        tourSteps: [
          { text: 'Primero se comprueba si la clave existe', line: 2 },
          { text: 'None y cadena vacía son ausentes', line: 5 },
          { text: 'Un 0 no es ausente: el valor no es None', line: 5 },
          { text: 'any() agrupa las comprobaciones de cada registro', line: 10 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué no se debe comprobar `if not valor` para detectar un ausente?', options: ['Porque es lento', 'Porque también descarta el cero, que es un dato válido', 'Porque da error', 'Por estilo'], answer: 'Porque también descarta el cero, que es un dato válido' },
      { question: '¿Qué valores se consideran ausentes?', options: ['Solo None', 'None, la cadena vacía y la clave que no existe', 'Solo la cadena vacía', 'El cero y el None'], answer: 'None, la cadena vacía y la clave que no existe' },
      { question: '¿Qué hace any() sobre un generador?', options: ['Devuelve True si algún elemento es verdadero', 'Suma los elementos', 'Devuelve una lista', 'Nada'], answer: 'Devuelve True si algún elemento es verdadero' }
    ],
    challenge: {
      title: 'Detectar datos ausentes',
      prompt: 'Escribe una función `es_ausente(registro, clave)` que devuelva True si el dato falta o no es utilizable, y False en caso contrario. Un dato está ausente si: la clave no existe en el registro, su valor es None, o su valor es una cadena que solo tiene espacios. Una cadena vacía también es ausente. Un 0 o un False NO son ausentes.',
      starter: 'def es_ausente(registro, clave):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Primero `if clave not in registro: return True`.',
        'Después, `valor = registro[clave]` y `if valor is None: return True`.',
        'Para la cadena: `isinstance(valor, str) and valor.strip() == ""`.'
      ],
      testCode: `_fn = locals().get("es_ausente")

__TEST_RESULTS__.append({"label": "Criterio: la función es_ausente está definida", "ok": callable(_fn), "detail": "Debes definir la función es_ausente"})

_ausente_ok = False
_detalle = "No se pudo invocar es_ausente"
if callable(_fn):
    try:
        _ausente_ok = _fn({}, "nombre") is True and _fn({"nombre": None}, "nombre") is True and _fn({"nombre": "   "}, "nombre") is True and _fn({"nombre": ""}, "nombre") is True
        _detalle = "las comprobaciones de ausentes dieron " + repr([_fn({}, "nombre"), _fn({"nombre": None}, "nombre"), _fn({"nombre": "   "}, "nombre"), _fn({"nombre": ""}, "nombre")])
    except Exception as _exc:
        _detalle = "Error al invocar es_ausente: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: detecta clave ausente, None y cadena vacía", "ok": _ausente_ok, "detail": _detalle})

_presente_ok = False
_detalle_p = "No se pudo invocar es_ausente con datos validos"
if callable(_fn):
    try:
        _presente_ok = _fn({"nombre": "Ana"}, "nombre") is False and _fn({"precio": 0}, "precio") is False and _fn({"activo": False}, "activo") is False
        _detalle_p = "las comprobaciones de presentes dieron " + repr([_fn({"nombre": "Ana"}, "nombre"), _fn({"precio": 0}, "precio"), _fn({"activo": False}, "activo")])
    except Exception as _exc:
        _detalle_p = "Error al invocar es_ausente: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: un cero o un False no se consideran ausentes", "ok": _presente_ok, "detail": _detalle_p})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba la clave con in", "ok": academy_uses_calls(_fuente, ["get"]) or ("not in" in _fuente), "detail": "Debe comprobar si la clave existe antes de leerla"})

__TEST_RESULTS__.append({"label": "Restricción: el código compara con is None y no con not", "ok": ("is None" in _fuente) and ("is not None" not in _fuente), "detail": "Usa 'valor is None' para no descartar el cero"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una cadena con espacios alrededor no está ausente si tiene texto", "ok": callable(_fn) and _fn({"nombre": " Ana "}, "nombre") is False, "detail": "Solo las cadenas sin texto están ausentes"})
`
    }
  },
  {
    id: 'B-16',
    trackId: 'B',
    levelId: 16,
    title: 'Generar un reporte de texto',
    isExam: false,
    lesson: [
      {
        title: 'Un reporte es texto con formato',
        dialogo: `<p>Un reporte no es un JSON: es texto que una persona lee. La diferencia entre un reporte útil y uno que nadie entiende está en el formato: títulos, separadores y alineaciones.</p>
<p>La regla práctica: cada dato en su sitio, con separadores que no se confundan con los datos, y una suma al final.</p>`
      },
      {
        title: 'Construir el reporte por partes',
        dialogo: `<p>Un reporte se arma con listas de líneas y se une al final. Así es fácil añadir secciones y probarlas por partes.</p>`,
        codigo: 'def reporte(titulo, filas):\n    lineas = []\n    lineas.append(titulo)\n    lineas.append("=" * len(titulo))\n    for nombre, valor in filas:\n        lineas.append(f"{nombre}: {valor}")\n    total = sum(v for _, v in filas)\n    lineas.append(f"TOTAL: {total}")\n    return "\\n".join(lineas)',
        tourSteps: [
          { text: 'El título va primero y el separador del mismo tamaño', line: 3 },
          { text: 'Cada fila se formatea con una f-string', line: 5 },
          { text: 'La suma total se añade al final', line: 7 },
          { text: 'join une todas las líneas con saltos de línea', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué el separador tiene el mismo tamaño que el título?', options: ['Por casualidad', 'Para que el bloque se lea como una unidad', 'Para que ocupe menos', 'Por obligación de Python'], answer: 'Para que el bloque se lea como una unidad' },
      { question: '¿Por qué se usan f-strings para las filas?', options: ['Son más rápidas', 'Permiten meter los valores dentro del texto sin concatenar', 'Solo funcionan con números', 'Convierten a mayúsculas'], answer: 'Permiten meter los valores dentro del texto sin concatenar' },
      { question: '¿Qué hace join al final?', options: ['Une las líneas con saltos de línea', 'Las ordena', 'Las limpia', 'Las cuenta'], answer: 'Une las líneas con saltos de línea' }
    ],
    challenge: {
      title: 'Un reporte con título y total',
      prompt: 'Escribe una función `reporte(titulo, filas)` que reciba un título y una lista de pares `(nombre, valor)`, y devuelva un texto con el reporte. El formato es: primera línea el título, segunda línea un separador de "=" con la misma longitud que el título, después una línea por cada par con el formato `"nombre: valor"`, y una última línea `"TOTAL: <suma>"` con la suma de todos los valores. Las líneas se unen con saltos de línea. Si no hay filas, el total es 0 y sigue apareciendo la línea del total.',
      starter: 'def reporte(titulo, filas):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con una lista de líneas vacía y añade el título.',
        'El separador es `"=" * len(titulo)`.',
        'La suma se puede calcular con `sum(valor for _, valor in filas)`.'
      ],
      testCode: `_fn = locals().get("reporte")

__TEST_RESULTS__.append({"label": "Criterio: la función reporte está definida", "ok": callable(_fn), "detail": "Debes definir la función reporte"})

_ok = False
_detalle = "No se pudo invocar reporte"
if callable(_fn):
    try:
        _texto = _fn("Ventas", [("pan", 3), ("leche", 2)])
        _ok = _texto == "Ventas\\n======\\npan: 3\\nleche: 2\\nTOTAL: 5"
        _detalle = "reporte(...) devolvio " + repr(_texto)
    except Exception as _exc:
        _detalle = "Error al invocar reporte: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: arma el reporte con título, separador, filas y total", "ok": _ok, "detail": _detalle})

_vacias_ok = False
_detalle_v = "No se pudo invocar reporte sin filas"
if callable(_fn):
    try:
        _texto2 = _fn("Vacío", [])
        _vacias_ok = _texto2.endswith("TOTAL: 0")
        _detalle_v = "reporte(...) devolvio " + repr(_texto2)
    except Exception as _exc:
        _detalle_v = "Error al invocar reporte: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin filas el total sigue apareciendo y vale 0", "ok": _vacias_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código usa join para unir las líneas", "ok": academy_uses_calls(_fuente, ["join"]), "detail": "Debes unir las líneas con str.join"})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre las filas con un bucle", "ok": academy_function_has_loop(_fuente, "reporte"), "detail": "Debe haber un for o while dentro de reporte"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: un título vacío produce un separador vacío", "ok": callable(_fn) and _fn("", []) .split("\\n")[1] == "", "detail": "El separador debe tener la longitud del título"})

__TEST_RESULTS__.append({"label": "Caso borde: los valores negativos se suman con su signo", "ok": callable(_fn) and _fn("X", [("a", -5), ("b", 10)]).endswith("TOTAL: 5"), "detail": "La suma debe respectar los signos"})
`
    }
  },
  {
    id: 'B-17',
    trackId: 'B',
    levelId: 17,
    title: 'Formatear una tabla con anchos fijos',
    isExam: false,
    lesson: [
      {
        title: 'Las columnas se alinean con formato',
        dialogo: `<p>Una tabla se ve bien cuando cada columna ocupa el mismo ancho en todas las filas. Python lo resuelve con el especificador de formato <code>{valor:ancho}</code>, que rellena con espacios hasta el ancho pedido.</p>
<p>Si el dato es más largo que el ancho, no se recorta: se desborda. Por eso conviene calcular el ancho a partir de los datos y no fijarlo a ojo.</p>`
      },
      {
        title: 'Alinear por cálculo',
        dialogo: `<p>El patrón correcto es una primera pasada que mide el ancho de cada columna y una segunda que escribe. Así el formato se adapta al contenido real.</p>`,
        codigo: 'def tabla(cabeceras, filas):\n    anchos = [len(c) for c in cabeceras]\n    for fila in filas:\n        for i, celda in enumerate(fila):\n            anchos[i] = max(anchos[i], len(str(celda)))\n    lineas = []\n    lineas.append(" | ".join(c.ljust(anchos[i]) for i, c in enumerate(cabeceras)))\n    lineas.append("-+-".join("-" * a for a in anchos))\n    for fila in filas:\n        lineas.append(" | ".join(str(c).ljust(anchos[i]) for i, c in enumerate(fila)))\n    return "\\n".join(lineas)',
        tourSteps: [
          { text: 'Los anchos empiezan con el tamaño de las cabeceras', line: 2 },
          { text: 'Cada celda puede ensanchar su columna', line: 5 },
          { text: 'ljust rellena con espacios hasta el ancho', line: 7 },
          { text: 'El separador usa el mismo ancho que cada columna', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace ljust(10)?', options: ['Recorta a 10 caracteres', 'Rellena con espacios hasta 10 caracteres', 'Pasa a mayúsculas', 'Quita los espacios'], answer: 'Rellena con espacios hasta 10 caracteres' },
      { question: '¿Por qué se calculan los anchos con dos pasadas?', options: ['Por lentitud', 'Porque el ancho depende de todos los datos y hay que verlos antes de escribir', 'Por estilo', 'Para poder paralelizar'], answer: 'Porque el ancho depende de todos los datos y hay que verlos antes de escribir' },
      { question: '¿Qué pasa si un valor es más largo que el ancho calculado?', options: ['Se recorta', 'Se desborda y rompe la alineación', 'Da error', 'Se salta la fila'], answer: 'Se desborda y rompe la alineación' }
    ],
    challenge: {
      title: 'Una tabla alineada',
      prompt: 'Escribe una función `tabla(cabeceras, filas)` que devuelva el texto de una tabla. La primera línea son las cabeceras separadas por `" | "`. La segunda línea es un separador con `"-+-"` entre guiones del ancho de cada columna. Después va una línea por fila, también con `" | "`. Cada celda se alinea a la izquierda con espacios hasta el ancho de su columna, y el ancho de cada columna es el máximo entre la cabecera y sus celdas. Alinea con `ljust`.',
      starter: 'def tabla(cabeceras, filas):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Empieza con `anchos = [len(c) for c in cabeceras]`.',
        'Recorre las filas y actualiza con `max(anchos[i], len(str(celda)))`.',
        'Usa `str(celda).ljust(anchos[i])` para alinear cada celda.'
      ],
      testCode: `_fn = locals().get("tabla")

__TEST_RESULTS__.append({"label": "Criterio: la función tabla está definida", "ok": callable(_fn), "detail": "Debes definir la función tabla"})

_ok = False
_detalle = "No se pudo invocar tabla"
if callable(_fn):
    try:
        _texto = _fn(["id", "nombre"], [[1, "Ana"], [20, "Bea"]])
        _lineas = [_l.rstrip() for _l in _texto.split("\\n")]
        _ok = _lineas[0] == "id | nombre" and _lineas[1] == "---+-------" and _lineas[2] == "1  | Ana" and _lineas[3] == "20 | Bea"
        _detalle = "tabla(...) devolvio " + repr(_texto)
    except Exception as _exc:
        _detalle = "Error al invocar tabla: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: alinea las columnas con anchos calculados", "ok": _ok, "detail": _detalle})

__TEST_RESULTS__.append({"label": "Restricción: el código usa ljust", "ok": academy_uses_calls(_fuente, ["ljust"]), "detail": "Debes usar str.ljust para alinear"})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los datos con un bucle", "ok": academy_function_has_loop(_fuente, "tabla"), "detail": "Debe haber un for o while dentro de tabla"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: sin filas solo hay cabecera y separador", "ok": callable(_fn) and len(_fn(["a"], []).split("\\n")) == 2, "detail": "Una tabla sin filas tiene dos líneas"})

__TEST_RESULTS__.append({"label": "Caso borde: los valores numéricos se alinean como texto", "ok": callable(_fn) and _fn(["n"], [[123], [5]]).split("\\n")[2] == "123", "detail": "Los números se convierten a cadena antes de alinear"})
`
    }
  },
  {
    id: 'B-18',
    trackId: 'B',
    levelId: 18,
    title: 'Detectar anomalías en una serie',
    isExam: false,
    lesson: [
      {
        title: 'Lo raro también es un dato',
        dialogo: `<p>Una serie de datos tiene valores normales y valores que se salen. Un pico de ventas tres veces mayor que la mediana puede ser un error de tecleo o la noticia que nadie vio venir, y el análisis cambia según cuál sea.</p>
<p>La forma más simple de detectarlos es comparar con un umbral: por ejemplo, la mediana por un factor, o el límite que el negocio considera razonable.</p>`
      },
      {
        title: 'Un umbral con sentido',
        dialogo: `<p>Comparar con la mediana y no con la media es lo robusto: la mediana no se mueve cuando hay un valor extremo, así que un solo dato raro no desplaza el umbral.</p>`,
        codigo: 'import statistics\n\ndef anomalias(valores, factor=2.0):\n    utiles = [v for v in valores if isinstance(v, (int, float)) and not isinstance(v, bool)]\n    if len(utiles) < 2:\n        return []\n    mediana = statistics.median(utiles)\n    return [v for v in utiles if mediana > 0 and v > mediana * factor]',
        tourSteps: [
          { text: 'Se filtran los valores que no son números', line: 4 },
          { text: 'Con menos de dos datos no se puede decidir nada', line: 6 },
          { text: 'La mediana es el umbral, porque no se mueve', line: 7 },
          { text: 'Se devuelven los valores que superan el umbral', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Por qué se usa la mediana y no la media como umbral?', options: ['Porque es más rápida de calcular', 'Porque la media se desplaza con un valor extremo y la mediana no', 'Porque la mediana siempre es mayor', 'Por tradición'], answer: 'Porque la media se desplaza con un valor extremo y la mediana no' },
      { question: '¿Qué necesita la función para decidir?', options: ['Un solo valor', 'Al menos dos valores utilizables', 'Ninguno', 'Una lista vacía'], answer: 'Al menos dos valores utilizables' },
      { question: '¿Qué se devuelve?', options: ['Los índices', 'Los valores anómalos', 'Un número', 'Un booleano'], answer: 'Los valores anómalos' }
    ],
    challenge: {
      title: 'Valores fuera de rango',
      prompt: 'Escribe una función `anomalias(valores, minimo, maximo)` que devuelva la lista de los valores que quedan fuera del rango indicado: los menores que `minimo` o los mayores que `maximo`. Ignora los valores que no sean números. Si `minimo` es mayor que `maximo`, el rango es inválido y la función devuelve una lista vacía. Filtra con una comprensión.',
      starter: 'def anomalias(valores, minimo, maximo):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Filtra con `isinstance(v, (int, float))` y excluye los booleanos.',
        'Comprueba `if minimo > maximo: return []` al principio.',
        'La condición final es `v < minimo or v > maximo`.'
      ],
      testCode: `_fn = locals().get("anomalias")

__TEST_RESULTS__.append({"label": "Criterio: la función anomalías está definida", "ok": callable(_fn), "detail": "Debes definir la función anomalías"})

_ok = False
_detalle = "No se pudo invocar anomalias"
if callable(_fn):
    try:
        _ok = _fn([5, 50, 15, 100], 10, 20) == [5, 50, 100]
        _detalle = "anomalias(...) devolvio " + repr(_fn([5, 50, 15, 100], 10, 20))
    except Exception as _exc:
        _detalle = "Error al invocar anomalias: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: devuelve los valores fuera del rango", "ok": _ok, "detail": _detalle})

_limites_ok = False
_detalle_l = "No se pudo invocar anomalias en los limites"
if callable(_fn):
    try:
        _limites_ok = _fn([10, 20, 5, 25], 10, 20) == [5, 25]
        _detalle_l = "anomalias(...) devolvio " + repr(_fn([10, 20, 5, 25], 10, 20))
    except Exception as _exc:
        _detalle_l = "Error al invocar anomalias: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: los valores en los límites no son anómalos", "ok": _limites_ok, "detail": _detalle_l})

_invalido_ok = False
_detalle_i = "No se pudo invocar anomalias con rango invertido"
if callable(_fn):
    try:
        _invalido_ok = _fn([5, 50], 20, 10) == []
        _detalle_i = "anomalias(...) devolvio " + repr(_fn([5, 50], 20, 10))
    except Exception as _exc:
        _detalle_i = "Error al invocar anomalias: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: con mínimo mayor que máximo devuelve una lista vacía", "ok": _invalido_ok, "detail": _detalle_i})

__TEST_RESULTS__.append({"label": "Restricción: el código comprueba el rango con if", "ok": academy_function_has_if(_fuente, "anomalias"), "detail": "Debe haber un if dentro de anomalías"})

__TEST_RESULTS__.append({"label": "Restricción: el código filtra con una comprensión", "ok": academy_has_comprehension(_fuente), "detail": "Debes filtrar los valores con una comprehension"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve una lista vacía", "ok": callable(_fn) and _fn([], 1, 2) == [], "detail": "Sin datos no hay anomalías"})

__TEST_RESULTS__.append({"label": "Caso borde: los valores no numéricos se ignoran", "ok": callable(_fn) and _fn(["abc", 5, None], 1, 3) == [5], "detail": "Solo los números se comparan con el rango"})
`
    }
  },
  {
    id: 'B-19',
    trackId: 'B',
    levelId: 19,
    title: 'Un pipeline completo de datos',
    isExam: false,
    lesson: [
      {
        title: 'Las piezas encadenadas',
        dialogo: `<p>Ya tienes las piezas: leer, limpiar, agrupar, reducir, presentar. Un pipeline de datos es simplemente encadenarlas, y cada paso consume lo que el anterior produce.</p>
<p>La ventaja de que sean funciones sueltas es que puedes probar cada paso por separado y sustituir uno sin tocar los demás.</p>`
      },
      {
        title: 'El pipeline entero',
        dialogo: `<p>El patrón es siempre el mismo: una función que entra datos crudos y sale datos limpios, otra que agrupa, otra que resume y otra que presenta.</p>`,
        codigo: 'from collections import defaultdict\n\ndef pipeline(registros):\n    limpios = [r for r in registros if "importe" in r and isinstance(r["importe"], (int, float))]\n    grupos = defaultdict(list)\n    for r in limpios:\n        grupos[r.get("region", "desconocida")].append(r)\n    resumen = {}\n    for region, items in grupos.items():\n        resumen[region] = sum(item["importe"] for item in items)\n    return {"total": sum(resumen.values()), "por_region": resumen}',
        tourSteps: [
          { text: 'El primer paso filtra los registros sucios', line: 5 },
          { text: 'El segundo agrupa por región con un valor por defecto', line: 8 },
          { text: 'El tercero reduce cada grupo a su total', line: 11 },
          { text: 'El último devuelve el total general y el desglose', line: 13 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace que un pipeline sea mantenible?', options: ['Que esté todo en una función', 'Que cada paso sea una función separada y probable', 'Que use clases', 'Que tenga muchos comentarios'], answer: 'Que cada paso sea una función separada y probable' },
      { question: '¿Qué valor por defecto usa la región ausente?', options: ['None', '""', '"desconocida"', '0'], answer: '"desconocida"' },
      { question: '¿Qué devuelve el total general?', options: ['La suma de todos los totales por grupo', 'El número de registros', 'El primer grupo', 'Una lista'], answer: 'La suma de todos los totales por grupo' }
    ],
    challenge: {
      title: 'Pipeline de ventas por región',
      prompt: 'Escribe una función `pipeline(registros)` que reciba una lista de diccionarios con las claves `"importe"` y `"region"`, y devuelva un diccionario con `"total"` (la suma de todos los importes válidos) y `"por_region"` (un diccionario con el total de cada región). Descarta los registros sin importe numérico. Si un registro no tiene región, cuenta como la región `"desconocida"`. Usa `defaultdict`.',
      starter: 'from collections import defaultdict\n\n\ndef pipeline(registros):\n    # Tu codigo aqui\n    pass\n',
      hints: [
        'Filtra primero con una comprehension que compruebe el tipo del importe.',
        'Agrupa con defaultdict(list) usando `r.get("region", "desconocida")`.',
        'Reduce cada grupo con sum y calcula el total general sumando los valores.'
      ],
      testCode: `_fn = locals().get("pipeline")

__TEST_RESULTS__.append({"label": "Criterio: la función pipeline está definida", "ok": callable(_fn), "detail": "Debes definir la función pipeline"})

_ok = False
_detalle = "No se pudo invocar pipeline"
if callable(_fn):
    try:
        _r = _fn([{"importe": 10, "region": "norte"}, {"importe": 20, "region": "sur"}, {"importe": 5, "region": "norte"}, {"importe": "x", "region": "sur"}])
        _ok = _r["total"] == 35 and _r["por_region"] == {"norte": 15, "sur": 20}
        _detalle = "pipeline(...) devolvio " + repr(_r)
    except Exception as _exc:
        _detalle = "Error al invocar pipeline: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: agrupa por región y calcula el total general", "ok": _ok, "detail": _detalle})

_desconocida_ok = False
_detalle_d = "No se pudo invocar pipeline sin region"
if callable(_fn):
    try:
        _r2 = _fn([{"importe": 7}])
        _desconocida_ok = _r2["por_region"] == {"desconocida": 7}
        _detalle_d = "pipeline(...) devolvio " + repr(_r2)
    except Exception as _exc:
        _detalle_d = "Error al invocar pipeline: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: los registros sin región van a 'desconocida'", "ok": _desconocida_ok, "detail": _detalle_d})

__TEST_RESULTS__.append({"label": "Restricción: el código agrupa con defaultdict", "ok": academy_imports(_fuente, ["collections"]) and "defaultdict" in _fuente, "detail": "Debes usar defaultdict"})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los registros con un bucle", "ok": academy_function_has_loop(_fuente, "pipeline"), "detail": "Debe haber un for o while dentro de pipeline"})

__TEST_RESULTS__.append({"label": "Restricción: el código usa get con valor por defecto", "ok": ".get(" in _fuente and "desconocida" in _fuente, "detail": "Debe usar get con el valor por defecto"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve total 0 y desglose vacío", "ok": callable(_fn) and _fn([]) == {"total": 0, "por_region": {}}, "detail": "Sin datos no hay total ni desglose"})
`
    }
  },
  {
    id: 'B-20',
    trackId: 'B',
    levelId: 20,
    title: 'Examen: pipeline de ventas de punta a punta',
    isExam: true,
    lesson: [
      {
        title: 'Encargo final',
        dialogo: `<p>El informe de ventas semanal se hace a mano y llega tarde. Necesitas un proceso que coja el CSV sucio, lo limpie, lo agrupe, detecte las anomalías y produzca un reporte listo para enviar, dejando constancia de lo que ha descartado.</p>
<p>Sin pistas. El briefing completo está en el panel de reto.</p>`
      }
    ],
    quiz: [
      { question: '¿Cuál es el orden correcto del proceso?', options: ['Presentar, limpiar, agrupar', 'Limpiar, agrupar, resumir, presentar', 'Agrupar, presentar, limpiar', 'Resumir, limpiar, presentar'], answer: 'Limpiar, agrupar, resumir, presentar' },
      { question: '¿Por qué el proceso devuelve también lo descartado?', options: ['Para que el informe sea más largo', 'Para que quien lo revise sepa que se ha dejado algo fuera', 'Por obligación', 'Para recalcular después'], answer: 'Para que quien lo revise sepa que se ha dejado algo fuera' },
      { question: '¿Qué es el reporte final?', options: ['Un diccionario', 'Un texto formateado listo para leer o enviar', 'Un CSV', 'Un número'], answer: 'Un texto formateado listo para leer o enviar' }
    ],
    challenge: {
      title: 'Pipeline de ventas semanal',
      prompt: 'Implementa `procesar_ventas(registros)` que reciba una lista de diccionarios con las claves `"importe"`, `"region"` y `"producto"`.\n\nReglas:\n1. Descarta los registros cuyo `"importe"` no sea un número, y también los que no tengan `"region"`. Los descartados se cuentan.\n2. Agrupa los importes válidos por región usando `defaultdict`.\n3. Calcula el total general y el total de cada región. El total de cada región debe ser un float.\n4. Detecta las anomalías: un registro es anómalo si su importe es mayor que el doble de la media de los importes válidos de su propia región. Devuelve la lista de los índices de los registros anómalos.\n5. Devuelve un diccionario con las claves `"total"`, `"por_region"`, `"anomalias"` (la lista de índices), `"descartados"` (cuántos se descartaron) y `"reporte"` (un texto con una línea por región con el formato `"<region>: <total>"`, en el orden en que aparecen las regiones, y una última línea `"TOTAL: <total general>"`).\n\nLa función debe devolver el resultado, no imprimirlo.',
      starter: '# Tu codigo aqui\n\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/B-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/B-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `from collections import defaultdict

_fuente = __USER_SOURCE__

_fn = locals().get("procesar_ventas")

__TEST_RESULTS__.append({"label": "Criterio: la función procesar_ventas está definida", "ok": callable(_fn), "detail": "Debes definir def procesar_ventas(registros)"})

_ok = False
_detalle = "No se pudo ejecutar el caso correcto"
if callable(_fn):
    try:
        _registros = [
            {"importe": 10, "region": "norte", "producto": "pan"},
            {"importe": 20, "region": "sur", "producto": "leche"},
            {"importe": 5, "region": "norte", "producto": "queso"},
            {"importe": 100, "region": "norte", "producto": "cena"},
            {"importe": "abc", "region": "sur", "producto": "malo"},
            {"importe": 7, "producto": "sin region"},
        ]
        _res = _fn(_registros)
        _ok = (
            isinstance(_res, dict)
            and _res.get("total") == 135
            and _res.get("por_region") == {"norte": 115, "sur": 20}
            and _res.get("descartados") == 2
            and _res.get("anomalias") == [3]
            and "norte: 115" in _res.get("reporte", "")
            and "TOTAL: 135" in _res.get("reporte", "")
        )
        _detalle = "procesar_ventas(...) devolvio " + repr(_res)
    except Exception as _exc:
        _detalle = "Error en el caso correcto: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: limpia, agrupa, calcula totales y detecta anomalías", "ok": _ok, "detail": _detalle})

_vacias_ok = False
_detalle_v = "No se pudo ejecutar el caso sin registros validos"
if callable(_fn):
    try:
        _res2 = _fn([{"importe": "x", "region": "norte"}])
        _vacias_ok = _res2.get("total") == 0 and _res2.get("por_region") == {} and _res2.get("descartados") == 1 and _res2.get("anomalias") == []
        _detalle_v = "procesar_ventas(...) devolvio " + repr(_res2)
    except Exception as _exc:
        _detalle_v = "Error en el caso sin registros validos: " + str(_exc)

__TEST_RESULTS__.append({"label": "Criterio: sin registros válidos devuelve totales a cero", "ok": _vacias_ok, "detail": _detalle_v})

__TEST_RESULTS__.append({"label": "Restricción: el código recorre los registros con un bucle", "ok": academy_function_has_loop(_fuente, "procesar_ventas"), "detail": "Debe haber un for o while dentro de procesar_ventas"})

__TEST_RESULTS__.append({"label": "Restricción: el código agrupa con defaultdict", "ok": academy_imports(_fuente, ["collections"]) and "defaultdict" in _fuente, "detail": "Debes usar defaultdict para agrupar"})

__TEST_RESULTS__.append({"label": "Restricción: el código detecta anomalías comparando con la media de la región", "ok": academy_uses_calls(_fuente, ["mean"]) or ("/ len(" in _fuente) or ("sum(" in _fuente and "/ " in _fuente), "detail": "Debe calcular la media de la región para el umbral"})

__TEST_RESULTS__.append({"label": "Restricción: el código genera el reporte con un texto unido por líneas", "ok": academy_uses_calls(_fuente, ["join"]), "detail": "El reporte debe construirse uniendo líneas"})

__TEST_RESULTS__.append({"label": "Restricción: no se permite eval ni exec", "ok": len(academy_banned_calls(_fuente, ["eval", "exec"])) == 0, "detail": "El código debe ser Python de verdad"})

__TEST_RESULTS__.append({"label": "Restricción: la función devuelve el resultado en vez de imprimirlo", "ok": academy_function_has_return(_fuente, "procesar_ventas"), "detail": "procesar_ventas debe devolver un diccionario"})

__TEST_RESULTS__.append({"label": "Caso borde: una lista vacía devuelve total 0 y reporte con solo el total", "ok": callable(_fn) and _fn([])["total"] == 0 and "TOTAL: 0" in _fn([])["reporte"], "detail": "Sin registros el reporte solo lleva el total"})
`
    },
    exam: {
      scenario: 'El informe de ventas semanal se arma a mano, con hojas de cálculo y errores de copiado. El responsable de ventas pide una herramienta que reciba los registros del mes, ignore lo que no es utilizable, diga cuánto se ha dejado fuera, agrupe por región, detecte las ventas que se salen del comportamiento normal de su zona y entregue un texto listo para enviar por correo.',
      criteria: [
        'Descarta los importes no numéricos y los registros sin región, y cuenta cuántos son',
        'Agrupa los importes válidos por región con defaultdict y calcula el total de cada una',
        'Detecta como anomalía los registros que superan el doble de la media de su región',
        'Devuelve los índices de los registros anómalos y de los descartados por separado',
        'Construye el reporte con una línea por región y una última línea con el total general'
      ],
      restrictions: [
        'Recorrer los registros con un bucle, no con una comprehension que pierda el índice',
        'Agrupar con collections.defaultdict',
        'Construir el reporte uniendo líneas de texto con join',
        'No usar eval ni exec en ningún punto'
      ],
      referenceSolution: `from collections import defaultdict


def procesar_ventas(registros):
    grupos = defaultdict(list)
    total = 0.0
    descartados = 0
    anomalias = []

    for indice, registro in enumerate(registros):
        if "region" not in registro or registro["region"] is None:
            descartados += 1
            continue
        importe = registro.get("importe")
        if not isinstance(importe, (int, float)) or isinstance(importe, bool):
            descartados += 1
            continue
        grupos[registro["region"]].append((indice, importe))
        total += importe

    for region, items in grupos.items():
        media = sum(importe for _, importe in items) / len(items)
        for indice, importe in items:
            if media > 0 and importe > media * 2:
                anomalias.append(indice)

    por_region = {}
    lineas = []
    for region, items in grupos.items():
        suma = float(sum(importe for _, importe in items))
        por_region[region] = suma
        lineas.append(region + ": " + str(suma))

    anomalias.sort()
    lineas.append("TOTAL: " + str(total))

    return {
        "total": total,
        "por_region": por_region,
        "anomalias": anomalias,
        "descartados": descartados,
        "reporte": "\\n".join(lineas),
    }
`,
      trapSolution: `from collections import defaultdict


def procesar_ventas(registros):
    por_region = {}
    total = 0.0
    for registro in registros:
        importe = registro.get("importe")
        if not isinstance(importe, (int, float)):
            continue
        region = registro.get("region", "desconocida")
        por_region[region] = por_region.get(region, 0.0) + float(importe)
        total += importe

    lineas = []
    for region, suma in por_region.items():
        lineas.append(region + ": " + str(suma))
    lineas.append("TOTAL: " + str(total))

    return {
        "total": total,
        "por_region": por_region,
        "anomalias": [],
        "descartados": 0,
        "reporte": "\\n".join(lineas),
    }
`
    }
  }
];
