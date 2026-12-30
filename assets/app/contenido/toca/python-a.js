import { T, M, E, R, A, Q } from './formato.js';

// Cada ejecucion empieza en una carpeta vacia: estas lineas crean los archivos de practica.
const P = 'from pathlib import Path\n';
const archivos = (carpeta, nombres) => `${P}c = Path("${carpeta}")\nc.mkdir()\nfor n in [${nombres.map((n) => `"${n}"`).join(', ')}]:\n    (c / n).write_text("x")\n`;
const nombres = (carpeta) => `print(sorted(p.name for p in Path("${carpeta}").iterdir()))`;

export default {
  'A-01': [
    Q('`pathlib` trata las rutas como objetos, no como texto que hay que pegar a mano.', '¿Qué ventaja tiene?', ['Funciona igual en Windows, Mac y Linux', 'Hace el disco más rápido'], 0, 'Pone las barras correctas por ti.'),
    M('Con `/` se arma una ruta. Luego le preguntas sus partes.', P + 'ruta = Path("documentos") / "facturas" / "enero.txt"\nprint(ruta.name)\nprint(ruta.suffix)\nprint(ruta.parent.name)', 'Cambia el archivo a `marzo.pdf`.', ['enero.txt', 'marzo.pdf'])
  ],
  'A-02': [
    Q('Una carpeta también es un `Path`: se crea, se comprueba y se lista.', '¿Para qué sirve `exist_ok=True`?', ['Para no fallar si ya existe', 'Para borrarla antes'], 0, 'Sin eso, crear dos veces da error.'),
    E('`mkdir` crea; `exists` pregunta; `iterdir` lista.', P + 'base = Path("proyecto")\n(base / "src").mkdir(parents=True, exist_ok=True)\n' + nombres('proyecto'), 'Crea también `tests` antes del `print`.', ['exist_ok=True)\n', 'exist_ok=True)\n(base / "tests").mkdir()\n'])
  ],
  'A-03': [
    Q('`os` es la forma antigua; hace lo mismo que `pathlib` con funciones sueltas.', 'En código nuevo, ¿qué suele leerse mejor?', ['`pathlib`', '`os.path` encadenado'], 0, 'Pero hay que saber leer los dos: la IA usa ambos.'),
    M('`os.listdir` da nombres; `isfile` dice si es archivo; `getsize`, cuánto pesa.', 'import os\nwith open("nota.txt", "w") as f:\n    f.write("hola")\nfor nombre in os.listdir("."):\n    if os.path.isfile(nombre):\n        print(nombre, os.path.getsize(nombre), "bytes")', 'Escribe un texto más largo y mira el peso.', ['"hola"', '"hola, hoy aprendí algo"'])
  ],
  'A-04': [
    Q('**Relativa**: desde donde estás. **Absoluta**: desde la raíz del disco.', 'Tu programa lee `datos.txt` y lo ejecutas desde otra carpeta:', ['Lo encuentra igual', 'Puede no encontrarlo'], 1, 'La relativa depende de dónde estés.'),
    M('`getcwd` dice dónde estás; `abspath` convierte a absoluta.', 'import os\nprint("Aquí:", os.getcwd())\nprint(os.path.abspath("datos/archivo.txt"))\nprint(os.path.join("a", "b", "c.txt"))', 'Arma con `join` otra ruta.', ['"a", "b", "c.txt"', '"fotos", "2026", "1.jpg"'])
  ],
  'A-05': [
    Q('`glob` busca por patrón: `*` es «cualquier cosa».', '¿Qué encuentra `*.txt`?', ['Todo lo que termina en .txt', 'Solo un archivo llamado *'], 0, 'El asterisco es comodín.'),
    M('`glob` recorre una carpeta y filtra por patrón.', archivos('datos', ['a.txt', 'b.csv', 'c.txt', 'resumen.csv']) + 'print(sorted(p.name for p in c.glob("*.txt")))', 'Busca los `.csv`.', ['"*.txt"', '"*.csv"'])
  ],
  'A-06': [
    Q('`rglob` es `glob` que además entra en **todas** las subcarpetas.', 'Los `.log` están repartidos en subcarpetas:', ['`glob`', '`rglob`'], 1, 'La `r` es de recursivo.'),
    M('`rglob` baja por todo el árbol.', P + 'for r in ["app/a.log", "app/web/b.log", "app/web/c.txt"]:\n    p = Path(r)\n    p.parent.mkdir(parents=True, exist_ok=True)\n    p.write_text("x")\nprint(sorted(p.name for p in Path("app").glob("*.log")))', 'Sale solo uno. Cambia `glob` por `rglob`.', ['.glob(', '.rglob('])
  ],
  'A-07': [
    Q('Renombrar en lote: recorrer, armar el nombre nuevo, `rename`.', 'Antes de renombrar 500 archivos conviene…', ['Imprimir primero los nombres nuevos', 'Ejecutar y ver'], 0, 'Ensayar antes: renombrar mal cuesta deshacer.'),
    M('`stem` es el nombre sin extensión; `suffix`, la extensión.', archivos('docs', ['a.txt', 'b.txt']) + 'for f in c.glob("*.txt"):\n    f.rename(c / f"backup_{f.stem}{f.suffix}")\n' + nombres('docs'), 'Pon `_v2` al final del nombre en vez del prefijo.', ['backup_{f.stem}', '{f.stem}_v2'])
  ],
  'A-08': [
    Q('Organizar: según la extensión, a una carpeta u otra.', '¿Qué se crea antes de mover?', ['La carpeta de destino', 'Una copia del programa'], 0, 'Mover a una carpeta que no existe falla o renombra mal.'),
    M('`shutil.move` mueve; `suffix.lower()` decide a dónde.', 'import shutil\n' + archivos('desc', ['a.pdf', 'b.JPG']) + 'for f in list(c.iterdir()):\n    destino = c / f.suffix.lower().strip(".")\n    destino.mkdir(exist_ok=True)\n    shutil.move(str(f), str(destino / f.name))\n' + nombres('desc'), 'Añade un `.mp3` a la lista de archivos.', ['"b.JPG"]', '"b.JPG", "c.mp3"]'])
  ],
  'A-09': [
    Q('`copy` deja el original; `move` se lo lleva.', 'Vas a editar un archivo importante. Primero…', ['`copy` para tener respaldo', '`move` al respaldo'], 0, 'Copiar deja las dos versiones.'),
    M('Copia como respaldo; mueve para archivar.', 'import shutil\nfrom pathlib import Path\nPath("dato.txt").write_text("importante")\nshutil.copy("dato.txt", "respaldo.txt")\nprint(sorted(p.name for p in Path(".").iterdir()))', 'Cambia `copy` por `move`: desaparece el original.', ['shutil.copy', 'shutil.move'])
  ],
  'A-10': [
    Q('Prueba situacional: un caso real, con reglas. Primero se **lee entero**.', '¿Qué haces primero?', ['Escribir código', 'Anotar entradas, salidas y restricciones'], 1, 'Lo que no leíste es lo que falla en la prueba.')
  ],
  'A-11': [
    Q('`datetime` maneja fechas y horas como datos, no como texto.', 'Para saber cuántos días faltan, conviene…', ['Restar dos fechas', 'Restar dos textos'], 0, 'Las fechas saben restarse.'),
    M('Una fecha concreta se arma con año, mes y día.', 'from datetime import date\nnavidad = date(2026, 12, 25)\nprint(navidad)\nprint(navidad.year, navidad.month)', 'Pon tu cumpleaños.', ['2026, 12, 25', '2027, 3, 8'])
  ],
  'A-12': [
    Q('`timedelta` es una cantidad de tiempo que se suma o se resta.', '«Vence en 30 días» es…', ['`hoy + timedelta(days=30)`', '`hoy + 30`'], 0, 'Hay que decir 30 **de qué**.'),
    M('Sumar un plazo y contar lo que falta.', 'from datetime import date, timedelta\nhoy = date(2026, 12, 1)\nvence = hoy + timedelta(days=30)\nprint(vence)\nprint((vence - hoy).days)', 'Da 90 días de plazo.', ['days=30', 'days=90'])
  ],
  'A-13': [
    Q('`strftime` convierte fecha en texto; `strptime`, texto en fecha.', 'Llega `"15/03/2026"` de un formulario:', ['`strptime`', '`strftime`'], 0, 'La **p** es de *parse*: leer.'),
    M('Los códigos: `%d` día, `%m` mes, `%Y` año, `%H:%M` hora.', 'from datetime import datetime\nf = datetime(2026, 3, 15, 14, 30)\nprint(f.strftime("%Y-%m-%d"))\nprint(f.strftime("%H:%M"))', 'Muéstrala como día/mes/año.', ['%Y-%m-%d', '%d/%m/%Y'])
  ],
  'A-14': [
    Q('Cada archivo recuerda cuándo se modificó (`stat().st_mtime`).', '«Los de los últimos 7 días» se comparan con…', ['Ahora menos 7 días', 'El número 7'], 0, 'Se calcula el límite y se compara.'),
    M('Se convierte `st_mtime` a fecha y se compara.', 'from pathlib import Path\nfrom datetime import datetime, timedelta\nPath("hoy.txt").write_text("x")\nlimite = datetime.now() - timedelta(days=7)\nfor a in Path(".").iterdir():\n    reciente = datetime.fromtimestamp(a.stat().st_mtime) > limite\n    print(a.name, reciente)', 'Pon el límite en el futuro: `days=-1`.', ['days=7', 'days=-1'])
  ],
  'A-15': [
    Q('Una **expresión regular** describe un patrón de texto: «uno o más dígitos».', '¿Para qué sirve?', ['Encontrar cosas con cierta forma', 'Hacer cuentas'], 0, 'Fechas, correos, códigos.'),
    M('`search` busca en todo; `match`, solo al principio.', 'import re\ntexto = "Error 404 en /api"\nprint(re.search(r"\\d+", texto).group())\nprint(re.match(r"\\d+", texto))', 'Empieza el texto por el número y `match` también lo verá.', ['"Error 404 en /api"', '"404 en /api"'])
  ],
  'A-16': [
    Q('Los paréntesis **capturan** la parte que quieres sacar.', 'En `(\\d+) años`, ¿qué se captura?', ['Solo el número', 'Toda la frase'], 0, 'Lo de dentro del paréntesis.'),
    M('`(?P<nombre>…)` le pone nombre a cada parte.', 'import re\nlog = "2026-03-15 ERROR Falló"\nm = re.search(r"(?P<fecha>\\S+) (?P<nivel>\\w+) (?P<msg>.+)", log)\nprint(m.group("nivel"))', 'Pide el mensaje.', ['group("nivel")', 'group("msg")'])
  ],
  'A-17': [
    Q('Un log repite la misma forma línea tras línea: perfecto para un patrón.', 'Para sacar **todas** las IPs:', ['`re.findall`', '`re.search`'], 0, '`search` se queda con la primera.'),
    M('`findall` devuelve todas las coincidencias.', 'import re\nlog = "10:00 INFO 192.168.1.1 200\\n10:01 ERROR 192.168.1.5 401"\nprint(re.findall(r"\\d+\\.\\d+\\.\\d+\\.\\d+", log))', 'Busca los niveles: el patrón `INFO|ERROR`.', ['r"\\d+\\.\\d+\\.\\d+\\.\\d+"', 'r"INFO|ERROR"'])
  ],
  'A-18': [
    Q('Si un archivo de 100 está roto, los otros 99 no tienen la culpa.', '¿Dónde va el `try`?', ['Alrededor de todo el bucle', 'Dentro, por cada archivo'], 1, 'Así uno falla y los demás siguen.'),
    A('Se atrapa **por archivo** y se anota el que falló.', 'import json\nfuentes = {"a": "{}", "b": "roto", "c": "[1]"}\nfallos = []\nfor nombre, texto in fuentes.items():\n    json.loads(texto)\n    print("ok", nombre)\nprint("fallos:", fallos)', 'Envuelve las dos líneas del bucle en `try` y, en `except ValueError:`, haz `fallos.append(nombre)`.', ['    json.loads(texto)\n    print("ok", nombre)', '    try:\n        json.loads(texto)\n        print("ok", nombre)\n    except ValueError:\n        fallos.append(nombre)'])
  ],
  'A-19': [
    Q('`with open` abre, deja trabajar y **cierra solo**.', 'Modo `"a"` sirve para…', ['Añadir al final', 'Borrar y escribir'], 0, 'La **a** es de *append*.'),
    M('Se lee línea por línea, sin cargar todo de golpe.', 'with open("e.txt", "w", encoding="utf-8") as f:\n    f.write("uno\\ndos\\n")\nwith open("e.txt", encoding="utf-8") as f:\n    for n, linea in enumerate(f, 1):\n        print(n, linea.rstrip())', 'Añade una tercera línea al escribir.', ['dos\\n"', 'dos\\ntres\\n"'])
  ],
  'A-20': [
    Q('Última prueba de la ruta: junta rutas, patrones y errores.', '¿Cómo la atacas?', ['Por pasos, probando cada uno', 'Todo de corrido y al final pruebo'], 0, 'Cada paso probado es un sitio menos donde buscar.')
  ]
};
