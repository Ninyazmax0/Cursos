/**
 * Ruta P · Proyectos de verdad: cinco programas pequeños que sirven fuera de la academia.
 * Cada uno trae un escenario (una carpeta de práctica vista antes y después) y la
 * forma de llevárselo a la computadora.
 * @module curso/tracks/proyectos
 */

// String.raw: el código Python se escribe tal cual, con sus "\n" intactos.
const py = String.raw;

// Cada reto corre sobre una carpeta propia que se crea y se borra en la misma prueba.
const zona = (nombre) => py`
import shutil as _sh
from pathlib import Path as _P
_b = _P("${nombre}")
_sh.rmtree(_b, ignore_errors=True)
_b.mkdir()
def _es(etiqueta, ok, detalle=""):
    __TEST_RESULTS__.append({"label": etiqueta, "ok": bool(ok), "detail": detalle})
`;

export const TRACK_P_LEVELS = [
  // ------------------------------------------------------------------ 1
  {
    id: 'P-01',
    title: 'Ordena tus descargas',
    lesson: [
      {
        title: 'El problema, en palabras',
        voz: 'Antes del código, el plan: mirar cada archivo, decidir a dónde va y llevarlo. Si sabes decirlo, sabes pedirlo y revisarlo.',
        dialogo: '<p>Tu carpeta de descargas es un cajón donde cae todo. Vamos a escribir el programa que la ordena.</p><p>El plan cabe en tres líneas: <b>mira</b> cada archivo, <b>decide</b> su carpeta por la extensión y <b>muévelo</b>.</p>',
        diagrama: {
          antes: { etiqueta: 'Antes', codigo: 'descargas/\n  foto.JPG\n  tarea.pdf\n  cancion.mp3' },
          despues: { etiqueta: 'Después', codigo: 'descargas/\n  imagenes/foto.JPG\n  documentos/tarea.pdf\n  musica/cancion.mp3' }
        }
      },
      {
        title: 'La extensión manda',
        voz: 'Fíjate en el último: un archivo puede no tener extensión. Tu programa tiene que saber qué hacer con ese también.',
        dialogo: '<p><code>Path(nombre).suffix</code> te da la extensión, con su punto. Las cámaras suelen escribirla en mayúsculas, así que conviene pasarla a minúsculas antes de comparar.</p>',
        codigo: 'from pathlib import Path\n\nfor nombre in ["foto.JPG", "tarea.pdf", "LEEME"]:\n    archivo = Path(nombre)\n    print(nombre, "->", repr(archivo.suffix.lower()))',
        tourSteps: [
          { text: 'Path envuelve el nombre: no hace falta que el archivo exista', line: 4 },
          { text: 'suffix es la extensión y lower() la iguala', line: 5 }
        ],
        clave: '«.JPG» y «.jpg» son distintas para Python hasta que tú digas lo contrario.'
      },
      {
        title: 'Mover sin perder nada',
        voz: 'Mover archivos sí tiene consecuencias. Por eso primero se ensaya aquí, después con copias, y al final en serio.',
        dialogo: '<p>Para mover se usa <code>archivo.rename(destino)</code>, y la carpeta tiene que existir antes: <code>mkdir(exist_ok=True)</code>.</p><p><b>Cuidado:</b> si en el destino ya hay un archivo con ese nombre, en algunos sistemas se sobrescribe sin avisar. Un programa serio pregunta con <code>exists()</code> antes de mover.</p>',
        codigo: 'from pathlib import Path\n\ndestino = Path("imagenes") / "foto.jpg"\nprint(destino.parent)\nprint(destino.name)\nprint(destino.suffix)',
        tourSteps: [
          { text: 'El operador / une carpeta y archivo', line: 3 },
          { text: 'parent es la carpeta; name, el archivo', line: 4 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve Path("Foto.JPG").suffix.lower()?', options: ['.jpg', 'jpg', 'Foto', 'foto.jpg'], answer: '.jpg' },
      { question: '¿Para qué sirve mkdir(exist_ok=True)?', options: ['Para no fallar si la carpeta ya existe', 'Para borrar la carpeta que había antes', 'Para mover los archivos a su carpeta', 'Para saber si la carpeta está vacía'], answer: 'Para no fallar si la carpeta ya existe' },
      { question: 'Ya hay un archivo con ese nombre en el destino. ¿Qué puede pasar?', options: ['Se puede perder uno de los dos', 'Python junta los dos en uno', 'Siempre se guarda otra copia', 'Nunca pasa nada'], answer: 'Se puede perder uno de los dos' },
      { question: '¿Por qué se pregunta is_file() antes de mover?', options: ['Para no mover también las carpetas', 'Para que los archivos pesen menos', 'Para cambiarles la extensión', 'Para abrirlos uno por uno'], answer: 'Para no mover también las carpetas' },
      { question: 'Una IA te da un script que mueve archivos. ¿Qué haces primero?', options: ['Probarlo con copias', 'Ejecutarlo en tu carpeta real', 'Borrar los originales', 'Ejecutarlo dos veces'], answer: 'Probarlo con copias' }
    ],
    challenge: {
      title: 'Tu organizador de descargas',
      prompt: 'Escribe ordenar(carpeta): mueve cada archivo a una subcarpeta según su extensión. .jpg y .png van a "imagenes"; .pdf y .txt a "documentos"; .mp3 a "musica"; todo lo demás a "otros". No importa si la extensión viene en mayúsculas. Las carpetas que ya existan no se tocan. Devuelve cuántos archivos moviste.',
      starter: 'from pathlib import Path\n\nDESTINOS = {\n    ".jpg": "imagenes", ".png": "imagenes",\n    ".pdf": "documentos", ".txt": "documentos",\n    ".mp3": "musica",\n}\n\ndef ordenar(carpeta):\n    movidos = 0\n    for archivo in list(carpeta.iterdir()):\n        pass  # salta lo que no sea archivo, elige carpeta, créala y mueve\n    return movidos\n',
      hints: [
        'archivo.is_file() te dice si es un archivo y no una carpeta.',
        'DESTINOS.get(archivo.suffix.lower(), "otros") elige la carpeta, incluso para extensiones raras.',
        'destino = carpeta / nombre; destino.mkdir(exist_ok=True); archivo.rename(destino / archivo.name)'
      ],
      testCode: zona('_p01') + py`
_f = locals().get("ordenar")
for _n in ["foto.JPG", "dibujo.png", "tarea.pdf", "notas.txt", "cancion.mp3", "instalador.exe", "LEEME"]:
    (_b / _n).write_text(_n, encoding="utf-8")
(_b / "viejo").mkdir()
(_b / "viejo" / "guardado.txt").write_text("viejo", encoding="utf-8")
_r = _f(_b) if callable(_f) else None
def _hay(*ruta):
    return _b.joinpath(*ruta).is_file()
_es("Las imágenes quedan en imagenes, aunque la extensión esté en mayúsculas", _hay("imagenes", "foto.JPG") and _hay("imagenes", "dibujo.png"), "Compara la extensión en minúsculas.")
_es("Documentos y música llegan a su carpeta", _hay("documentos", "tarea.pdf") and _hay("documentos", "notas.txt") and _hay("musica", "cancion.mp3"))
_es("Lo desconocido y lo que no tiene extensión va a otros", _hay("otros", "instalador.exe") and _hay("otros", "LEEME"))
_es("La carpeta que ya existía se queda como estaba", _hay("viejo", "guardado.txt") and not (_b / "otros" / "viejo").exists(), "Solo se mueven archivos.")
_es("Devuelve cuántos archivos movió (7)", _r == 7, "Devolvió " + repr(_r))
_es("No se perdió ningún archivo", sum(1 for p in _b.rglob("*") if p.is_file()) == 8)
_sh.rmtree(_b, ignore_errors=True)
`
    },
    escena: {
      carpeta: 'descargas',
      texto: 'Una carpeta de descargas como las de verdad: fotos, tareas, música y algo sin nombre claro.',
      preparar: py`
from pathlib import Path
b = Path("descargas")
b.mkdir()
for nombre, texto in {"foto_playa.JPG": "foto uno", "meme.png": "foto dos", "tarea_historia.pdf": "pdf", "apuntes.txt": "El viernes hay examen: repasar bucles.", "cancion.mp3": "audio", "instalador.exe": "programa", "LEEME": "sin extension"}.items():
    (b / nombre).write_text(texto, encoding="utf-8")
`,
      demo: 'from pathlib import Path\nordenar(Path("descargas"))'
    },
    llevar: {
      archivo: 'ordenar_descargas.py',
      arranque: '# Cambia esta ruta solo cuando hayas probado con copias.\nCARPETA = Path("prueba")\n\nif __name__ == "__main__":\n    if not CARPETA.is_dir():\n        raise SystemExit("Crea la carpeta \'prueba\' junto a este archivo y mete copias dentro.")\n    print("Archivos movidos:", ordenar(CARPETA))',
      pasos: ['Guarda el archivo en una carpeta nueva.', 'Al lado, crea una carpeta llamada prueba y mete copias de algunos archivos.', 'Abre una terminal ahí y escribe: python ordenar_descargas.py']
    }
  },

  // ------------------------------------------------------------------ 2
  {
    id: 'P-02',
    title: 'Tus gastos del mes',
    lesson: [
      {
        title: 'Una tabla en un texto',
        voz: 'Un CSV es una tabla escrita con comas. Ábrelo con cualquier editor y lo verás: no hay magia.',
        dialogo: '<p>Un archivo <code>.csv</code> guarda una tabla: la primera línea son los nombres de las columnas y cada línea siguiente es una fila.</p><p><code>csv.DictReader</code> te entrega cada fila como un diccionario.</p>',
        codigo: 'import csv\nimport io\n\ntexto = "categoria,monto\\ncomida,2.50\\ntransporte,0.75"\nfor fila in csv.DictReader(io.StringIO(texto)):\n    print(fila["categoria"], fila["monto"])',
        tourSteps: [
          { text: 'StringIO hace que un texto se lea como si fuera un archivo', line: 5 },
          { text: 'Cada fila se consulta por el nombre de su columna', line: 6 }
        ]
      },
      {
        title: 'Todo llega como texto',
        voz: 'Adivina antes de mirar qué imprime la primera. Es el fallo más repetido al pedirle a una IA que sume un archivo.',
        dialogo: '<p>Lo que sale de un archivo son letras, aunque parezcan números. Sumar dos textos los pega, no los suma.</p>',
        codigo: 'a = "2.50"\nb = "0.75"\nprint(a + b)\nprint(float(a) + float(b))',
        tourSteps: [
          { text: 'Con textos, + pega uno detrás de otro', line: 3 },
          { text: 'float() los vuelve números y ahora sí se suman', line: 4 }
        ],
        clave: 'Convierte primero, suma después.'
      },
      {
        title: 'Un total por categoría',
        voz: 'Este truco de get con cero vas a verlo mil veces. Si lo entiendes aquí, ya no te engaña nadie con él.',
        dialogo: '<p>Un diccionario lleva la cuenta: cada categoría es una llave y su total, el valor. <code>get(categoria, 0)</code> da 0 la primera vez.</p>',
        codigo: 'totales = {}\nfor categoria, monto in [("comida", 2.5), ("bus", 0.75), ("comida", 1.0)]:\n    totales[categoria] = totales.get(categoria, 0) + monto\nprint(totales)',
        tourSteps: [
          { text: 'Empieza vacío', line: 1 },
          { text: 'Lo que había (o cero) más lo nuevo', line: 3 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cómo entrega csv.DictReader cada fila?', options: ['Como un diccionario por columnas', 'Como una sola cadena con comas', 'Como la suma de sus números', 'Como una lista de archivos'], answer: 'Como un diccionario por columnas' },
      { question: '¿Cuánto es "2" + "3" en Python?', options: ['"23"', '5', '"5"', 'Un error'], answer: '"23"' },
      { question: '¿Para qué sirve totales.get(categoria, 0)?', options: ['Da 0 si la categoría aún no está', 'Borra la categoría si ya existe', 'Convierte el texto en número', 'Ordena el diccionario entero'], answer: 'Da 0 si la categoría aún no está' },
      { question: 'Un CSV con tildes se abre mejor indicando…', options: ['encoding="utf-8"', 'mode="tildes"', 'type="csv"', 'lang="es"'], answer: 'encoding="utf-8"' },
      { question: '¿Qué hace abrir un archivo con "w"?', options: ['Borra lo que tenía y escribe', 'Agrega al final sin borrar', 'Solo permite leerlo', 'Hace una copia antes'], answer: 'Borra lo que tenía y escribe' }
    ],
    challenge: {
      title: 'El reporte de tu dinero',
      prompt: 'Escribe resumir(carpeta): lee carpeta/"gastos.csv" (columnas fecha,categoria,monto), devuelve un diccionario {categoria: total} y escribe carpeta/"reporte.txt" con una línea por categoría, así "comida: 4.00", de la que más gastaste a la que menos, y una última línea "total: 0.00". No toques gastos.csv.',
      starter: 'import csv\nfrom pathlib import Path\n\ndef resumir(carpeta):\n    totales = {}\n    with open(carpeta / "gastos.csv", encoding="utf-8", newline="") as archivo:\n        for fila in csv.DictReader(archivo):\n            pass  # suma fila["monto"] a su categoría (ojo: es texto)\n    # escribe carpeta / "reporte.txt"\n    return totales\n',
      hints: [
        'float(fila["monto"]) convierte el texto en número.',
        'sorted(totales, key=totales.get, reverse=True) da las categorías de mayor a menor.',
        'f"{nombre}: {monto:.2f}" deja siempre dos decimales; junta las líneas con "\\n".join(lineas).'
      ],
      testCode: zona('_p02') + py`
_f = locals().get("resumir")
_datos = "fecha,categoria,monto\n2026-12-01,comida,2.50\n2026-12-02,transporte,0.75\n2026-12-03,comida,1.50\n2026-12-04,diversión,9.00\n"
(_b / "gastos.csv").write_text(_datos, encoding="utf-8")
_r = _f(_b) if callable(_f) else None
_rep = (_b / "reporte.txt").read_text(encoding="utf-8").strip().split("\n") if (_b / "reporte.txt").is_file() else []
_es("Devuelve el total de cada categoría", _r == {"comida": 4.0, "transporte": 0.75, "diversión": 9.0}, "Devolvió " + repr(_r))
_es("Escribe reporte.txt", _rep)
_es("Las categorías van de mayor a menor, con dos decimales", _rep[:3] == ["diversión: 9.00", "comida: 4.00", "transporte: 0.75"], "Salió " + repr(_rep[:3]))
_es("La última línea es el total", _rep[-1:] == ["total: 13.75"])
_es("Tus datos originales siguen intactos", (_b / "gastos.csv").read_text(encoding="utf-8") == _datos)
_sh.rmtree(_b, ignore_errors=True)
`
    },
    escena: {
      carpeta: 'finanzas',
      texto: 'Una semana de gastos anotados. Después de tu programa debería haber un reporte, y los datos intactos.',
      preparar: py`
from pathlib import Path
b = Path("finanzas")
b.mkdir()
(b / "gastos.csv").write_text("fecha,categoria,monto\n2026-12-01,comida,2.50\n2026-12-02,bus,0.75\n2026-12-03,comida,3.00\n2026-12-04,juegos,9.99\n2026-12-05,bus,0.75\n2026-12-06,útiles,4.25\n", encoding="utf-8")
`,
      demo: 'from pathlib import Path\nresumir(Path("finanzas"))'
    },
    llevar: {
      archivo: 'gastos_del_mes.py',
      arranque: 'CARPETA = Path("prueba")\n\nif __name__ == "__main__":\n    if not (CARPETA / "gastos.csv").is_file():\n        raise SystemExit("Pon tu archivo gastos.csv dentro de la carpeta \'prueba\'.")\n    resumir(CARPETA)\n    print((CARPETA / "reporte.txt").read_text(encoding="utf-8"))',
      pasos: ['Crea la carpeta prueba y dentro un gastos.csv con las columnas fecha,categoria,monto.', 'Anota tus gastos de una semana, uno por línea.', 'Escribe en la terminal: python gastos_del_mes.py']
    }
  },

  // ------------------------------------------------------------------ 3
  {
    id: 'P-03',
    title: 'Cazador de duplicados',
    lesson: [
      {
        title: 'Mismo nombre no es mismo archivo',
        voz: 'Dos archivos son el mismo por lo que llevan dentro. El nombre y el tamaño engañan.',
        dialogo: '<p>La misma foto se descarga tres veces y queda con tres nombres. Para reconocerla hay que mirar <b>lo que lleva dentro</b>.</p><p>Recorres los archivos, recuerdas lo que ya viste y, cuando algo se repite, lo apartas.</p>',
        codigo: 'vistos = {}\nfor nombre, contenido in [("a.txt", "sol"), ("b.txt", "mar"), ("c.txt", "sol")]:\n    if contenido in vistos:\n        print(nombre, "repite a", vistos[contenido])\n    else:\n        vistos[contenido] = nombre',
        tourSteps: [
          { text: 'vistos recuerda cada contenido y quién lo trajo primero', line: 1 },
          { text: 'Si ya estaba, es una copia', line: 3 }
        ]
      },
      {
        title: 'La huella de un archivo',
        voz: 'Una huella sha256 es un resumen larguísimo del contenido. Cambia una sola letra y sale otra completamente distinta.',
        dialogo: '<p>Comparar archivos enormes letra por letra es lento. <code>hashlib.sha256</code> convierte el contenido en una <b>huella</b> corta: mismo contenido, misma huella.</p>',
        codigo: 'import hashlib\n\nfor palabra in ["hola", "hola", "Hola"]:\n    print(hashlib.sha256(palabra.encode()).hexdigest()[:12])',
        tourSteps: [
          { text: 'encode() convierte el texto en bytes', line: 4 },
          { text: 'hexdigest() entrega la huella como texto', line: 4 }
        ],
        clave: 'Para un archivo: sha256(archivo.read_bytes()).'
      },
      {
        title: 'Apartar, no borrar',
        voz: 'Cuando dudes entre borrar y mover, mueve. Borrar de verdad no tiene botón de deshacer.',
        dialogo: '<p>Un programa que borra y se equivoca no tiene vuelta atrás. El tuyo moverá las copias a una carpeta <code>duplicados</code>, y tú decides después.</p>',
        diagrama: {
          antes: { etiqueta: 'Antes', codigo: 'fotos/\n  playa.jpg\n  playa_copia.jpg' },
          despues: { etiqueta: 'Después', codigo: 'fotos/\n  playa.jpg\n  duplicados/playa_copia.jpg' }
        }
      }
    ],
    quiz: [
      { question: '¿Cuándo dan dos archivos la misma huella sha256?', options: ['Cuando su contenido es idéntico', 'Cuando se llaman igual', 'Cuando pesan parecido', 'Cuando están en la misma carpeta'], answer: 'Cuando su contenido es idéntico' },
      { question: '¿Por qué apartar las copias en vez de borrarlas?', options: ['Porque se puede deshacer', 'Porque ocupan menos así', 'Porque Python no sabe borrar', 'Porque es más rápido'], answer: 'Porque se puede deshacer' },
      { question: '¿Qué guarda el diccionario vistos?', options: ['Cada huella y quién la trajo primero', 'Todos los archivos que se borraron', 'El tamaño total de la carpeta', 'Las extensiones que encontró'], answer: 'Cada huella y quién la trajo primero' },
      { question: 'Dos fotos pesan exactamente lo mismo. ¿Son iguales?', options: ['No necesariamente', 'Sí, siempre', 'Solo si son .jpg', 'Solo en Windows'], answer: 'No necesariamente' },
      { question: '¿Qué hace archivo.read_bytes()?', options: ['Lee el contenido tal cual está', 'Cuenta cuántos archivos hay', 'Borra lo que tenía dentro', 'Le cambia la codificación'], answer: 'Lee el contenido tal cual está' }
    ],
    challenge: {
      title: 'Aparta las copias',
      prompt: 'Escribe apartar_duplicados(carpeta): recorre los archivos en orden alfabético. El primero de cada contenido se queda; las copias se mueven a carpeta/"duplicados". Devuelve la lista con los nombres apartados, en orden. No se borra nada.',
      starter: 'import hashlib\nfrom pathlib import Path\n\ndef huella(archivo):\n    return hashlib.sha256(archivo.read_bytes()).hexdigest()\n\ndef apartar_duplicados(carpeta):\n    vistos = {}\n    apartados = []\n    for archivo in sorted(carpeta.iterdir()):\n        if not archivo.is_file():\n            continue\n        # ¿ya viste esta huella? entonces apártalo; si no, recuérdala\n    return apartados\n',
      hints: [
        'h = huella(archivo) y luego: if h in vistos:',
        'destino = carpeta / "duplicados"; destino.mkdir(exist_ok=True)',
        'archivo.rename(destino / archivo.name) y apartados.append(archivo.name)'
      ],
      testCode: zona('_p03') + py`
_f = locals().get("apartar_duplicados")
for _n, _t in [("a.txt", "uno"), ("b.txt", "dos"), ("c.txt", "uno"), ("d.txt", "uno"), ("e.txt", "Uno")]:
    (_b / _n).write_text(_t, encoding="utf-8")
_r = _f(_b) if callable(_f) else None
_es("Devuelve los nombres apartados, en orden", _r == ["c.txt", "d.txt"], "Devolvió " + repr(_r))
_es("El primero de cada contenido se queda", all((_b / n).is_file() for n in ["a.txt", "b.txt", "e.txt"]))
_es("Las copias están en duplicados", (_b / "duplicados" / "c.txt").is_file() and (_b / "duplicados" / "d.txt").is_file())
_es("No se borró nada", sum(1 for p in _b.rglob("*") if p.is_file()) == 5)
_otra = _f(_b) if callable(_f) else None
_es("La segunda pasada no encuentra nada nuevo", _otra == [], "Devolvió " + repr(_otra))
_sh.rmtree(_b, ignore_errors=True)
`
    },
    escena: {
      carpeta: 'fotos',
      texto: 'Cinco fotos, y algunas están repetidas con otro nombre.',
      preparar: py`
from pathlib import Path
b = Path("fotos")
b.mkdir()
for nombre, contenido in {"IMG_001.jpg": "playa", "IMG_001_copia.jpg": "playa", "IMG_002.jpg": "perro", "cumple.jpg": "pastel", "perro_reenviado.jpg": "perro"}.items():
    (b / nombre).write_text(contenido, encoding="utf-8")
`,
      demo: 'from pathlib import Path\napartar_duplicados(Path("fotos"))'
    },
    llevar: {
      archivo: 'apartar_duplicados.py',
      arranque: 'CARPETA = Path("prueba")\n\nif __name__ == "__main__":\n    if not CARPETA.is_dir():\n        raise SystemExit("Crea la carpeta \'prueba\' junto a este archivo y mete copias dentro.")\n    print("Apartados:", apartar_duplicados(CARPETA))',
      pasos: ['Guarda el archivo en una carpeta nueva.', 'Al lado, crea la carpeta prueba y copia ahí algunas fotos, repitiendo un par con otro nombre.', 'Escribe en la terminal: python apartar_duplicados.py']
    }
  },

  // ------------------------------------------------------------------ 4
  {
    id: 'P-04',
    title: 'Un diario que se puede buscar',
    lesson: [
      {
        title: 'Guardar para mañana',
        voz: 'Lo que vive en variables desaparece al cerrar. Lo que quieras conservar tiene que ir a un archivo.',
        dialogo: '<p>JSON es un formato de texto para guardar listas y diccionarios. <code>dumps</code> los convierte en texto y <code>loads</code> los recupera.</p>',
        codigo: 'import json\n\nentradas = [{"fecha": "2026-12-01", "texto": "Hoy entendí los bucles"}]\nguardado = json.dumps(entradas, ensure_ascii=False)\nprint(guardado)\nprint(len(json.loads(guardado)))',
        tourSteps: [
          { text: 'Una lista de diccionarios: una entrada cada uno', line: 3 },
          { text: 'ensure_ascii=False deja las tildes legibles', line: 4 },
          { text: 'loads devuelve otra vez la lista', line: 6 }
        ]
      },
      {
        title: 'Buscar sin que importen las mayúsculas',
        voz: 'Si tu buscador no encuentra algo que sabes que escribiste, casi siempre es esto.',
        dialogo: '<p><code>in</code> distingue mayúsculas. Para buscar como una persona, baja a minúsculas los dos lados.</p>',
        codigo: 'texto = "Hoy Entendí los BUCLES"\nprint("bucles" in texto)\nprint("bucles" in texto.lower())',
        tourSteps: [
          { text: 'Tal cual, no lo encuentra', line: 2 },
          { text: 'En minúsculas, sí', line: 3 }
        ]
      },
      {
        title: 'La primera vez no hay archivo',
        voz: 'Pregúntate siempre qué pasa la primera vez y qué pasa la segunda. Ahí viven los errores que una demo no enseña.',
        dialogo: '<p>El primer día el diario no existe: leerlo falla. Y si escribes sin leer antes, borras lo anterior. El orden es <b>leer, agregar, guardar todo</b>.</p>'
      }
    ],
    quiz: [
      { question: '¿Qué hace json.dumps?', options: ['Convierte datos de Python en texto', 'Borra el archivo que se le indique', 'Busca una palabra dentro de una lista', 'Ordena una lista de menor a mayor'], answer: 'Convierte datos de Python en texto' },
      { question: '¿Por qué preguntar exists() antes de leer el diario?', options: ['La primera vez todavía no existe', 'Para que se lea más rápido', 'Para borrar lo anterior', 'Porque JSON lo exige'], answer: 'La primera vez todavía no existe' },
      { question: '"Bucles" in "los bucles" devuelve…', options: ['False', 'True', '0', 'Un error'], answer: 'False' },
      { question: 'Escribes el diario con "w" sin leer antes lo que había. ¿Qué pasa?', options: ['Pierdes las entradas anteriores', 'La nueva se agrega al final', 'Python te pregunta qué hacer', 'Se crea un segundo diario'], answer: 'Pierdes las entradas anteriores' },
      { question: '¿Para qué es ensure_ascii=False?', options: ['Para guardar las tildes legibles', 'Para que el archivo pese cero', 'Para ponerle clave al diario', 'Para quitar todas las tildes'], answer: 'Para guardar las tildes legibles' }
    ],
    challenge: {
      title: 'Anota y encuentra',
      prompt: 'El diario vive en carpeta/"diario.json". Escribe anotar(carpeta, fecha, texto), que agrega {"fecha", "texto"} sin perder lo anterior, y buscar(carpeta, palabra), que devuelve la lista de textos que la contienen (sin distinguir mayúsculas), en el orden en que se escribieron. Si todavía no hay diario, buscar devuelve [].',
      starter: 'import json\nfrom pathlib import Path\n\ndef cargar(carpeta):\n    archivo = carpeta / "diario.json"\n    # si todavía no existe, no hay entradas\n    return json.loads(archivo.read_text(encoding="utf-8"))\n\ndef anotar(carpeta, fecha, texto):\n    entradas = cargar(carpeta)\n    # agrega la nueva y guarda TODAS\n\ndef buscar(carpeta, palabra):\n    return []  # los textos que contengan la palabra\n',
      hints: [
        'if not archivo.exists(): return []',
        'entradas.append({"fecha": fecha, "texto": texto}) y después write_text(json.dumps(entradas, ensure_ascii=False, indent=2), encoding="utf-8")',
        'Compara en minúsculas los dos lados: palabra.lower() in e["texto"].lower()'
      ],
      testCode: zona('_p04') + py`
import json as _json
_a = locals().get("anotar")
_q = locals().get("buscar")
_listo = callable(_a) and callable(_q)
_vacio = _q(_b, "bucle") if _listo else None
_es("Sin diario todavía, buscar devuelve []", _vacio == [], "Devolvió " + repr(_vacio))
if _listo:
    _a(_b, "2026-12-01", "Hoy entendí los Bucles")
    _a(_b, "2026-12-02", "Partido de fútbol")
    _a(_b, "2026-12-03", "Otro bucle infinito, ya sé por qué")
_d = _json.loads((_b / "diario.json").read_text(encoding="utf-8")) if (_b / "diario.json").is_file() else []
_es("Guarda las tres entradas", [e.get("fecha") for e in _d] == ["2026-12-01", "2026-12-02", "2026-12-03"], "Cada anotación debe conservar las anteriores.")
_r = _q(_b, "bucle") if _listo else None
_es("Encuentra la palabra aunque cambien las mayúsculas", _r == ["Hoy entendí los Bucles", "Otro bucle infinito, ya sé por qué"], "Devolvió " + repr(_r))
_es("Buscar en mayúsculas da lo mismo", _listo and _q(_b, "BUCLE") == _r and _r != [])
_es("Si no está, devuelve []", _listo and _q(_b, "dragón") == [])
_sh.rmtree(_b, ignore_errors=True)
`
    },
    escena: {
      carpeta: 'diario',
      texto: 'Un diario con dos entradas. Tu programa anotará una más: abre el archivo y comprueba que las viejas siguen.',
      preparar: py`
from pathlib import Path
import json
b = Path("diario")
b.mkdir()
(b / "diario.json").write_text(json.dumps([{"fecha": "2026-12-01", "texto": "Hoy entendí los bucles"}, {"fecha": "2026-12-02", "texto": "Partido de fútbol"}], ensure_ascii=False, indent=2), encoding="utf-8")
`,
      demo: 'from pathlib import Path\nanotar(Path("diario"), "2026-12-03", "Arreglé mi primer bucle infinito")\nprint(buscar(Path("diario"), "bucle"))'
    },
    llevar: {
      archivo: 'mi_diario.py',
      arranque: 'from datetime import date\n\nCARPETA = Path("prueba")\n\nif __name__ == "__main__":\n    CARPETA.mkdir(exist_ok=True)\n    texto = input("¿Qué entendiste hoy? ")\n    if texto:\n        anotar(CARPETA, date.today().isoformat(), texto)\n    for linea in buscar(CARPETA, input("Buscar: ")):\n        print("-", linea)',
      pasos: ['Guarda el archivo en una carpeta nueva.', 'Escribe en la terminal: python mi_diario.py', 'Úsalo tres días seguidos y busca algo que anotaste el primero.']
    }
  },

  // ------------------------------------------------------------------ 5
  {
    id: 'P-05',
    title: 'Copia de seguridad que sí sirve',
    lesson: [
      {
        title: 'Copiar solo lo que cambió',
        voz: 'Un respaldo que tarda una hora no se hace nunca. Uno que copia solo lo nuevo, sí.',
        dialogo: '<p>Una copia <b>incremental</b> no vuelve a copiar todo: solo lo nuevo y lo que cambió desde la última vez.</p>',
        diagrama: {
          antes: { etiqueta: 'Antes', codigo: 'tareas/    a (v2)  b  c\nrespaldo/  a (v1)  b' },
          despues: { etiqueta: 'Después', codigo: 'tareas/    a (v2)  b  c\nrespaldo/  a (v2)  b  c' }
        }
      },
      {
        title: 'Falta o es distinto',
        voz: 'Son dos preguntas, no una. Si solo preguntas «¿existe?», tu respaldo se queda viejo sin avisarte.',
        dialogo: '<p>Hay que copiar un archivo si <b>no está</b> en la copia, o si está pero <b>dice otra cosa</b>.</p>',
        codigo: 'original = {"a.txt": "v2", "b.txt": "v1", "c.txt": "v1"}\ncopia = {"a.txt": "v1", "b.txt": "v1"}\nfor nombre, version in original.items():\n    if copia.get(nombre) != version:\n        print("copiar", nombre)',
        tourSteps: [
          { text: 'a.txt cambió; c.txt es nuevo', line: 1 },
          { text: 'get devuelve None si no está, que también es distinto', line: 4 }
        ]
      },
      {
        title: 'Una copia sin probar no es una copia',
        voz: 'Abre un archivo del respaldo de vez en cuando. Es la única forma de saber que está ahí.',
        dialogo: '<p><code>shutil.copy2</code> copia el archivo sin tocar el original. Y un respaldo en el mismo disco no te salva si el disco muere: llévalo a otro sitio.</p>'
      }
    ],
    quiz: [
      { question: '¿Qué es una copia incremental?', options: ['La que copia solo lo nuevo o cambiado', 'La que copia absolutamente todo cada vez', 'La que borra lo viejo y vuelve a copiar', 'La que copia las carpetas pero vacías'], answer: 'La que copia solo lo nuevo o cambiado' },
      { question: 'Un archivo cambió pero se llama igual. ¿Cómo lo notas?', options: ['Comparando su contenido', 'Mirando solo el nombre', 'Contando los archivos', 'No hay forma de saberlo'], answer: 'Comparando su contenido' },
      { question: '¿Dónde está más segura una copia?', options: ['En otro disco o en la nube', 'En la misma carpeta', 'En la papelera', 'En el escritorio'], answer: 'En otro disco o en la nube' },
      { question: 'copia.get("c.txt") cuando no está devuelve…', options: ['None', '0', '""', 'Un error'], answer: 'None' },
      { question: '¿Cómo sabes que tu respaldo sirve?', options: ['Abriendo un archivo de la copia', 'Porque el programa no dio error', 'Porque la carpeta existe', 'Porque tardó bastante'], answer: 'Abriendo un archivo de la copia' }
    ],
    challenge: {
      title: 'Tu respaldo',
      prompt: 'Escribe respaldar(origen, destino): copia a destino los archivos de origen (solo los del primer nivel) que no estén allí o cuyo contenido sea distinto. No toca los que ya son iguales y no borra nada del destino. Devuelve la lista de nombres copiados, en orden alfabético.',
      starter: 'import shutil\nfrom pathlib import Path\n\ndef respaldar(origen, destino):\n    destino.mkdir(exist_ok=True)\n    copiados = []\n    for archivo in sorted(origen.iterdir()):\n        if not archivo.is_file():\n            continue\n        copia = destino / archivo.name\n        # copia solo si no existe o si el contenido cambió\n    return copiados\n',
      hints: [
        'Dos preguntas unidas con or: not copia.exists() or archivo.read_bytes() != copia.read_bytes()',
        'shutil.copy2(archivo, copia) copia sin tocar el original.',
        'copiados.append(archivo.name)'
      ],
      testCode: zona('_p05') + py`
_f = locals().get("respaldar")
_o, _d = _b / "tareas", _b / "respaldo"
_o.mkdir()
_d.mkdir()
for _n, _t in [("a.txt", "version nueva"), ("b.txt", "igual"), ("c.txt", "recién hecho")]:
    (_o / _n).write_text(_t, encoding="utf-8")
for _n, _t in [("a.txt", "version vieja"), ("b.txt", "igual"), ("antiguo.txt", "ya no está en tareas")]:
    (_d / _n).write_text(_t, encoding="utf-8")
_r = _f(_o, _d) if callable(_f) else None
def _lee(p):
    return p.read_text(encoding="utf-8") if p.is_file() else None
_es("Copia lo nuevo y lo cambiado, y dice cuáles", _r == ["a.txt", "c.txt"], "Devolvió " + repr(_r))
_es("La copia queda al día", _lee(_d / "a.txt") == "version nueva" and _lee(_d / "c.txt") == "recién hecho")
_es("No borra lo que solo está en el respaldo", _lee(_d / "antiguo.txt") == "ya no está en tareas")
_es("Los originales no se tocan", _lee(_o / "a.txt") == "version nueva" and sum(1 for p in _o.iterdir()) == 3)
_otra = _f(_o, _d) if callable(_f) else None
_es("La segunda vez no copia nada", _otra == [], "Devolvió " + repr(_otra))
_sh.rmtree(_b, ignore_errors=True)
`
    },
    escena: {
      carpeta: 'proyecto',
      texto: 'Tus tareas y un respaldo atrasado: hay una versión vieja y un archivo que nunca se copió.',
      preparar: py`
from pathlib import Path
b = Path("proyecto")
(b / "tareas").mkdir(parents=True)
(b / "respaldo").mkdir()
for nombre, texto in {"ensayo.txt": "Version final, con conclusiones", "formulas.txt": "area = base * altura", "plan.txt": "Estudiar el jueves"}.items():
    (b / "tareas" / nombre).write_text(texto, encoding="utf-8")
(b / "respaldo" / "ensayo.txt").write_text("Borrador", encoding="utf-8")
(b / "respaldo" / "formulas.txt").write_text("area = base * altura", encoding="utf-8")
`,
      demo: 'from pathlib import Path\nrespaldar(Path("proyecto/tareas"), Path("proyecto/respaldo"))'
    },
    llevar: {
      archivo: 'respaldo.py',
      arranque: 'ORIGEN = Path("prueba")\nDESTINO = Path("prueba_respaldo")\n\nif __name__ == "__main__":\n    if not ORIGEN.is_dir():\n        raise SystemExit("Crea la carpeta \'prueba\' con copias de algunos archivos.")\n    print("Copiados:", respaldar(ORIGEN, DESTINO))',
      pasos: ['Guarda el archivo en una carpeta nueva y crea al lado la carpeta prueba.', 'Escribe en la terminal: python respaldo.py. Se creará prueba_respaldo.', 'Cambia un archivo, vuelve a ejecutarlo y mira cuál copia.']
    }
  }
];
