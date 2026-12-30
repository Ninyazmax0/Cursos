export const TRACK_A_LEVELS = [
  {
    id: 'A-01',
    trackId: 'A',
    levelId: 1,
    title: 'pathlib: qué es una ruta y cómo se construye con Path',
    isExam: false,
    lesson: [
      {
        title: 'La idea detrás de pathlib',
        dialogo: `<p>En Python moderno, <code>pathlib</code> es la forma estándar de trabajar con rutas de archivos y carpetas. En lugar de manipular cadenas de texto, usamos objetos <code>Path</code> que entienden la estructura del sistema de archivos.</p>
<p>Un <code>Path</code> se construye uniendo partes: <code>Path("carpeta") / "subcarpeta" / "archivo.txt"</code>. El operador <code>/</code> une segmentos de forma segura en cualquier sistema operativo.</p>`
      },
      {
        title: 'Veámoslo en código',
        dialogo: `<p>Ejemplo básico creando rutas y accediendo a sus componentes:</p>`,
        codigo: 'from pathlib import Path\n\nruta = Path("documentos") / "facturas" / "enero.txt"\nprint(ruta)\nprint(ruta.name)\nprint(ruta.suffix)\nprint(ruta.parent)',
        tourSteps: [
          { text: 'Importamos pathlib y creamos una ruta uniendo tres partes con el operador /', line: 3 },
          { text: 'name devuelve solo el nombre del archivo con extensión', line: 4 },
          { text: 'suffix devuelve la extensión (incluyendo el punto)', line: 5 },
          { text: 'parent devuelve la carpeta que contiene al archivo', line: 6 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué operador se usa para unir partes de una ruta con pathlib?', options: ['+', '/', '*', '&'], answer: '/' },
      { question: '¿Qué devuelve ruta.suffix para "archivo.txt"?', options: ['txt', '.txt', 'archivo', 'archivo.txt'], answer: '.txt' },
      { question: '¿Qué devuelve ruta.parent para "carpeta/archivo.txt"?', options: ['carpeta', 'archivo.txt', 'carpeta/', ''], answer: 'carpeta' },
      { question: '¿pathlib funciona igual en Windows y Linux?', options: ['No, solo en Linux', 'Sí, abstrae las diferencias', 'Solo en Windows', 'Depende de la versión'], answer: 'Sí, abstrae las diferencias' }
    ],
    challenge: {
      title: 'Construye la ruta completa',
      prompt: 'Escribe una función construir_ruta(carpeta, subcarpeta, nombre, extension) que reciba cuatro cadenas y devuelva un objeto Path que represente la ruta completa. Ejemplo: construir_ruta("datos", "ventas", "reporte", "csv") debe devolver Path("datos/ventas/reporte.csv").',
      starter: 'from pathlib import Path\n\ndef construir_ruta(carpeta, subcarpeta, nombre, extension):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa el operador / para unir las partes.',
        'La extensión debe incluir el punto: f".{extension}"'
      ],
      testCode: `
_fn = locals().get("construir_ruta")
__TEST_RESULTS__.append({"label": "Criterio: define función construir_ruta", "ok": callable(_fn), "detail": "Debe existir def construir_ruta(carpeta, subcarpeta, nombre, extension):"})
__TEST_RESULTS__.append({"label": "Criterio: construir_ruta('datos', 'ventas', 'reporte', 'csv')", "ok": callable(_fn) and str(_fn('datos', 'ventas', 'reporte', 'csv')) == 'datos/ventas/reporte.csv', "detail": "Debe devolver la ruta correcta"})
__TEST_RESULTS__.append({"label": "Criterio: construir_ruta('a', 'b', 'c', 'txt')", "ok": callable(_fn) and str(_fn('a', 'b', 'c', 'txt')) == 'a/b/c.txt', "detail": "Debe funcionar con nombres cortos"})
__TEST_RESULTS__.append({"label": "Caso borde: extensión vacía", "ok": callable(_fn) and str(_fn('x', 'y', 'z', '')) == 'x/y/z.', "detail": "Si extensión es vacía, el punto queda al final"})
`
    }
  },
  {
    id: 'A-02',
    trackId: 'A',
    levelId: 2,
    title: 'pathlib: trabajar con directorios (crear, comprobar si existe, listar contenido)',
    isExam: false,
    lesson: [
      {
        title: 'Directorios con pathlib',
        dialogo: `<p>Un objeto <code>Path</code> puede representar tanto archivos como directorios. Para trabajar con carpetas tenemos métodos clave:</p>
<ul>
<li><code>mkdir(parents=True, exist_ok=True)</code>: crea la carpeta y sus padres si no existen.</li>
<li><code>exists()</code>: devuelve True si la ruta existe (archivo o carpeta).</li>
<li><code>is_dir()</code>: True solo si es un directorio.</li>
<li><code>iterdir()</code>: itera sobre el contenido de la carpeta (devuelve objetos Path).</li>
</ul>`
      },
      {
        title: 'Ejemplo práctico',
        dialogo: `<p>Crear una estructura de carpetas y listar su contenido:</p>`,
        codigo: 'from pathlib import Path\n\nbase = Path("proyecto")\nbase.mkdir(parents=True, exist_ok=True)\n(base / "src").mkdir(exist_ok=True)\n(base / "tests").mkdir(exist_ok=True)\n\nfor item in base.iterdir():\n    print(item.name, "->", "carpeta" if item.is_dir() else "archivo")',
        tourSteps: [
          { text: 'mkdir con parents=True crea toda la jerarquía de golpe', line: 4 },
          { text: 'exist_ok=True evita error si la carpeta ya existe', line: 4 },
          { text: 'iterdevuelve objetos Path, no strings', line: 8 },
          { text: 'is_dir() distingue carpetas de archivos', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace mkdir(parents=True, exist_ok=True)?', options: ['Crea solo la carpeta final', 'Crea la carpeta y sus padres, sin error si ya existe', 'Borra la carpeta si existe', 'Lista el contenido'], answer: 'Crea la carpeta y sus padres, sin error si ya existe' },
      { question: '¿Cómo saber si una ruta es un directorio?', options: ['path.is_file()', 'path.is_dir()', 'path.exists()', 'path.check_dir()'], answer: 'path.is_dir()' },
      { question: '¿Qué devuelve iterdir()?', options: ['Lista de strings', 'Iterador de objetos Path', 'Número de archivos', 'Diccionario'], answer: 'Iterador de objetos Path' },
      { question: '¿exists() devuelve True para archivos y carpetas?', options: ['Solo archivos', 'Solo carpetas', 'Ambos', 'Ninguno'], answer: 'Ambos' }
    ],
    challenge: {
      title: 'Prepara el espacio de trabajo',
      prompt: 'Escribe una función preparar_espacio(base, subcarpetas) que reciba un Path base y una lista de nombres de subcarpetas. Debe crear la carpeta base (con parents) y cada subcarpeta dentro de ella. Devuelve una lista con los objetos Path de las subcarpetas creadas, en el mismo orden.',
      starter: 'from pathlib import Path\n\ndef preparar_espacio(base, subcarpetas):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa base.mkdir(parents=True, exist_ok=True) primero.',
        'Itera sobre subcarpetas y crea cada una con (base / nombre).mkdir(exist_ok=True).'
      ],
      testCode: `
_fn = locals().get("preparar_espacio")
__TEST_RESULTS__.append({"label": "Criterio: define función preparar_espacio", "ok": callable(_fn), "detail": "Debe existir def preparar_espacio(base, subcarpetas):"})
__TEST_RESULTS__.append({"label": "Criterio: crea estructura correcta", "ok": callable(_fn) and all(p.is_dir() for p in _fn(Path("/tmp/test_a02"), ["src", "docs", "data"])), "detail": "Debe crear todas las subcarpetas"})
__TEST_RESULTS__.append({"label": "Criterio: devuelve lista de Paths en orden", "ok": callable(_fn) and [p.name for p in _fn(Path("/tmp/test_a02_b"), ["a", "b"])] == ["a", "b"], "detail": "Debe devolver Paths en el mismo orden"})
__TEST_RESULTS__.append({"label": "Caso borde: lista vacía", "ok": callable(_fn) and _fn(Path("/tmp/test_a02_c"), []) == [], "detail": "Con lista vacía devuelve lista vacía"})
`
    }
  },
  {
    id: 'A-03',
    trackId: 'A',
    levelId: 3,
    title: 'os y os.path: listar un directorio y leer metadatos de un archivo',
    isExam: false,
    lesson: [
      {
        title: 'os y os.path para metadatos',
        dialogo: `<p>El módulo <code>os</code> y su submodulo <code>os.path</code> son la forma clásica de interactuar con el sistema de archivos. Siguen siendo útiles para metadatos de bajo nivel:</p>
<ul>
<li><code>os.listdir(ruta)</code>: lista nombres de archivos y carpetas (strings).</li>
<li><code>os.path.getsize(ruta)</code>: tamaño en bytes.</li>
<li><code>os.path.getmtime(ruta)</code>: timestamp de última modificación.</li>
<li><code>os.path.exists(ruta)</code> y <code>os.path.isfile(ruta)</code>/<code>isdir(ruta)</code>: comprobaciones.</li>
</ul>`
      },
      {
        title: 'Ejemplo combinando os y pathlib',
        dialogo: `<p>Podemos mezclar ambos mundos: pathlib para rutas, os.path para metadatos:</p>`,
        codigo: 'import os\nfrom pathlib import Path\n\ncarpeta = Path("documentos")\nfor nombre in os.listdir(carpeta):\n    ruta = carpeta / nombre\n    if os.path.isfile(ruta):\n        tam = os.path.getsize(ruta)\n        print(f"{nombre}: {tam} bytes")',
        tourSteps: [
          { text: 'os.listdir devuelve strings, no Paths', line: 5 },
          { text: 'Convertimos a Path para unir con /', line: 6 },
          { text: 'os.path.getsize funciona con Path o string', line: 7 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve os.listdir(".")?', options: ['Objetos Path', 'Strings con nombres', 'Tamaños en bytes', 'Diccionarios'], answer: 'Strings con nombres' },
      { question: '¿Cómo obtener el tamaño de un archivo?', options: ['os.path.size()', 'os.path.getsize()', 'os.size()', 'os.file_size()'], answer: 'os.path.getsize()' },
      { question: '¿os.path.isfile() funciona con objetos Path?', options: ['No, solo strings', 'Sí, acepta Path', 'Solo en Windows', 'Solo en Linux'], answer: 'Sí, acepta Path' },
      { question: '¿Qué devuelve os.path.getmtime()?', options: ['Fecha legible', 'Timestamp (float)', 'String ISO', 'Objeto datetime'], answer: 'Timestamp (float)' }
    ],
    challenge: {
      title: 'Informe de tamaños',
      prompt: 'Escribe una función listar_con_tamaño(carpeta) que reciba un Path y devuelva una lista de tuplas (nombre, tamaño_en_bytes) solo para los archivos (no carpetas) que haya directamente en esa carpeta. Ordena la lista por nombre alfabéticamente.',
      starter: 'import os\nfrom pathlib import Path\n\ndef listar_con_tamaño(carpeta):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa os.listdir(carpeta) para obtener los nombres.',
        'Filtra con os.path.isfile(ruta_completa) y obtén el tamaño con os.path.getsize(ruta_completa).'
      ],
      testCode: `
_fn = locals().get("listar_con_tamaño")
import os
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "a.txt").write_text("hola")
    (base / "b.txt").write_text("mundo mundo")
    (base / "sub").mkdir()
    (base / "sub" / "c.txt").write_text("no cuenta")
    
    res = _fn(base) if callable(_fn) else []
    __TEST_RESULTS__.append({"label": "Criterio: define función listar_con_tamaño", "ok": callable(_fn), "detail": "Debe existir def listar_con_tamaño(carpeta):"})
    __TEST_RESULTS__.append({"label": "Criterio: solo archivos directos, ordenados", "ok": res == [("a.txt", 4), ("b.txt", 11)], "detail": f"Obtenido: {res}"})
    (Path(tmp) / "vacia").mkdir()
    __TEST_RESULTS__.append({"label": "Caso borde: carpeta vacía", "ok": callable(_fn) and _fn(Path(tmp) / "vacia") == [], "detail": "Debe devolver lista vacía"})
`
    }
  },
  {
    id: 'A-04',
    trackId: 'A',
    levelId: 4,
    title: 'Rutas absolutas y relativas: os.getcwd, os.path.join, os.path.abspath',
    isExam: false,
    lesson: [
      {
        title: 'Absolutas vs relativas',
        dialogo: `<p>Una ruta <strong>absoluta</strong> empieza desde la raíz del sistema (ej. <code>/home/user/docs</code> o <code>C:\\Users\\docs</code>). Una ruta <strong>relativa</strong> parte del directorio de trabajo actual.</p>
<p>Herramientas clave:</p>
<ul>
<li><code>os.getcwd()</code>: directorio de trabajo actual (string).</li>
<li><code>os.path.join(a, b, ...)</code>: une rutas de forma portable.</li>
<li><code>os.path.abspath(ruta)</code>: convierte relativa a absoluta.</li>
<li><code>Path.cwd()</code> y <code>Path.resolve()</code>: equivalentes en pathlib.</li>
</ul>`
      },
      {
        title: 'Ejemplo de conversión',
        dialogo: `<p>Veamos cómo pasar de relativa a absoluta y viceversa:</p>`,
        codigo: 'import os\nfrom pathlib import Path\n\nprint("CWD:", os.getcwd())\nrel = "datos/archivo.txt"\nabs_path = os.path.abspath(rel)\nprint("Absoluta:", abs_path)\n\n# Con pathlib\np = Path(rel)\nprint("Path absoluto:", p.resolve())',
        tourSteps: [
          { text: 'os.getcwd() muestra dónde estamos parados', line: 2 },
          { text: 'os.path.abspath resuelve relativa contra CWD', line: 4 },
          { text: 'Path.resolve() hace lo mismo en pathlib', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve os.getcwd()?', options: ['Ruta al script', 'Directorio de trabajo actual', 'Directorio home', 'Raíz del sistema'], answer: 'Directorio de trabajo actual' },
      { question: '¿os.path.join("a", "b", "c") en Linux?', options: ['a/b/c', 'a\\b\\c', 'a+b+c', 'abc'], answer: 'a/b/c' },
      { question: '¿os.path.abspath(".") equivale a?', options: ['os.getcwd()', 'os.path.dirname(__file__)', '/', '~'], answer: 'os.getcwd()' },
      { question: '¿Path.resolve() requiere que el archivo exista?', options: ['Sí, siempre', 'No, resuelve la ruta lógica', 'Solo en Windows', 'Solo si es absoluta'], answer: 'No, resuelve la ruta lógica' }
    ],
    challenge: {
      title: 'Ruta absoluta desde relativa',
      prompt: 'Escribe una función a_absoluta(relativa, base=None) que reciba una ruta relativa (string o Path) y opcionalmente una base (Path). Si no se da base, usa el directorio actual. Devuelve la ruta absoluta como Path resuelto. Ejemplo: a_absoluta("datos/x.txt", Path("/home/user")) -> Path("/home/user/datos/x.txt").',
      starter: 'import os\nfrom pathlib import Path\n\ndef a_absoluta(relativa, base=None):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Si base es None, usa Path.cwd().',
        'Une base / relativa y llama .resolve() al resultado.'
      ],
      testCode: `
_fn = locals().get("a_absoluta")
from pathlib import Path

__TEST_RESULTS__.append({"label": "Criterio: define función a_absoluta", "ok": callable(_fn), "detail": "Debe existir def a_absoluta(relativa, base=None):"})
__TEST_RESULTS__.append({"label": "Criterio: con base explícita", "ok": callable(_fn) and _fn("datos/x.txt", Path("/home/user")) == Path("/home/user/datos/x.txt"), "detail": "Debe resolver contra la base dada"})
__TEST_RESULTS__.append({"label": "Criterio: sin base usa cwd", "ok": callable(_fn) and _fn(".").is_absolute(), "detail": "Debe devolver ruta absoluta"})
__TEST_RESULTS__.append({"label": "Caso borde: Path como entrada", "ok": callable(_fn) and _fn(Path("a/b"), Path("/x")) == Path("/x/a/b"), "detail": "Debe aceptar Path como relativa"})
`
    }
  },
  {
    id: 'A-05',
    trackId: 'A',
    levelId: 5,
    title: 'glob: encontrar archivos por patrón (*.txt, *.csv) y recorrer carpetas con glob',
    isExam: false,
    lesson: [
      {
        title: 'El método glob de pathlib',
        dialogo: `<p><code>Path.glob(patron)</code> busca archivos y carpetas que coincidan con un patrón <strong>solo en ese directorio</strong> (no recursivo). Los patrones usan comodines tipo shell:</p>
<ul>
<li><code>*</code>: cualquier carácter salvo separador.</li>
<li><code>?</code>: un solo carácter.</li>
<li><code>[abc]</code>: uno de los caracteres entre corchetes.</li>
</ul>
<p>Devuelve un iterador de objetos <code>Path</code>.</p>`
      },
      {
        title: 'Ejemplos de patrones',
        dialogo: `<p>Patrones comunes y qué encuentran:</p>`,
        codigo: 'from pathlib import Path\n\ncarpeta = Path("datos")\nprint("TXT:", list(carpeta.glob("*.txt")))\nprint("CSV:", list(carpeta.glob("*.csv")))\nprint("Empiezan por reporte:", list(carpeta.glob("reporte*")))\nprint("Un carácter:", list(carpeta.glob("dato?.txt")))',
        tourSteps: [
          { text: 'glob devuelve iterador, usamos list() para ver todo', line: 4 },
          { text: '*.txt encuentra todos los .txt en esa carpeta', line: 4 },
          { text: 'reporte* encuentra lo que empiece por reporte', line: 6 },
          { text: '? coincide con exactamente un carácter', line: 7 }
        ]
      }
    ],
    quiz: [
      { question: '¿Path.glob("*.txt") busca en subcarpetas?', options: ['Sí, siempre', 'No, solo en ese directorio', 'Solo si hay **', 'Depende del SO'], answer: 'No, solo en ese directorio' },
      { question: '¿Qué patrón encuentra "archivo1.txt" y "archivo2.txt"?', options: ['archivo*.txt', 'archivo?.txt', 'archivo[12].txt', 'Todos los anteriores'], answer: 'Todos los anteriores' },
      { question: '¿glob devuelve strings o Paths?', options: ['Strings', 'Paths', 'Depende', 'Tuplas'], answer: 'Paths' },
      { question: '¿El patrón distingue mayúsculas/minúsculas?', options: ['Sí en Linux, no en Windows', 'Sí siempre', 'No nunca', 'Solo con [A-Z]'], answer: 'Sí en Linux, no en Windows' }
    ],
    challenge: {
      title: 'Busca por extensión',
      prompt: 'Escribe una función buscar_por_extension(carpeta, extension) que reciba un Path y una extensión sin punto (ej. "txt", "csv") y devuelva una lista ordenada alfabéticamente con los nombres (solo el nombre, string) de los archivos que tengan esa extensión directamente en esa carpeta (no recursivo).',
      starter: 'from pathlib import Path\n\ndef buscar_por_extension(carpeta, extension):\n    # Tu código aquí\n    pass\n',
      hints: [
        'El patrón es f"*.{extension}".',
        'Usa .name para obtener solo el nombre del archivo.'
      ],
      testCode: `
_fn = locals().get("buscar_por_extension")
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "a.txt").write_text("")
    (base / "b.txt").write_text("")
    (base / "c.csv").write_text("")
    (base / "sub").mkdir()
    (base / "sub" / "d.txt").write_text("")
    
    res = _fn(base, "txt") if callable(_fn) else []
    __TEST_RESULTS__.append({"label": "Criterio: define función buscar_por_extension", "ok": callable(_fn), "detail": "Debe existir def buscar_por_extension(carpeta, extension):"})
    __TEST_RESULTS__.append({"label": "Criterio: solo esa extensión, solo esa carpeta", "ok": res == ["a.txt", "b.txt"], "detail": f"Obtenido: {res}"})
    __TEST_RESULTS__.append({"label": "Caso borde: extensión inexistente", "ok": callable(_fn) and _fn(base, "pdf") == [], "detail": "Debe devolver lista vacía"})
`
    }
  },
  {
    id: 'A-06',
    trackId: 'A',
    levelId: 6,
    title: 'rglob: búsqueda recursiva en subcarpetas y filtrado por extensión',
    isExam: false,
    lesson: [
      {
        title: 'Búsqueda recursiva con rglob',
        dialogo: `<p><code>Path.rglob(patron)</code> es como <code>glob</code> pero <strong>recursivo</strong>: busca en la carpeta y en todas sus subcarpetas, a cualquier profundidad. Es equivalente a <code>glob("**/patron")</code>.</p>
<p>Útil para encontrar todos los archivos de un tipo en un árbol completo de directorios.</p>`
      },
      {
        title: 'Ejemplo recursivo',
        dialogo: `<p>Encontrar todos los .log en un proyecto entero:</p>`,
        codigo: 'from pathlib import Path\n\nproyecto = Path("mi_proyecto")\nlogs = list(proyecto.rglob("*.log"))\nfor log in logs:\n    print(log.relative_to(proyecto), log.stat().st_size, "bytes")',
        tourSteps: [
          { text: 'rglob recorre todo el árbol de subcarpetas', line: 3 },
          { text: 'relative_to quita el prefijo común para rutas limpias', line: 5 },
          { text: 'stat() da metadatos como tamaño, fechas, permisos', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cuál es la diferencia entre glob y rglob?', options: ['glob es más rápido', 'rglob es recursivo, glob no', 'glob usa regex, rglob usa shell', 'No hay diferencia'], answer: 'rglob es recursivo, glob no' },
      { question: '¿Path.rglob("*.txt") es equivalente a?', options: ['Path.glob("*.txt")', 'Path.glob("**/*.txt")', 'Path.rglob("*.txt")', 'Path.iterdir()'], answer: 'Path.glob("**/*.txt")' },
      { question: '¿rglob devuelve rutas relativas o absolutas?', options: ['Relativas a la carpeta base', 'Absolutas', 'Depende del patrón', 'Solo nombres'], answer: 'Relativas a la carpeta base' },
      { question: '¿Cómo obtener la ruta relativa al proyecto?', options: ['path.relative_to(base)', 'path.relpath(base)', 'path.strip(base)', 'path.name'], answer: 'path.relative_to(base)' }
    ],
    challenge: {
      title: 'Cuenta archivos por extensión recursivo',
      prompt: 'Escribe una función contar_por_extension_recursivo(carpeta, extension) que reciba un Path y una extensión sin punto, y devuelva el número total de archivos con esa extensión en toda la jerarquía de subcarpetas (incluyendo la carpeta raíz).',
      starter: 'from pathlib import Path\n\ndef contar_por_extension_recursivo(carpeta, extension):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa carpeta.rglob(f"*.{extension}").',
        'Convierte a lista y usa len().'
      ],
      testCode: `
_fn = locals().get("contar_por_extension_recursivo")
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "a.txt").write_text("")
    (base / "b.log").write_text("")
    (base / "sub1").mkdir()
    (base / "sub1" / "c.txt").write_text("")
    (base / "sub1" / "d.txt").write_text("")
    (base / "sub2").mkdir()
    (base / "sub2" / "e.log").write_text("")
    
    res = _fn(base, "txt") if callable(_fn) else -1
    __TEST_RESULTS__.append({"label": "Criterio: define función contar_por_extension_recursivo", "ok": callable(_fn), "detail": "Debe existir def contar_por_extension_recursivo(carpeta, extension):"})
    __TEST_RESULTS__.append({"label": "Criterio: cuenta recursivamente", "ok": res == 3, "detail": f"Obtenido: {res}, esperado 3"})
    __TEST_RESULTS__.append({"label": "Caso borde: extensión sin archivos", "ok": callable(_fn) and _fn(base, "pdf") == 0, "detail": "Debe devolver 0"})
`
    }
  },
  {
    id: 'A-07',
    trackId: 'A',
    levelId: 7,
    title: 'Renombrado por lote: poner sufijos o prefijos a varios archivos de una carpeta',
    isExam: false,
    lesson: [
      {
        title: 'Renombrar en lote con pathlib',
        dialogo: `<p>Para renombrar archivos usamos <code>Path.rename(nuevo_path)</code>. El nuevo path debe estar en la misma carpeta (o moverse, ver siguiente nivel).</p>
<p>Patrón típico: iterar con glob, construir el nuevo nombre y renombrar. Cuidado: si el destino existe, rename falla (FileExistsError).</p>`
      },
      {
        title: 'Ejemplo: añadir prefijo y sufijo',
        dialogo: `<p>Añadimos "backup_" al inicio y "_v1" antes de la extensión:</p>`,
        codigo: 'from pathlib import Path\n\ncarpeta = Path("documentos")\nfor archivo in carpeta.glob("*.txt"):\n    nuevo_nombre = f"backup_{archivo.stem}_v1{archivo.suffix}"\n    archivo.rename(archivo.with_name(nuevo_nombre))\n    print(f"Renombrado: {archivo.name}")',
        tourSteps: [
          { text: 'stem es el nombre sin extensión', line: 4 },
          { text: 'suffix incluye el punto', line: 4 },
          { text: 'with_name cambia solo el nombre, mantiene la carpeta', line: 5 },
          { text: 'rename mueve/renombra el archivo real en disco', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve Path.stem para "archivo.txt"?', options: ['archivo', 'archivo.txt', '.txt', 'txt'], answer: 'archivo' },
      { question: '¿with_name("nuevo.txt") cambia la carpeta?', options: ['Sí', 'No, solo el nombre', 'Solo si es absoluto', 'Depende'], answer: 'No, solo el nombre' },
      { question: '¿rename sobrescribe si el destino existe?', options: ['Sí', 'No, lanza FileExistsError', 'Solo en Windows', 'Pregunta al usuario'], answer: 'No, lanza FileExistsError' },
      { question: '¿Cómo añadir sufijo antes de la extensión?', options: ['f"{stem}_sufijo{suffix}"', 'f"{name}_sufijo"', 'f"{stem}_sufijo"', 'f"{suffix}_sufijo"'], answer: 'f"{stem}_sufijo{suffix}"' }
    ],
    challenge: {
      title: 'Renombra con prefijo y sufijo',
      prompt: 'Escribe una función renombrar_lote(carpeta, patron, prefijo="", sufijo="") que reciba un Path carpeta, un patrón glob (ej. "*.txt"), y opcionalmente prefijo y sufijo. Debe renombrar todos los archivos que coincidan añadiendo el prefijo al inicio del stem y el sufijo antes de la extensión. Devuelve el número de archivos renombrados.',
      starter: 'from pathlib import Path\n\ndef renombrar_lote(carpeta, patron, prefijo="", sufijo=""):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Itera con carpeta.glob(patron).',
        'Nuevo nombre: f"{prefijo}{archivo.stem}{sufijo}{archivo.suffix}".'
      ],
      testCode: `
_fn = locals().get("renombrar_lote")
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "a.txt").write_text("")
    (base / "b.txt").write_text("")
    (base / "c.csv").write_text("")
    
    n = _fn(base, "*.txt", "pre_", "_suf") if callable(_fn) else -1
    nombres = sorted([p.name for p in base.glob("*.txt")])
    __TEST_RESULTS__.append({"label": "Criterio: define función renombrar_lote", "ok": callable(_fn), "detail": "Debe existir def renombrar_lote(carpeta, patron, prefijo, sufijo):"})
    __TEST_RESULTS__.append({"label": "Criterio: renombra correctamente", "ok": n == 2 and nombres == ["pre_a_suf.txt", "pre_b_suf.txt"], "detail": f"Renombrados: {n}, nombres: {nombres}"})
    __TEST_RESULTS__.append({"label": "Caso borde: sin coincidencias", "ok": callable(_fn) and _fn(base, "*.pdf") == 0, "detail": "Debe devolver 0"})
`
    }
  },
  {
    id: 'A-08',
    trackId: 'A',
    levelId: 8,
    title: 'Organizar archivos por tipo: mover cada archivo a una carpeta según su extensión',
    isExam: false,
    lesson: [
      {
        title: 'Mover archivos con shutil.move',
        dialogo: `<p>Para mover archivos entre carpetas (o renombrar cambiando de carpeta) usamos <code>shutil.move(origen, destino)</code>. Funciona entre sistemas de archivos distintos y crea la carpeta destino si no existe (solo el archivo, no la carpeta padre completa).</p>
<p>Estrategia: agrupar por extensión, crear carpeta para cada tipo, mover cada archivo a su carpeta.</p>`
      },
      {
        title: 'Ejemplo: organizar por extensión',
        dialogo: `<p>Mover todos los archivos de una carpeta a subcarpetas según su extensión:</p>`,
        codigo: 'from pathlib import Path\nimport shutil\n\norigen = Path("descargas")\nfor archivo in origen.iterdir():\n    if archivo.is_file():\n        ext = archivo.suffix.lower().lstrip(".") or "sin_extension"\n        destino_dir = origen / ext\n        destino_dir.mkdir(exist_ok=True)\n        shutil.move(str(archivo), str(destino_dir / archivo.name))\n        print(f"{archivo.name} -> {ext}/")',
        tourSteps: [
          { text: 'suffix.lower().lstrip(".") normaliza la extensión', line: 5 },
          { text: 'mkdir(exist_ok=True) crea la carpeta tipo si no existe', line: 6 },
          { text: 'shutil.move acepta strings o Paths (convertimos a str)', line: 7 },
          { text: 'El archivo termina en origen/ext/nombre_original', line: 7 }
        ]
      }
    ],
    quiz: [
      { question: '¿shutil.move funciona entre discos distintos?', options: ['No', 'Sí, copia y borra origen', 'Solo en Linux', 'Solo si son iguales'], answer: 'Sí, copia y borra origen' },
      { question: '¿Qué hace suffix.lstrip(".")?', options: ['Quita el punto inicial', 'Quita todos los puntos', 'Pone en minúsculas', 'Devuelve el stem'], answer: 'Quita el punto inicial' },
      { question: '¿mkdir(exist_ok=True) falla si la carpeta existe?', options: ['Sí', 'No, ignora el error', 'Solo si tiene archivos', 'Solo en Windows'], answer: 'No, ignora el error' },
      { question: '¿iterdir() incluye archivos ocultos?', options: ['Sí, todos', 'No, solo visibles', 'Depende del SO', 'Solo si empiezan por .'], answer: 'Sí, todos' }
    ],
    challenge: {
      title: 'Organiza la carpeta de descargas',
      prompt: 'Escribe una función organizar_por_tipo(carpeta) que reciba un Path y mueva cada archivo (no carpetas) a una subcarpeta nombrada según su extensión (sin punto, en minúsculas). Archivos sin extensión van a carpeta "sin_extension". Devuelve un diccionario {extension: cantidad} con el conteo de archivos movidos por cada tipo.',
      starter: 'from pathlib import Path\nimport shutil\n\ndef organizar_por_tipo(carpeta):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa carpeta.iterdir() y filtra con is_file().',
        'ext = archivo.suffix.lower().lstrip(".") or "sin_extension".'
      ],
      testCode: `
_fn = locals().get("organizar_por_tipo")
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "a.txt").write_text("")
    (base / "b.txt").write_text("")
    (base / "c.jpg").write_text("")
    (base / "d").write_text("")  # sin extension
    (base / "sub").mkdir()  # carpeta, no debe moverse
    
    res = _fn(base) if callable(_fn) else {}
    txt_count = len(list((base / "txt").glob("*"))) if (base / "txt").exists() else 0
    jpg_count = len(list((base / "jpg").glob("*"))) if (base / "jpg").exists() else 0
    noext_count = len(list((base / "sin_extension").glob("*"))) if (base / "sin_extension").exists() else 0
    
    __TEST_RESULTS__.append({"label": "Criterio: define función organizar_por_tipo", "ok": callable(_fn), "detail": "Debe existir def organizar_por_tipo(carpeta):"})
    __TEST_RESULTS__.append({"label": "Criterio: mueve y cuenta correctamente", "ok": res.get("txt") == 2 and res.get("jpg") == 1 and res.get("sin_extension") == 1, "detail": f"Obtenido: {res}"})
    (Path(tmp) / "vacia").mkdir()
    __TEST_RESULTS__.append({"label": "Caso borde: carpeta vacía", "ok": callable(_fn) and _fn(Path(tmp) / "vacia") == {}, "detail": "Debe devolver dict vacío"})
`
    }
  },
  {
    id: 'A-09',
    trackId: 'A',
    levelId: 9,
    title: 'Copiar y mover archivos (shutil) y saber cuándo usarlos',
    isExam: false,
    lesson: [
      {
        title: 'shutil.copy vs shutil.move',
        dialogo: `<p><code>shutil</code> ofrece operaciones de alto nivel sobre archivos:</p>
<ul>
<li><code>shutil.copy2(origen, destino)</code>: copia archivo preservando metadatos (fechas, permisos). El destino puede ser carpeta o ruta completa.</li>
<li><code>shutil.move(origen, destino)</code>: mueve (renombra) archivo. Si origen y destino están en el mismo filesystem, es atómico y rápido; si no, copia y borra.</li>
<li><code>shutil.copytree(origen, destino)</code>: copia árbol de directorios completo.</li>
<li><code>shutil.rmtree(ruta)</code>: borra árbol de directorios recursivamente.</li>
</ul>
<p>Usa <strong>copy</strong> para respaldos, duplicados, plantillas. Usa <strong>move</strong> para reorganizar, archivar, limpiar.</p>`
      },
      {
        title: 'Ejemplo: respaldo y archivo',
        dialogo: `<p>Copiar a backup y luego mover a archivo:</p>`,
        codigo: 'from pathlib import Path\nimport shutil\n\norigen = Path("datos/importante.txt")\nbackup = Path("backup/importante.txt")\narchivo = Path("archivo/importante.txt")\n\nbackup.parent.mkdir(parents=True, exist_ok=True)\nshutil.copy2(origen, backup)\nprint("Backup creado")\n\narchivo.parent.mkdir(parents=True, exist_ok=True)\nshutil.move(str(origen), str(archivo))\nprint("Movido a archivo")',
        tourSteps: [
          { text: 'copy2 preserva timestamps y permisos', line: 6 },
          { text: 'move borra el origen tras copiar si es cross-device', line: 9 },
          { text: 'Siempre crea la carpeta padre antes', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué preserva shutil.copy2 que no copy?', options: ['Solo el contenido', 'Metadatos (fechas, permisos)', 'Nada, son iguales', 'Solo permisos'], answer: 'Metadatos (fechas, permisos)' },
      { question: '¿move en el mismo filesystem es?', options: ['Lento (copia+borra)', 'Rápido (rename atómico)', 'Igual que copy', 'Imposible'], answer: 'Rápido (rename atómico)' },
      { question: '¿copytree requiere que el destino NO exista?', options: ['Sí, falla si existe', 'No, sobrescribe', 'Solo si está vacío', 'Crea uno nuevo'], answer: 'Sí, falla si existe' },
      { question: '¿rmtree borra carpetas no vacías?', options: ['No, solo vacías', 'Sí, recursivamente', 'Solo archivos', 'Pregunta confirmación'], answer: 'Sí, recursivamente' }
    ],
    challenge: {
      title: 'Respalda y archiva',
      prompt: 'Escribe una función respaldar_y_archivar(origen, backup_dir, archivo_dir) que reciba tres Paths: un archivo origen, una carpeta de backup y una carpeta de archivo. Debe: 1) copiar el archivo a backup_dir preservando metadatos (copy2), 2) mover el original a archivo_dir, 3) devolver True si ambas operaciones tuvieron éxito, False si alguna falló (usa try/except).',
      starter: 'from pathlib import Path\nimport shutil\n\ndef respaldar_y_archivar(origen, backup_dir, archivo_dir):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Crea las carpetas destino con mkdir(parents=True, exist_ok=True).',
        'Envuelve copy2 y move en try/except para capturar errores.'
      ],
      testCode: `
_fn = locals().get("respaldar_y_archivar")
from pathlib import Path
import tempfile
import os

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    origen = base / "original.txt"
    origen.write_text("contenido importante")
    backup_dir = base / "backup"
    archivo_dir = base / "archivo"
    
    ok = _fn(origen, backup_dir, archivo_dir) if callable(_fn) else False
    backup_existe = (backup_dir / "original.txt").exists()
    archivo_existe = (archivo_dir / "original.txt").exists()
    origen_existe = origen.exists()
    
    __TEST_RESULTS__.append({"label": "Criterio: define función respaldar_y_archivar", "ok": callable(_fn), "detail": "Debe existir def respaldar_y_archivar(origen, backup_dir, archivo_dir):"})
    __TEST_RESULTS__.append({"label": "Criterio: copia en backup y mueve a archivo", "ok": ok and backup_existe and archivo_existe and not origen_existe, "detail": f"ok={ok}, backup={backup_existe}, archivo={archivo_existe}, origen={origen_existe}"})
    __TEST_RESULTS__.append({"label": "Caso borde: origen no existe", "ok": callable(_fn) and _fn(base / "noexiste.txt", backup_dir, archivo_dir) == False, "detail": "Debe devolver False si origen no existe"})
`
    }
  },
  {
    id: 'A-10',
    trackId: 'A',
    levelId: 10,
    title: 'EXAMEN SITUACIONAL · El desorden del taller',
    isExam: true,
    exam: {
      scenario: 'Llega una carpeta "taller" con cientos de archivos mezclados: facturas (PDF, TXT), fotos (JPG, PNG) y reports (CSV, XLSX). Los nombres son inconsistentes: "Factura_001.pdf", "factura-002.txt", "IMG_20240115.jpg", "reporte_ventas_Q1.csv", "Reporte-Gastos.xlsx", y algunos archivos corruptos (tamaño 0, extensión rara). Tu tarea: clasificar cada archivo en subcarpetas "facturas", "fotos", "reports" según su extensión; renombrar las facturas con patrón "factura_2024_<n>.txt" (consecutivo, solo las que terminen en .txt o .pdf); mover las fotos y reports conservando su nombre original; generar un informe JSON con conteos por tipo y lista de archivos corruptos (tamaño 0). Un archivo corrupto no debe tumbar el proceso: usa try/except por archivo.',
      criteria: [
        'Criterio 1: Crea las tres subcarpetas (facturas, fotos, reports) dentro de la carpeta taller.',
        'Criterio 2: Mueve cada archivo a su subcarpeta según extensión: .pdf/.txt -> facturas, .jpg/.png -> fotos, .csv/.xlsx -> reports.',
        'Criterio 3: Renombra las facturas (.txt y .pdf) a factura_2024_1.txt, factura_2024_2.txt... consecutivo.',
        'Criterio 4: Genera informe.json con {"facturas": N, "fotos": M, "reports": K, "corruptos": ["lista_nombres"]}.'
      ],
      restrictions: [
        'Restricción 1: Debe usar pathlib.Path para todas las operaciones de ruta.',
        'Restricción 2: Debe usar try/except por archivo (academy_has_try y academy_has_except en el código).',
        'Restricción 3: Prohibido eval() y exec().'
      ],
      referenceSolution: `from pathlib import Path
import shutil
import json

def organizar_taller(taller):
    taller = Path(taller)
    facturas_dir = taller / "facturas"
    fotos_dir = taller / "fotos"
    reports_dir = taller / "reports"
    for d in (facturas_dir, fotos_dir, reports_dir):
        d.mkdir(exist_ok=True)
    
    contadores = {"facturas": 0, "fotos": 0, "reports": 0}
    corruptos = []
    factura_num = 1
    
    extensiones_facturas = {".pdf", ".txt"}
    extensiones_fotos = {".jpg", ".jpeg", ".png"}
    extensiones_reports = {".csv", ".xlsx"}
    
    for archivo in taller.iterdir():
        if not archivo.is_file():
            continue
        try:
            if archivo.stat().st_size == 0:
                corruptos.append(archivo.name)
                continue
            
            ext = archivo.suffix.lower()
            if ext in extensiones_facturas:
                destino = facturas_dir / f"factura_2024_{factura_num}.txt"
                factura_num += 1
                contadores["facturas"] += 1
            elif ext in extensiones_fotos:
                destino = fotos_dir / archivo.name
                contadores["fotos"] += 1
            elif ext in extensiones_reports:
                destino = reports_dir / archivo.name
                contadores["reports"] += 1
            else:
                continue
            
            shutil.move(str(archivo), str(destino))
        except Exception:
            corruptos.append(archivo.name)
    
    informe = {
        "facturas": contadores["facturas"],
        "fotos": contadores["fotos"],
        "reports": contadores["reports"],
        "corruptos": corruptos
    }
    (taller / "informe.json").write_text(json.dumps(informe, indent=2))
    return informe
`,
      trapSolution: `def organizar_taller(taller):
    return {"facturas": 5, "fotos": 3, "reports": 2, "corruptos": []}
`
    },
    lesson: [
      {
        title: 'El enunciado de la prueba',
        dialogo: `<p>En los exámenes esta fase se oculta: el alumno entra directo a resolver.</p>`
      }
    ],
    quiz: [
      { question: '¿Qué método de pathlib crea carpetas sin error si ya existen?', options: ['mkdir()', 'mkdir(exist_ok=True)', 'create_dir()', 'make_dir()'], answer: 'mkdir(exist_ok=True)' },
      { question: '¿Cómo obtener la extensión en minúsculas sin el punto?', options: ['suffix.lower()[1:]', 'suffix.lstrip(".").lower()', 'ext.lower()', 'name.split(".")[-1]'], answer: 'suffix.lstrip(".").lower()' },
      { question: '¿shutil.move acepta objetos Path directamente?', options: ['Sí, siempre', 'Mejor convertir a str', 'Solo en Windows', 'Solo si son absolutos'], answer: 'Mejor convertir a str' }
    ],
    challenge: {
      title: 'Examen · El desorden del taller',
      prompt: 'Situación: Tienes una carpeta "taller" con archivos mezclados (facturas .pdf/.txt, fotos .jpg/.png, reports .csv/.xlsx, y algunos corruptos tamaño 0). Requisitos técnicos: 1) Clasifica en subcarpetas facturas/, fotos/, reports/ según extensión. 2) Renombra facturas a factura_2024_<n>.txt (consecutivo). 3) Fotos y reports conservan nombre original. 4) Genera informe.json con conteos y lista de corruptos. 5) Usa try/except por archivo para que uno corrupto no tumbe todo. 6) Usa pathlib.Path y shutil.move. Función: organizar_taller(ruta_taller) -> dict con el informe.',
      starter: 'from pathlib import Path\nimport shutil\nimport json\n\ndef organizar_taller(taller):\n    # Tu código aquí\n    pass\n',
      hints: [],
      setupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/A-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)

# Crear archivos de prueba
(BASE / "Factura_001.pdf").write_text("contenido factura 1")
(BASE / "factura-002.txt").write_text("contenido factura 2")
(BASE / "IMG_20240115.jpg").write_text("foto")
(BASE / "foto2.png").write_text("foto")
(BASE / "reporte_ventas_Q1.csv").write_text("datos")
(BASE / "Reporte-Gastos.xlsx").write_text("datos")
(BASE / "corrupto.txt").write_text("")  # tamaño 0
(BASE / "raro.xyz").write_text("ignorado")
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/A-10")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `
_src = __USER_SOURCE__
_fn = locals().get("organizar_taller")

__TEST_RESULTS__.append({
    "label": "Restricción: usa pathlib.Path",
    "ok": academy_uses_module(_src, "pathlib"),
    "detail": "Debe importar pathlib"
})
__TEST_RESULTS__.append({
    "label": "Restricción: usa try/except",
    "ok": academy_has_try(_src) and academy_has_except(_src),
    "detail": "Debe usar try/except por archivo"
})
__TEST_RESULTS__.append({
    "label": "Restricción: sin eval ni exec",
    "ok": not academy_uses_calls(_src, ["eval", "exec"]),
    "detail": "eval y exec están prohibidos"
})

import json
from pathlib import Path
import shutil

BASE = Path("/tmp/academia/A-10")
# Limpiar residuos de ejecuciones previas
for sub in ["facturas", "fotos", "reports"]:
    d = BASE / sub
    if d.exists():
        shutil.rmtree(d, ignore_errors=True)
if (BASE / "informe.json").exists():
    (BASE / "informe.json").unlink()

# Recrear archivos de prueba
(BASE / "Factura_001.pdf").write_text("contenido factura 1")
(BASE / "factura-002.txt").write_text("contenido factura 2")
(BASE / "IMG_20240115.jpg").write_text("foto")
(BASE / "foto2.png").write_text("foto")
(BASE / "reporte_ventas_Q1.csv").write_text("datos")
(BASE / "Reporte-Gastos.xlsx").write_text("datos")
(BASE / "corrupto.txt").write_text("")
(BASE / "raro.xyz").write_text("ignorado")

resultado = _fn(BASE) if callable(_fn) else {}

# Verificar estructura
facturas_dir = BASE / "facturas"
fotos_dir = BASE / "fotos"
reports_dir = BASE / "reports"

__TEST_RESULTS__.append({
    "label": "Criterio 1: crea tres subcarpetas",
    "ok": facturas_dir.is_dir() and fotos_dir.is_dir() and reports_dir.is_dir(),
    "detail": "Deben existir facturas/, fotos/, reports/"
})

facturas = list(facturas_dir.glob("*"))
fotos = list(fotos_dir.glob("*"))
reports = list(reports_dir.glob("*"))

__TEST_RESULTS__.append({
    "label": "Criterio 2: clasifica por extensión",
    "ok": len(facturas) == 2 and len(fotos) == 2 and len(reports) == 2,
    "detail": f"Facturas: {len(facturas)}, Fotos: {len(fotos)}, Reports: {len(reports)}"
})

__TEST_RESULTS__.append({
    "label": "Criterio 3: renombra facturas con patrón",
    "ok": all(f.name.startswith("factura_2024_") and f.name.endswith(".txt") for f in facturas),
    "detail": f"Nombres facturas: {[f.name for f in facturas]}"
})

informe_path = BASE / "informe.json"
__TEST_RESULTS__.append({
    "label": "Criterio 4: genera informe.json correcto",
    "ok": informe_path.exists() and json.loads(informe_path.read_text()) == resultado,
    "detail": f"Informe: {json.loads(informe_path.read_text()) if informe_path.exists() else 'no existe'}"
})

__TEST_RESULTS__.append({
    "label": "Caso borde: corruptos en informe",
    "ok": "corrupto.txt" in resultado.get("corruptos", []),
    "detail": f"Corruptos: {resultado.get('corruptos', [])}"
})
`
    }
  },
  {
    id: 'A-11',
    trackId: 'A',
    levelId: 11,
    title: 'datetime: la fecha y la hora actuales, y construir fechas concretas',
    isExam: false,
    lesson: [
      {
        title: 'El módulo datetime',
        dialogo: `<p><code>datetime</code> es el módulo estándar para fechas y horas. Clases principales:</p>
<ul>
<li><code>datetime.datetime</code>: fecha y hora juntas.</li>
<li><code>datetime.date</code>: solo fecha (año, mes, día).</li>
<li><code>datetime.time</code>: solo hora (hora, minuto, segundo).</li>
<li><code>datetime.timedelta</code>: diferencia entre dos fechas/horas.</li>
</ul>
<p><code>datetime.now()</code> da la fecha/hora actual. <code>date.today()</code> solo la fecha de hoy.</p>`
      },
      {
        title: 'Construir fechas concretas',
        dialogo: `<p>Podemos crear fechas específicas pasando año, mes, día:</p>`,
        codigo: 'from datetime import datetime, date, time\n\nahora = datetime.now()\nhoy = date.today()\nprint("Ahora:", ahora)\nprint("Hoy:", hoy)\n\n# Fechas concretas\nnavidad = date(2024, 12, 25)\nfin_año = datetime(2024, 12, 31, 23, 59, 59)\nprint("Navidad:", navidad)\nprint("Fin de año:", fin_año)',
        tourSteps: [
          { text: 'datetime.now() incluye microsegundos', line: 3 },
          { text: 'date.today() solo fecha, sin hora', line: 4 },
          { text: 'date(año, mes, día) para fechas fijas', line: 8 },
          { text: 'datetime(año, mes, día, hora, min, seg) para momentos exactos', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve datetime.now()?', options: ['Solo fecha', 'Solo hora', 'Fecha y hora actual', 'Timestamp'], answer: 'Fecha y hora actual' },
      { question: '¿date(2024, 2, 30) lanza error?', options: ['No, ajusta a 28/29', 'Sí, ValueError: día inválido', 'Devuelve None', 'Devuelve 1 de marzo'], answer: 'Sí, ValueError: día inválido' },
      { question: '¿datetime(2024, 12, 25) qué hora tiene?', options: ['00:00:00', '12:00:00', 'Hora actual', 'Error'], answer: '00:00:00' },
      { question: '¿Cómo obtener solo la fecha de un datetime?', options: ['dt.date()', 'dt.to_date()', 'dt.date', 'date(dt)'], answer: 'dt.date()' }
    ],
    challenge: {
      title: 'Próximo cumpleaños',
      prompt: 'Escribe una función dias_hasta_cumple(año_nacimiento, mes, dia) que reciba el año de nacimiento y la fecha de cumpleaños (mes, día), y devuelva los días que faltan para el próximo cumpleaños (a partir de hoy). Si hoy es el cumpleaños, devuelve 0. Usa date.today() y date(año_actual_o_siguiente, mes, dia).',
      starter: 'from datetime import date\n\ndef dias_hasta_cumple(año_nacimiento, mes, dia):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Calcula la fecha de cumpleaños de este año.',
        'Si ya pasó, usa la del año siguiente. Resta date.today().'
      ],
      testCode: `
_fn = locals().get("dias_hasta_cumple")
from datetime import date, timedelta

__TEST_RESULTS__.append({"label": "Criterio: define función dias_hasta_cumple", "ok": callable(_fn), "detail": "Debe existir def dias_hasta_cumple(año_nacimiento, mes, dia):"})

# Fechas relativas a hoy: la prueba vale cualquier día del año.
def _cercana(dias):
    f = date.today() + timedelta(days=dias)
    return f + timedelta(days=1) if (f.month, f.day) == (2, 29) else f

def _esperado(f):
    hoy = date.today()
    cumple = date(hoy.year, f.month, f.day)
    if cumple < hoy:
        cumple = date(hoy.year + 1, f.month, f.day)
    return (cumple - hoy).days

for _etiqueta, _dias in [("Criterio: un cumpleaños dentro de pocos días", 5), ("Criterio: si ya pasó, cuenta hasta el del año que viene", -40), ("Caso borde: hoy es el cumpleaños", 0)]:
    _f = _cercana(_dias)
    try:
        _dio = _fn(1990, _f.month, _f.day)
        _ok, _det = _dio == _esperado(_f), f"Para {_f.day}/{_f.month} devolvió {_dio}, se esperaba {_esperado(_f)}"
    except Exception as _e:
        _ok, _det = False, f"{type(_e).__name__}: {_e}"
    __TEST_RESULTS__.append({"label": _etiqueta, "ok": _ok, "detail": _det})
`
    }
  },
  {
    id: 'A-12',
    trackId: 'A',
    levelId: 12,
    title: 'timedelta: plazos, vencimientos y "días que faltan" (sumar y restar días)',
    isExam: false,
    lesson: [
      {
        title: 'Operaciones con timedelta',
        dialogo: `<p><code>timedelta</code> representa una duración. Permite sumar/restar a fechas y horas:</p>
<ul>
<li><code>timedelta(days=7)</code>: una semana.</li>
<li><code>timedelta(hours=3, minutes=30)</code>: 3h 30min.</li>
<li><code>fecha + timedelta(days=10)</code>: fecha dentro de 10 días.</li>
<li><code>fecha - timedelta(days=5)</code>: fecha hace 5 días.</li>
<li><code>fecha2 - fecha1</code> devuelve un timedelta.</li>
</ul>`
      },
      {
        title: 'Ejemplos de plazos y vencimientos',
        dialogo: `<p>Calcular fecha de vencimiento y días que faltan:</p>`,
        codigo: 'from datetime import date, timedelta\n\nhoy = date.today()\nvencimiento = hoy + timedelta(days=30)\nprint("Vence:", vencimiento)\n\n# Días que faltan\nfalta = vencimiento - hoy\nprint("Días que faltan:", falta.days)\n\n# Alerta si quedan 3 días o menos\nif falta.days <= 3:\n    print("¡URGENTE!")',
        tourSteps: [
          { text: 'timedelta(days=30) suma 30 días a la fecha', line: 4 },
          { text: 'La resta de dos dates da timedelta', line: 7 },
          { text: 'timedelta.days da el número entero de días', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué devuelve (date(2024,1,10) - date(2024,1,1)).days?', options: ['9', '10', '11', 'timedelta'], answer: '9' },
      { question: '¿timedelta(days=-5) es válido?', options: ['No', 'Sí, resta 5 días', 'Solo con weeks', 'Lanza error'], answer: 'Sí, resta 5 días' },
      { question: '¿Cómo sumar 2 semanas a una fecha?', options: ['fecha + timedelta(weeks=2)', 'fecha + 14', 'fecha.add_weeks(2)', 'fecha + timedelta(days=14)'], answer: 'fecha + timedelta(weeks=2)' },
      { question: '¿timedelta tiene atributo .months?', options: ['Sí', 'No, solo days, seconds, microseconds', 'Solo en Python 3.12+', 'Con dateutil'], answer: 'No, solo days, seconds, microseconds' }
    ],
    challenge: {
      title: 'Calculadora de vencimientos',
      prompt: 'Escribe una función calcular_vencimiento(fecha_inicio, dias_plazo, dias_alerta=3) que reciba una date de inicio, días de plazo y días de alerta (por defecto 3). Devuelve un diccionario con: "vencimiento" (date), "dias_restantes" (int), "alerta" (bool: True si dias_restantes <= dias_alerta).',
      starter: 'from datetime import date, timedelta\n\ndef calcular_vencimiento(fecha_inicio, dias_plazo, dias_alerta=3):\n    # Tu código aquí\n    pass\n',
      hints: [
        'vencimiento = fecha_inicio + timedelta(days=dias_plazo).',
        'dias_restantes = (vencimiento - date.today()).days.'
      ],
      testCode: `
_fn = locals().get("calcular_vencimiento")
from datetime import date, timedelta

__TEST_RESULTS__.append({"label": "Criterio: define función calcular_vencimiento", "ok": callable(_fn), "detail": "Debe existir def calcular_vencimiento(fecha_inicio, dias_plazo, dias_alerta=3):"})

# Desde hoy, para que los días restantes no dependan del año en que se pruebe
inicio = date.today()
res = _fn(inicio, 10, 3) if callable(_fn) else {}

__TEST_RESULTS__.append({"label": "Criterio: vencimiento correcto", "ok": res.get("vencimiento") == inicio + timedelta(days=10), "detail": f"Vencimiento: {res.get('vencimiento')}"})
__TEST_RESULTS__.append({"label": "Criterio: días restantes contados desde hoy", "ok": res.get("dias_restantes") == 10, "detail": "Debe incluir dias_restantes"})
__TEST_RESULTS__.append({"label": "Criterio: alerta True si <= dias_alerta", "ok": res.get("alerta") == False, "detail": f"Alerta: {res.get('alerta')} (esperado False con 10 días)"})

# Test alerta True
res2 = _fn(date.today(), 2, 3) if callable(_fn) else {}
__TEST_RESULTS__.append({"label": "Caso borde: alerta True", "ok": res2.get("alerta") == True, "detail": f"Con 2 días y alerta 3 -> True, obtenido: {res2.get('alerta')}"})
`
    }
  },
  {
    id: 'A-13',
    trackId: 'A',
    levelId: 13,
    title: 'strftime y strptime: formatear fechas y leer fechas de un texto',
    isExam: false,
    lesson: [
      {
        title: 'Formatear y parsear fechas',
        dialogo: `<p>Dos operaciones clave:</p>
<ul>
<li><code>strftime(formato)</code>: date/datetime -> string. Códigos: <code>%Y</code> año 4 dígitos, <code>%m</code> mes 2 dígitos, <code>%d</code> día 2 dígitos, <code>%H</code> hora 24h, <code>%M</code> minutos, <code>%S</code> segundos.</li>
<li><code>strptime(string, formato)</code>: string -> datetime. Mismos códigos.</li>
</ul>
<p>Ejemplo: <code>date(2024, 1, 5).strftime("%d/%m/%Y")</code> -> "05/01/2024".</p>`
      },
      {
        title: 'Ejemplos de formatos comunes',
        dialogo: `<p>Formatos habituales en logs y archivos:</p>`,
        codigo: 'from datetime import datetime\n\nfecha = datetime(2024, 3, 15, 14, 30, 45)\nprint("ISO:", fecha.strftime("%Y-%m-%d"))\nprint("Español:", fecha.strftime("%d/%m/%Y %H:%M"))\nprint("Log:", fecha.strftime("%Y%m%d_%H%M%S"))\n\n# Parsear\ntexto = "2024-03-15 14:30:45"\nparseada = datetime.strptime(texto, "%Y-%m-%d %H:%M:%S")\nprint("Parseada:", parseada)',
        tourSteps: [
          { text: '%Y-%m-%d es formato ISO 8601', line: 3 },
          { text: '%d/%m/%Y es formato español día/mes/año', line: 4 },
          { text: 'strptime requiere que el string coincida exactamente', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué código da el mes en 2 dígitos?', options: ['%H (hora)', '%m (mes)', '%B (nombre del mes)', '%b (nombre abreviado)'], answer: '%m (mes)' },
      { question: '¿strptime devuelve date o datetime?', options: ['date', 'datetime', 'time', 'string'], answer: 'datetime' },
      { question: '¿Qué pasa si el string no coincide con el formato?', options: ['Devuelve None', 'Lanza ValueError', 'Devuelve fecha actual', 'Ignora lo extra'], answer: 'Lanza ValueError' },
      { question: '¿Formato para "15/03/2024 14:30"?', options: ['%d/%m/%Y %H:%M', '%Y-%m-%d %H:%M', '%m/%d/%Y %H:%M', '%d-%m-%Y %H:%M'], answer: '%d/%m/%Y %H:%M' }
    ],
    challenge: {
      title: 'Normalizador de fechas',
      prompt: 'Escribe una función normalizar_fecha(texto, formato_entrada, formato_salida="%Y-%m-%d") que reciba un string con una fecha, el formato de entrada y opcionalmente el formato de salida (por defecto ISO). Debe parsear con strptime y formatear con strftime. Si el parseo falla, devuelve None.',
      starter: 'from datetime import datetime\n\ndef normalizar_fecha(texto, formato_entrada, formato_salida="%Y-%m-%d"):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa try/except ValueError alrededor de strptime.',
        'datetime.strptime(texto, formato_entrada).strftime(formato_salida).'
      ],
      testCode: `
_fn = locals().get("normalizar_fecha")
from datetime import datetime

__TEST_RESULTS__.append({"label": "Criterio: define función normalizar_fecha", "ok": callable(_fn), "detail": "Debe existir def normalizar_fecha(texto, formato_entrada, formato_salida):"})

res = _fn("15/03/2024", "%d/%m/%Y") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Criterio: español a ISO", "ok": res == "2024-03-15", "detail": f"Obtenido: {res}"})

res2 = _fn("2024-03-15", "%Y-%m-%d", "%d/%m/%Y") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Criterio: ISO a español", "ok": res2 == "15/03/2024", "detail": f"Obtenido: {res2}"})

res3 = _fn("fecha inválida", "%Y-%m-%d") if callable(_fn) else "error"
__TEST_RESULTS__.append({"label": "Caso borde: formato inválido -> None", "ok": res3 is None, "detail": f"Debe devolver None, obtuvo: {res3}"})
`
    }
  },
  {
    id: 'A-14',
    trackId: 'A',
    levelId: 14,
    title: 'Filtrar archivos por fecha: los de este mes, los modificados en los últimos 7 días',
    isExam: false,
    lesson: [
      {
        title: 'Fechas de archivos con pathlib y datetime',
        dialogo: `<p>Path.stat() devuelve un objeto con timestamps: <code>st_mtime</code> (modificación), <code>st_ctime</code> (creación en Windows, cambio de metadatos en Unix), <code>st_atime</code> (último acceso). Son floats (segundos desde epoch).</p>
<p>Convertimos con <code>datetime.fromtimestamp(ts)</code> o <code>date.fromtimestamp(ts)</code> para comparar con fechas actuales.</p>`
      },
      {
        title: 'Ejemplo: archivos de la última semana',
        dialogo: `<p>Listar archivos modificados en los últimos 7 días:</p>`,
        codigo: 'from pathlib import Path\nfrom datetime import datetime, timedelta\n\ncarpeta = Path("documentos")\nhace_7 = datetime.now() - timedelta(days=7)\n\nfor archivo in carpeta.iterdir():\n    if archivo.is_file():\n        mtime = datetime.fromtimestamp(archivo.stat().st_mtime)\n        if mtime >= hace_7:\n            print(archivo.name, mtime.strftime("%Y-%m-%d %H:%M"))',
        tourSteps: [
          { text: 'stat().st_mtime da timestamp de última modificación', line: 6 },
          { text: 'fromtimestamp convierte a datetime', line: 7 },
          { text: 'Comparamos datetime con datetime', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué timestamp es st_mtime?', options: ['Creación', 'Última modificación', 'Último acceso', 'Cambio de permisos'], answer: 'Última modificación' },
      { question: '¿datetime.fromtimestamp(ts) qué devuelve?', options: ['date', 'datetime', 'float', 'string'], answer: 'datetime' },
      { question: '¿Cómo obtener date desde timestamp?', options: ['date.fromtimestamp(ts)', 'datetime.fromtimestamp(ts).date()', 'Ambas', 'Ninguna'], answer: 'Ambas' },
      { question: '¿st_mtime está en segundos o milisegundos?', options: ['Segundos (float)', 'Milisegundos', 'Microsegundos', 'Nanosegundos'], answer: 'Segundos (float)' }
    ],
    challenge: {
      title: 'Archivos recientes por mes',
      prompt: 'Escribe una función archivos_este_mes(carpeta) que reciba un Path y devuelva una lista con los nombres de archivos (strings) que se modificaron en el mes actual (mismo año y mes que date.today()). Usa stat().st_mtime y datetime.fromtimestamp.',
      starter: 'from pathlib import Path\nfrom datetime import datetime, date\n\ndef archivos_este_mes(carpeta):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Obtén año y mes actual con date.today().year y .month.',
        'Compara mtime.year == año_actual and mtime.month == mes_actual.'
      ],
      testCode: `
_fn = locals().get("archivos_este_mes")
from pathlib import Path
from datetime import datetime, date, timedelta
import tempfile
import os
import time

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    (base / "reciente.txt").write_text("hoy")
    (base / "viejo.txt").write_text("antiguo")
    
    # Poner viejo a hace 2 meses
    viejo = base / "viejo.txt"
    hace_dos_meses = time.time() - 60*24*3600
    os.utime(viejo, (hace_dos_meses, hace_dos_meses))
    
    res = _fn(base) if callable(_fn) else []
    __TEST_RESULTS__.append({"label": "Criterio: define función archivos_este_mes", "ok": callable(_fn), "detail": "Debe existir def archivos_este_mes(carpeta):"})
    __TEST_RESULTS__.append({"label": "Criterio: solo archivos de este mes", "ok": "reciente.txt" in res and "viejo.txt" not in res, "detail": f"Obtenido: {res}"})
    (Path(tmp) / "vacia").mkdir()
    __TEST_RESULTS__.append({"label": "Caso borde: carpeta vacía", "ok": callable(_fn) and _fn(Path(tmp) / "vacia") == [], "detail": "Debe devolver lista vacía"})
`
    }
  },
  {
    id: 'A-15',
    trackId: 'A',
    levelId: 15,
    title: 're: qué es una expresión regular, search, match y fullmatch',
    isExam: false,
    lesson: [
      {
        title: 'Expresiones regulares con re',
        dialogo: `<p>El módulo <code>re</code> permite buscar patrones en texto. Tres funciones principales:</p>
<ul>
<li><code>re.search(patron, texto)</code>: busca en cualquier posición, devuelve Match o None.</li>
<li><code>re.match(patron, texto)</code>: solo al inicio del string, devuelve Match o None.</li>
<li><code>re.fullmatch(patron, texto)</code>: el string completo debe coincidir, devuelve Match o None.</li>
</ul>
<p>Un objeto Match tiene <code>.group()</code> (todo lo coincidido) y <code>.groups()</code> (tupla de grupos).</p>`
      },
      {
        title: 'Ejemplos de búsqueda',
        dialogo: `<p>Diferencias entre search, match y fullmatch:</p>`,
        codigo: 'import re\n\ntexto = "Error 404 en /api/users"\nprint("search:", re.search(r"\\d+", texto).group())\nprint("match:", re.match(r"\\d+", texto))\nprint("fullmatch:", re.fullmatch(r".*", texto).group())\n\n# Con grupos\nm = re.search(r"Error (\\d+)", texto)\nif m:\n    print("Código:", m.group(1))',
        tourSteps: [
          { text: 'search encuentra 404 en medio del texto', line: 3 },
          { text: 'match devuelve None porque no empieza por dígito', line: 4 },
          { text: 'fullmatch coincide con todo el string', line: 5 },
          { text: 'group(1) captura lo que está entre paréntesis', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿re.match busca en todo el string?', options: ['Sí', 'No, solo al inicio', 'Solo al final', 'En líneas pares'], answer: 'No, solo al inicio' },
      { question: '¿Qué devuelve re.search si no encuentra nada?', options: ['""', '[]', 'None', 'False'], answer: 'None' },
      { question: '¿fullmatch("abc", "abc") coincide?', options: ['Sí', 'No', 'Solo con ^$', 'Depende'], answer: 'Sí' },
      { question: '¿Cómo obtener el texto completo coincidido?', options: ['m.group(0)', 'm.group()', 'Ambas', 'm.text'], answer: 'Ambas' }
    ],
    challenge: {
      title: 'Validador de códigos',
      prompt: 'Escribe una función extraer_codigo(texto) que busque un patrón "COD-XXXX" donde XXXX son exactamente 4 dígitos. Debe usar re.search. Si lo encuentra, devuelve el código completo (ej. "COD-1234"); si no, devuelve None.',
      starter: 'import re\n\ndef extraer_codigo(texto):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Patrón: r"COD-\\d{4}".',
        'Usa m.group() si hay match.'
      ],
      testCode: `
_fn = locals().get("extraer_codigo")
import re

__TEST_RESULTS__.append({"label": "Criterio: define función extraer_codigo", "ok": callable(_fn), "detail": "Debe existir def extraer_codigo(texto):"})

res = _fn("El código es COD-1234 para este producto") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Criterio: encuentra COD-1234", "ok": res == "COD-1234", "detail": f"Obtenido: {res}"})

res2 = _fn("COD-12345 es muy largo") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Criterio: no coincide 5 dígitos", "ok": res2 is None, "detail": f"Debe ser None, obtuvo: {res2}"})

res3 = _fn("Sin código aquí") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Caso borde: sin patrón -> None", "ok": res3 is None, "detail": "Debe devolver None"})
`
    }
  },
  {
    id: 'A-16',
    trackId: 'A',
    levelId: 16,
    title: 're: grupos de captura y grupos con nombre (?P<nombre>...)',
    isExam: false,
    lesson: [
      {
        title: 'Grupos de captura',
        dialogo: `<p>Los paréntesis <code>(...)</code> crean grupos de captura. <code>group(1)</code>, <code>group(2)</code>... acceden a cada uno. <code>groups()</code> devuelve tupla con todos.</p>
<p>Grupos con nombre: <code>(?P<nombre>patron)</code>. Se accede con <code>group("nombre")</code> o <code>groupdict()</code> (diccionario).</p>`
      },
      {
        title: 'Ejemplo con grupos nombrados',
        dialogo: `<p>Parsear una línea de log con fecha, nivel y mensaje:</p>`,
        codigo: 'import re\n\nlog = "2024-03-15 14:30:45 ERROR Conexión fallida"\npatron = r"(?P<fecha>\\d{4}-\\d{2}-\\d{2}) (?P<hora>\\d{2}:\\d{2}:\\d{2}) (?P<nivel>\\w+) (?P<mensaje>.+)"\nm = re.match(patron, log)\nif m:\n    print(m.group("fecha"))\n    print(m.group("nivel"))\n    print(m.groupdict())',
        tourSteps: [
          { text: '?P<nombre> nombra el grupo', line: 3 },
          { text: 'group("nombre") accede por nombre', line: 6 },
          { text: 'groupdict() devuelve dict con todos los grupos', line: 8 }
        ]
      }
    ],
    quiz: [
      { question: '¿Cuántos grupos tiene r"(a)(b)(c)"?', options: ['1', '2', '3', '0'], answer: '3' },
      { question: '¿groupdict() incluye grupos sin nombre?', options: ['Sí, con números', 'No, solo nombrados', 'Solo si hay al menos uno nombrado', 'Devuelve lista'], answer: 'No, solo nombrados' },
      { question: '¿Cómo nombrar un grupo?', options: ['(?nombre:patron)', '(?P<nombre>patron)', '(nombre=patron)', '<nombre>patron'], answer: '(?P<nombre>patron)' },
      { question: '¿group(0) qué devuelve?', options: ['Primer grupo', 'Todo el match', 'Último grupo', 'Número de grupos'], answer: 'Todo el match' }
    ],
    challenge: {
      title: 'Parsear línea de factura',
      prompt: 'Escribe una función parsear_factura(linea) que reciba un string con formato "FACT-2024-00123 CLIENTE-456 1250.50" y use re con grupos nombrados para extraer: "numero" (2024-00123), "cliente" (456), "importe" (1250.50 como float). Devuelve dict con esas claves o None si no coincide.',
      starter: 'import re\n\ndef parsear_factura(linea):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Patrón: r"FACT-(?P<numero>\\d{4}-\\d{5}) CLIENTE-(?P<cliente>\\d+) (?P<importe>\\d+\\.\\d{2})".',
        'Convierte importe con float(m.group("importe")).'
      ],
      testCode: `
_fn = locals().get("parsear_factura")
import re

__TEST_RESULTS__.append({"label": "Criterio: define función parsear_factura", "ok": callable(_fn), "detail": "Debe existir def parsear_factura(linea):"})

res = _fn("FACT-2024-00123 CLIENTE-456 1250.50") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Criterio: extrae campos correctos", "ok": res == {"numero": "2024-00123", "cliente": "456", "importe": 1250.50}, "detail": f"Obtenido: {res}"})

res2 = _fn("FACT-2023-99999 CLIENTE-1 100.00") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Criterio: otro formato válido", "ok": res2 == {"numero": "2023-99999", "cliente": "1", "importe": 100.0}, "detail": f"Obtenido: {res2}"})

res3 = _fn("INVALIDO") if callable(_fn) else None
__TEST_RESULTS__.append({"label": "Caso borde: formato inválido -> None", "ok": res3 is None, "detail": "Debe devolver None"})
`
    }
  },
  {
    id: 'A-17',
    trackId: 'A',
    levelId: 17,
    title: 're: extraer información de logs (fechas, IPs, niveles ERROR/WARN, códigos de estado)',
    isExam: false,
    lesson: [
      {
        title: 'Patrones comunes en logs',
        dialogo: `<p>Logs típicos tienen estructura repetitiva. Patrones útiles:</p>
<ul>
<li>IP: <code>\\d{1,3}(?:\\.\\d{1,3}){3}</code> (simplificado).</li>
<li>Fecha ISO: <code>\\d{4}-\\d{2}-\\d{2}</code>.</li>
<li>Nivel: <code>(ERROR|WARN|INFO|DEBUG)</code>.</li>
<li>Código HTTP: <code>\\b(?:2\\d{2}|3\\d{2}|4\\d{2}|5\\d{2})\\b</code>.</li>
</ul>
<p><code>re.findall(patron, texto)</code> devuelve todas las coincidencias (lista de strings o tuplas si hay grupos).</p>`
      },
      {
        title: 'Ejemplo: extraer errores de un log',
        dialogo: `<p>Buscar líneas con ERROR y extraer IP y timestamp:</p>`,
        codigo: 'import re\n\nlog = """2024-03-15 10:00:00 INFO 192.168.1.1 GET /api 200\n2024-03-15 10:01:00 ERROR 192.168.1.5 POST /login 401\n2024-03-15 10:02:00 WARN 10.0.0.1 GET /data 200\n2024-03-15 10:03:00 ERROR 192.168.1.5 GET /admin 403"""\n\npatron = r"(?P<fecha>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}) (?P<nivel>ERROR|WARN) (?P<ip>\\d+(?:\\.\\d+){3})"\nfor m in re.finditer(patron, log):\n    print(m.groupdict())',
        tourSteps: [
          { text: 'finditer devuelve iterador de Match objects', line: 7 },
          { text: 'Patrón IP simplificado: \\d+(?:\\.\\d+){3}', line: 5 },
          { text: 'Nivel capturado como grupo ERROR|WARN', line: 5 }
        ]
      }
    ],
    quiz: [
      { question: '¿re.findall con grupos devuelve?', options: ['Lista de strings', 'Lista de tuplas', 'Lista de dicts', 'Match object'], answer: 'Lista de tuplas' },
      { question: '¿finditer vs findall?', options: ['finditer da Match objects', 'findall da Match objects', 'Son iguales', 'finditer es más lento'], answer: 'finditer da Match objects' },
      { question: '¿Patrón para IP simplificada?', options: ['\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}', '\\d+\\.\\d+\\.\\d+\\.\\d+', '\\d+(?:\\.\\d+){3}', 'Todas'], answer: 'Todas' },
      { question: '¿\\b en regex qué significa?', options: ['Inicio de línea', 'Fin de línea', 'Límite de palabra', 'Cualquier espacio'], answer: 'Límite de palabra' }
    ],
    challenge: {
      title: 'Analizador de log simple',
      prompt: 'Escribe una función analizar_log(texto) que reciba un string multilínea con logs y devuelva un diccionario con: "errores" (lista de dicts con fecha, ip, código para líneas ERROR), "warns" (igual para WARN), "total_lineas" (int). Usa re.finditer con patrón que capture fecha, nivel, IP y código de estado (3 dígitos).',
      starter: 'import re\n\ndef analizar_log(texto):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Patrón: r"(?P<fecha>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}) (?P<nivel>ERROR|WARN) (?P<ip>\\d+(?:\\.\\d+){3}) .*? (?P<codigo>\\d{3})".',
        'Itera con finditer y clasifica por m.group("nivel").'
      ],
      testCode: `
_fn = locals().get("analizar_log")
import re

__TEST_RESULTS__.append({"label": "Criterio: define función analizar_log", "ok": callable(_fn), "detail": "Debe existir def analizar_log(texto):"})

log = """2024-03-15 10:00:00 INFO 192.168.1.1 GET /api 200
2024-03-15 10:01:00 ERROR 192.168.1.5 POST /login 401
2024-03-15 10:02:00 WARN 10.0.0.1 GET /data 200
2024-03-15 10:03:00 ERROR 192.168.1.5 GET /admin 403"""

res = _fn(log) if callable(_fn) else {}
__TEST_RESULTS__.append({"label": "Criterio: extrae 2 errores", "ok": len(res.get("errores", [])) == 2, "detail": f"Errores: {len(res.get('errores', []))}"})
__TEST_RESULTS__.append({"label": "Criterio: extrae 1 warn", "ok": len(res.get("warns", [])) == 1, "detail": f"Warns: {len(res.get('warns', []))}"})
__TEST_RESULTS__.append({"label": "Criterio: total_lineas = 4", "ok": res.get("total_lineas") == 4, "detail": f"Total: {res.get('total_lineas')}"})
__TEST_RESULTS__.append({"label": "Caso borde: log vacío", "ok": callable(_fn) and _fn("") == {"errores": [], "warns": [], "total_lineas": 0}, "detail": "Debe devolver estructura vacía"})
`
    }
  },
  {
    id: 'A-18',
    trackId: 'A',
    levelId: 18,
    title: 'Scripts tolerantes a fallos: try/except por archivo y un informe de los que fallaron',
    isExam: false,
    lesson: [
      {
        title: 'Manejo de errores por archivo',
        dialogo: `<p>Al procesar muchos archivos, uno corrupto o con permisos no debe detener el lote. Patrón robusto:</p>
<ul>
<li>Envuelve el procesamiento de <strong>cada archivo</strong> en su propio try/except.</li>
<li>Captura <code>Exception</code> (o específicas: OSError, ValueError...).</li>
<li>Registra el error (nombre archivo, tipo, mensaje) en una lista.</li>
<li>Continúa con el siguiente archivo.</li>
<li>Al final, devuelve resultados + lista de fallos.</li>
</ul>`
      },
      {
        title: 'Ejemplo: procesar lote con informe de fallos',
        dialogo: `<p>Leer varios JSON y reportar cuáles fallan:</p>`,
        codigo: 'from pathlib import Path\nimport json\n\ndef procesar_lote(carpeta):\n    resultados = {}\n    fallos = []\n    for archivo in carpeta.glob("*.json"):\n        try:\n            datos = json.loads(archivo.read_text())\n            resultados[archivo.name] = datos\n        except Exception as e:\n            fallos.append({"archivo": archivo.name, "error": type(e).__name__, "mensaje": str(e)})\n    return {"ok": resultados, "fallos": fallos}',
        tourSteps: [
          { text: 'try/except DENTRO del bucle, por archivo', line: 6 },
          { text: 'Captura Exception para atrapar cualquier error', line: 8 },
          { text: 'Registra info útil para depurar', line: 9 },
          { text: 'Devuelve ambos: éxitos y fallos', line: 11 }
        ]
      }
    ],
    quiz: [
      { question: '¿Dónde debe ir el try/except al procesar lote?', options: ['Fuera del bucle', 'Dentro del bucle, por archivo', 'Solo en la función principal', 'No hace falta'], answer: 'Dentro del bucle, por archivo' },
      { question: '¿Qué captura except Exception as e?', options: ['Solo ValueError', 'Todos los errores excepto SystemExit/KeyboardInterrupt', 'Solo OSError', 'Solo errores de sintaxis'], answer: 'Todos los errores excepto SystemExit/KeyboardInterrupt' },
      { question: '¿type(e).__name__ qué da?', options: ['Mensaje de error', 'Nombre de la clase de excepción', 'Traceback completo', 'Código de error'], answer: 'Nombre de la clase de excepción' },
      { question: '¿str(e) qué devuelve?', options: ['Tipo de error', 'Mensaje legible', 'Archivo origen', 'Línea de error'], answer: 'Mensaje legible' }
    ],
    challenge: {
      title: 'Procesador robusto de CSV',
      prompt: 'Escribe una función procesar_csvs(carpeta) que reciba un Path, lea todos los .csv (archivo.read_text()), intente parsearlos con csv.reader (import csv), y devuelva {"ok": {nombre: num_filas}, "fallos": [{"archivo", "error", "mensaje"}]}. Usa try/except por archivo. Si un CSV está malformado, regístralo en fallos y continúa.',
      starter: 'from pathlib import Path\nimport csv\n\ndef procesar_csvs(carpeta):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Usa csv.reader(archivo.read_text().splitlines()) para parsear.',
        'Cuenta filas con sum(1 for _ in reader).'
      ],
      testCode: `
_fn = locals().get("procesar_csvs")
from pathlib import Path
import tempfile
import csv

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    # CSV válido
    with open(base / "ok.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["a", "b"])
        w.writerow([1, 2])
        w.writerow([3, 4])
    # CSV malformado (comilla sin cerrar)
    (base / "malo.csv").write_text('a,b\\n"1,2\\n3,4')
    # No CSV
    (base / "otro.txt").write_text("texto")
    
    res = _fn(base) if callable(_fn) else {}
    __TEST_RESULTS__.append({"label": "Criterio: define función procesar_csvs", "ok": callable(_fn), "detail": "Debe existir def procesar_csvs(carpeta):"})
    __TEST_RESULTS__.append({"label": "Criterio: ok.csv tiene 3 filas (con header)", "ok": res.get("ok", {}).get("ok.csv") == 3, "detail": f"Filas ok.csv: {res.get('ok', {}).get('ok.csv')}"})
    __TEST_RESULTS__.append({"label": "Criterio: malo.csv en fallos", "ok": any(f["archivo"] == "malo.csv" for f in res.get("fallos", [])), "detail": f"Fallos: {res.get('fallos', [])}"})
    __TEST_RESULTS__.append({"label": "Caso borde: carpeta sin CSV", "ok": callable(_fn) and _fn(Path(tmp) / "vacia") == {"ok": {}, "fallos": []}, "detail": "Debe devolver estructura vacía"})
`
    }
  },
  {
    id: 'A-19',
    trackId: 'A',
    levelId: 19,
    title: 'Leer y escribir archivos de texto línea a línea con with open (y modo append)',
    isExam: false,
    lesson: [
      {
        title: 'with open: lectura y escritura segura',
        dialogo: `<p><code>with open(ruta, modo) as f:</code> abre el archivo y garantiza cierre automático (incluso si hay error). Modos principales:</p>
<ul>
<li><code>"r"</code>: leer (por defecto).</li>
<li><code>"w"</code>: escribir (trunca/crea).</li>
<li><code>"a"</code>: append (añade al final, crea si no existe).</li>
<li><code>"r+"</code>, <code>"w+"</code>, <code>"a+"</code>: lectura+escritura.</li>
</ul>
<p>Para texto, añade <code>encoding="utf-8"</code> siempre.</p>`
      },
      {
        title: 'Línea a línea y append',
        dialogo: `<p>Leer línea a línea y escribir en append:</p>`,
        codigo: 'from pathlib import Path\n\n# Leer línea a línea\nwith open("entrada.txt", "r", encoding="utf-8") as f:\n    for linea in f:\n        print(linea.rstrip("\\n"))\n\n# Escribir append\nwith open("salida.log", "a", encoding="utf-8") as f:\n    f.write("Nueva línea\\n")\n    f.write("Otra más\\n")',
        tourSteps: [
          { text: 'for linea in f itera línea a línea eficientemente', line: 4 },
          { text: 'rstrip("\\n") quita el salto de línea final', line: 5 },
          { text: 'Modo "a" añade sin borrar lo anterior', line: 8 },
          { text: 'write no añade \\n automático, hay que ponerlo', line: 9 }
        ]
      }
    ],
    quiz: [
      { question: '¿Qué hace modo "w" si el archivo existe?', options: ['Añade al final', 'Trunca (borra contenido)', 'Falla', 'Crea backup'], answer: 'Trunca (borra contenido)' },
      { question: '¿with open garantiza cierre?', options: ['Solo si no hay error', 'Sí, siempre (incluso con excepción)', 'Solo en Python 3.10+', 'No, hay que cerrar manual'], answer: 'Sí, siempre (incluso con excepción)' },
      { question: '¿Cómo leer todas las líneas en lista?', options: ['f.read()', 'f.readlines()', 'list(f)', 'Todas'], answer: 'Todas' },
      { question: '¿encoding="utf-8" es obligatorio?', options: ['Sí siempre', 'Recomendado para texto', 'Solo en Windows', 'Solo para emojis'], answer: 'Recomendado para texto' }
    ],
    challenge: {
      title: 'Filtro de líneas a archivo',
      prompt: 'Escribe una función filtrar_lineas(entrada, salida, palabra) que lea el archivo entrada línea a línea, y escriba en salida (modo append) solo las líneas que contengan la palabra (case-insensitive). Devuelve el número de líneas escritas. Usa with open para ambos archivos.',
      starter: 'from pathlib import Path\n\ndef filtrar_lineas(entrada, salida, palabra):\n    # Tu código aquí\n    pass\n',
      hints: [
        'Abre entrada en "r" y salida en "a", ambos con encoding="utf-8".',
        'Comprueba: if palabra.lower() in linea.lower():'
      ],
      testCode: `
_fn = locals().get("filtrar_lineas")
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp)
    entrada = base / "entrada.txt"
    salida = base / "salida.txt"
    entrada.write_text("Línea uno\\nLínea dos ERROR\\nLínea tres\\nError en cuatro\\nQUINTA", encoding="utf-8")
    
    n = _fn(entrada, salida, "error") if callable(_fn) else -1
    lineas_salida = salida.read_text(encoding="utf-8").strip().split("\\n") if salida.exists() else []
    
    __TEST_RESULTS__.append({"label": "Criterio: define función filtrar_lineas", "ok": callable(_fn), "detail": "Debe existir def filtrar_lineas(entrada, salida, palabra):"})
    __TEST_RESULTS__.append({"label": "Criterio: escribe 2 líneas (case-insensitive)", "ok": n == 2 and len(lineas_salida) == 2, "detail": f"Escritas: {n}, líneas: {lineas_salida}"})
    __TEST_RESULTS__.append({"label": "Criterio: modo append (segunda llamada suma)", "ok": callable(_fn) and _fn(entrada, salida, "error") == 2 and len(salida.read_text(encoding="utf-8").strip().split("\\n")) == 4, "detail": "Segunda llamada debe añadir 2 más"})
    __TEST_RESULTS__.append({"label": "Caso borde: palabra no encontrada", "ok": callable(_fn) and _fn(entrada, base / "vacia.txt", "xyz") == 0, "detail": "Debe devolver 0"})
`
    }
  },
  {
    id: 'A-20',
    trackId: 'A',
    levelId: 20,
    title: 'EXAMEN SITUACIONAL · El pipeline de los logs del servidor',
    isExam: true,
    exam: {
      scenario: 'Tienes un archivo de log del servidor (server.log) con miles de líneas en formato mixto: algunas líneas siguen el patrón "2024-03-15 14:30:45 ERROR 192.168.1.1 GET /api/users 500", otras usan formato ISO "2024-03-15T14:30:45Z WARN 10.0.0.5 POST /login 401", y otras vienen truncadas o corruptas (falta IP, fecha inválida, nivel desconocido). Tu misión: extraer solo las líneas de nivel ERROR, parsear su fecha (aceptando ambos formatos), IP y código de estado HTTP; contar cuántos errores por código (500, 502, 503, 404, etc.); cruzar con la fecha para agrupar por día; y generar un informe JSON en disco con estructura {"por_dia": {"2024-03-15": {"500": 3, "404": 1}}, "total_errores": 4, "ips_unicas": ["192.168.1.1", "10.0.0.5"]}. El script debe ser tolerante: líneas que no parseen se ignoran y registran en "lineas_invalidas" (lista de números de línea). Usa re, datetime, pathlib y try/except por línea.',
      criteria: [
        'Criterio 1: Lee el archivo línea a línea con with open.',
        'Criterio 2: Usa re para extraer fecha, nivel, IP y código solo de líneas ERROR.',
        'Criterio 3: Acepta dos formatos de fecha: "YYYY-MM-DD HH:MM:SS" y "YYYY-MM-DDTHH:MM:SSZ".',
        'Criterio 4: Genera informe.json con por_dia, total_errores, ips_unicas, lineas_invalidas.'
      ],
      restrictions: [
        'Restricción 1: Debe importar re (academy_imports(__USER_SOURCE__, ["re"])).',
        'Restricción 2: Debe usar datetime (academy_uses_module(__USER_SOURCE__, "datetime")).',
        'Restricción 3: Debe usar try/except (academy_has_try y academy_has_except).',
        'Restricción 4: Prohibido eval() y exec().'
      ],
      referenceSolution: `from pathlib import Path
import re
import json
from datetime import datetime

def procesar_logs(ruta_log, ruta_salida):
    ruta_log = Path(ruta_log)
    ruta_salida = Path(ruta_salida)
    
    patron1 = re.compile(r"(?P<fecha>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}) ERROR (?P<ip>\\d+(?:\\.\\d+){3}) .*? (?P<codigo>\\d{3})")
    patron2 = re.compile(r"(?P<fecha>\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z) ERROR (?P<ip>\\d+(?:\\.\\d+){3}) .*? (?P<codigo>\\d{3})")
    
    por_dia = {}
    ips_unicas = set()
    total_errores = 0
    lineas_invalidas = []
    
    with open(ruta_log, "r", encoding="utf-8") as f:
        for num_linea, linea in enumerate(f, 1):
            linea = linea.strip()
            if not linea:
                continue
            try:
                m = patron1.search(linea) or patron2.search(linea)
                if not m:
                    lineas_invalidas.append(num_linea)
                    continue
                
                fecha_str = m.group("fecha")
                ip = m.group("ip")
                codigo = m.group("codigo")
                
                # Parsear fecha
                if "T" in fecha_str:
                    fecha = datetime.strptime(fecha_str, "%Y-%m-%dT%H:%M:%SZ").date()
                else:
                    fecha = datetime.strptime(fecha_str, "%Y-%m-%d %H:%M:%S").date()
                
                dia_key = fecha.isoformat()
                if dia_key not in por_dia:
                    por_dia[dia_key] = {}
                por_dia[dia_key][codigo] = por_dia[dia_key].get(codigo, 0) + 1
                ips_unicas.add(ip)
                total_errores += 1
            except Exception:
                lineas_invalidas.append(num_linea)
    
    informe = {
        "por_dia": por_dia,
        "total_errores": total_errores,
        "ips_unicas": sorted(list(ips_unicas)),
        "lineas_invalidas": lineas_invalidas
    }
    
    ruta_salida.write_text(json.dumps(informe, indent=2))
    return informe
`,
      trapSolution: `def procesar_logs(ruta_log, ruta_salida):
    return {"por_dia": {}, "total_errores": 0, "ips_unicas": [], "lineas_invalidas": []}
`
    },
    lesson: [
      {
        title: 'El enunciado de la prueba',
        dialogo: `<p>En los exámenes esta fase se oculta: el alumno entra directo a resolver.</p>`
      }
    ],
    quiz: [
      { question: '¿Cómo abrir archivo para leer línea a línea?', options: ['open(ruta).read()', 'with open(ruta) as f: for linea in f:', 'Path(ruta).read_text()', 'Todas'], answer: 'with open(ruta) as f: for linea in f:' },
      { question: '¿re.compile sirve para?', options: ['Compilar patrón y reusarlo', 'Buscar más rápido', 'Ambas', 'Solo para findall'], answer: 'Compilar patrón y reusarlo' },
      { question: '¿datetime.strptime con formato ISO "Z"?', options: ['%Y-%m-%dT%H:%M:%SZ', '%Y-%m-%d %H:%M:%S', '%Y/%m/%d %H:%M:%S', '%d-%m-%Y %H:%M:%S'], answer: '%Y-%m-%dT%H:%M:%SZ' }
    ],
    challenge: {
      title: 'Examen · Pipeline de logs del servidor',
      prompt: 'Situación: Archivo server.log con líneas mixtas (algunas "2024-03-15 14:30:45 ERROR 192.168.1.1 GET /api 500", otras "2024-03-15T14:30:45Z ERROR 10.0.0.5 POST /login 401", otras corruptas). Requisitos técnicos: 1) Lee línea a línea con with open. 2) Usa re para extraer fecha, IP, código solo de líneas ERROR. 3) Acepta dos formatos de fecha (con espacio y con T/Z). 4) Agrupa por día, cuenta por código, IPs únicas. 5) Líneas que no parseen -> lineas_invalidas (números de línea). 6) Genera informe.json. 7) try/except por línea. Función: procesar_logs(ruta_log, ruta_salida) -> dict con el informe.',
      starter: 'from pathlib import Path\nimport re\nimport json\nfrom datetime import datetime\n\ndef procesar_logs(ruta_log, ruta_salida):\n    # Tu código aquí\n    pass\n',
      hints: [],
      setupCode: `from pathlib import Path

BASE = Path("/tmp/academia/A-20")
if BASE.exists():
    import shutil
    shutil.rmtree(BASE, ignore_errors=True)
BASE.mkdir(parents=True, exist_ok=True)

log_content = """2024-03-15 14:30:45 ERROR 192.168.1.1 GET /api/users 500
2024-03-15 14:31:00 INFO 192.168.1.1 GET /health 200
2024-03-15T14:32:00Z ERROR 10.0.0.5 POST /login 401
2024-03-15 14:33:00 ERROR 192.168.1.1 GET /api/data 500
2024-03-16 09:00:00 ERROR 192.168.1.50 GET /admin 404
2024-03-16T09:01:00Z WARN 10.0.0.1 GET /test 200
LINEA CORRUPTA SIN FORMATO
2024-03-15 14:35:00 ERROR 192.168.1.1 POST /api/users 502
2024-13-45 12:00:00 ERROR 1.2.3.4 GET /bad 500
"""
(BASE / "server.log").write_text(log_content, encoding="utf-8")
`,
      cleanupCode: `from pathlib import Path
import shutil

BASE = Path("/tmp/academia/A-20")
if BASE.exists():
    shutil.rmtree(BASE, ignore_errors=True)
`,
      testCode: `
_src = __USER_SOURCE__

__TEST_RESULTS__.append({
    "label": "Restricción: importa re",
    "ok": academy_imports(_src, ["re"]),
    "detail": "Debe importar re"
})
__TEST_RESULTS__.append({
    "label": "Restricción: usa datetime",
    "ok": academy_uses_module(_src, "datetime"),
    "detail": "Debe usar datetime"
})
__TEST_RESULTS__.append({
    "label": "Restricción: usa try/except",
    "ok": academy_has_try(_src) and academy_has_except(_src),
    "detail": "Debe usar try/except por línea"
})
__TEST_RESULTS__.append({
    "label": "Restricción: sin eval ni exec",
    "ok": not academy_uses_calls(_src, ["eval", "exec"]),
    "detail": "eval y exec están prohibidos"
})

from pathlib import Path
import json

BASE = Path("/tmp/academia/A-20")
salida = BASE / "informe.json"
if salida.exists():
    salida.unlink()

_fn = locals().get("procesar_logs")
resultado = _fn(BASE / "server.log", salida) if callable(_fn) else {}

__TEST_RESULTS__.append({
    "label": "Criterio 1: lee con with open",
    "ok": academy_has_with_open(_src),
    "detail": "Debe usar with open para leer el log"
})

__TEST_RESULTS__.append({
    "label": "Criterio 2: extrae solo ERROR con re",
    "ok": resultado.get("total_errores") == 5,
    "detail": f"Total errores: {resultado.get('total_errores')} (esperado 5)"
})

__TEST_RESULTS__.append({
    "label": "Criterio 3: acepta dos formatos de fecha",
    "ok": "2024-03-15" in resultado.get("por_dia", {}) and "2024-03-16" in resultado.get("por_dia", {}),
    "detail": f"Días: {list(resultado.get('por_dia', {}).keys())}"
})

__TEST_RESULTS__.append({
    "label": "Criterio 4: genera informe.json correcto",
    "ok": salida.exists() and json.loads(salida.read_text()) == resultado,
    "detail": "Informe.json coincide con retorno"
})

__TEST_RESULTS__.append({
    "label": "Caso borde: lineas_invalidas incluye líneas corruptas",
    "ok": 7 in resultado.get("lineas_invalidas", []) and 9 in resultado.get("lineas_invalidas", []),
    "detail": f"Inválidas: {resultado.get('lineas_invalidas', [])}"
})

__TEST_RESULTS__.append({
    "label": "Caso borde: ips_unicas ordenadas y únicas",
    "ok": resultado.get("ips_unicas") == ["10.0.0.5", "192.168.1.1", "192.168.1.50"],
    "detail": f"IPs: {resultado.get('ips_unicas', [])}"
})
`
    }
  }
]