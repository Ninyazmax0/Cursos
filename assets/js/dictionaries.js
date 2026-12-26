/**
 * Biblioteca de Comandos - Status Code 418
 *
 * Fuente canónica de definiciones para el diccionario interactivo.
 * Cada curso consulta `window.globalDictionary[<lenguaje>][<comando>]` como
 * respaldo cuando el comando no está en su diccionario local.
 *
 * Formato de cada entrada:
 *   title   -> nombre legible del comando
 *   desc    -> explicación en HTML
 *   example -> ejemplo de código
 *   ref     -> nivel del curso donde se vio por primera vez
 *
 * Lenguajes: python, ruby, web, database, intro
 */
/**
 * Busca la definición de un comando.
 * Prioridad: diccionario local del curso -> biblioteca global -> coincidencia
 * sin distinguir mayúsculas (SELECT y select son el mismo comando).
 *
 * @param {string} lang      identificador del lenguaje (python, ruby, web, database, intro)
 * @param {string} word      comando tal y como aparece en el código
 * @param {object} localDocs diccionario local del curso (opcional)
 * @returns {object|null}    { title, desc, example, ref } o null
 */
window.lookupDictionary = function (lang, word, localDocs) {
    if (!word) return null;

    const global = (window.globalDictionary && window.globalDictionary[lang]) || {};
    const local = localDocs || {};

    if (local[word]) return local[word];
    if (global[word]) return global[word];

    const needle = String(word).toLowerCase();

    for (const key of Object.keys(local)) {
        if (key.toLowerCase() === needle) return local[key];
    }
    for (const key of Object.keys(global)) {
        if (key.toLowerCase() === needle) return global[key];
    }

    return null;
};

/**
 * Devuelve la biblioteca completa de un lenguaje, lista para pintarse.
 * @param {string} lang
 * @returns {Array<{key: string, doc: object}>}
 */
window.getDictionaryLibrary = function (lang) {
    const global = (window.globalDictionary && window.globalDictionary[lang]) || {};
    return Object.keys(global)
        .sort()
        .map(key => ({ key, doc: global[key] }));
};

/**
 * Mantiene el resaltado de la leccion compatible con Monaco antiguo y moderno.
 * Monaco 0.33 usa deltaDecorations; createDecorationsCollection llego despues.
 */
window.setLessonCodeDecorations = function (editor, decorations) {
    if (!editor) return;

    const state = window.lessonCodeDecorationState || (window.lessonCodeDecorationState = {
        editor: null,
        collection: null,
        ids: []
    });

    if (state.editor !== editor) {
        state.editor = editor;
        state.collection = null;
        state.ids = [];
    }

    if (typeof editor.createDecorationsCollection === 'function') {
        if (!state.collection) state.collection = editor.createDecorationsCollection();
        state.collection.set(decorations);
    } else {
        state.ids = editor.deltaDecorations(state.ids, decorations);
    }
};

window.clearLessonCodeDecorations = function () {
    const state = window.lessonCodeDecorationState;
    if (!state || !state.editor) return;

    if (state.collection) state.collection.clear();
    else if (state.ids.length) state.editor.deltaDecorations(state.ids, []);

    state.editor = null;
    state.collection = null;
    state.ids = [];
};

/**
 * Pinta la biblioteca completa de comandos de un lenguaje en el panel de la leccion.
 * @param {string} lang      python, ruby, web, database, intro
 * @param {string} langName  nombre legible del lenguaje
 * @param {string} backCall  expresion para volver al contenido anterior
 */
window.renderDictionaryLibrary = function (lang, langName, backCall) {
    const contentDiv = document.getElementById('lesson-content');
    if (!contentDiv) return;

    const items = window.getDictionaryLibrary(lang);
    const restore = backCall || 'restoreLessonContent()';

    const cards = items.map(item => `
        <details class="glass rounded-xl border border-white/10 overflow-hidden">
            <summary class="cursor-pointer select-none px-5 py-3 flex items-center justify-between gap-4 hover:bg-white/5 transition">
                <span class="font-mono text-accent font-bold text-sm">${item.key}</span>
                <span class="text-xs text-gray-400 text-right">${item.doc.title || ''} &middot; ${item.doc.ref || ''}</span>
            </summary>
            <div class="px-5 pb-5">
                <div class="prose prose-invert prose-p:leading-relaxed text-gray-300 mb-4">${item.doc.desc || ''}</div>
                <div class="bg-black/40 rounded-lg p-4 font-mono text-sm border-l-4 border-accent shadow-inner overflow-x-auto">
                    <pre class="bg-transparent m-0 p-0"><code class="text-blue-300">${item.doc.example || ''}</code></pre>
                </div>
            </div>
        </details>
    `).join('');

    contentDiv.innerHTML = `
        <div class="mb-4">
            <button onclick="${restore}" class="btn-secondary flex items-center gap-2 mb-6 px-4 py-2 text-sm bg-accent/20 border-accent/40 hover:bg-accent/40 text-accent transition">
                <i data-lucide="arrow-left" class="w-4 h-4"></i> Regresar a la Lección General
            </button>
        </div>

        <div class="glass p-6 rounded-xl border border-accent/40 shadow-lg relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>

            <h2 class="text-2xl font-bold font-mono text-white mb-2 flex items-center gap-3">
                <span class="text-accent">${langName}</span>
                <span class="text-xs px-2 py-1 rounded bg-white/10 text-gray-300 font-sans tracking-wide uppercase">Biblioteca</span>
            </h2>
            <p class="text-sm text-gray-400 mb-6">${items.length} comandos documentados. Pulsa cualquiera para ver su significado.</p>

            <div class="space-y-3">
                ${cards}
            </div>
        </div>
    `;

    if (window.lucide) window.lucide.createIcons();
};

window.globalDictionary = {
    python: {
        "print": {
            title: "print() — Mostrar un resultado",
            desc: "<p>Muestra en la terminal el valor que le pases. Es la función más usada de Python: sin ella no hay salida visible.</p><p>Admite varios valores separados por comas, y <code>end</code> para cambiar el salto de línea.</p>",
            example: "print('¡Hola Academia!')\nprint('Total:', 200)",
            ref: "Nivel 1"
        },
        "input": {
            title: "input() — Pedir datos al usuario",
            desc: "<p>Detiene el programa y espera a que alguien escriba algo y pulse <code>ENTER</code>.</p><p>Siempre devuelve <strong>texto</strong>. Si necesitas un número, conviértelo después con <code>int()</code> o <code>float()</code>.</p>",
            example: "nombre = input('¿Cómo te llamas? ')\nprint('Hola,', nombre)",
            ref: "Nivel 1"
        },
        "int": {
            title: "int() — Convertir a número entero",
            desc: "<p>Transforma un texto numérico en un entero. Si el texto no es un número válido, lanza un <code>ValueError</code>.</p><p>También trunca los decimales: <code>int(10.9)</code> devuelve <code>10</code>.</p>",
            example: "nivel = int('200')  # de texto a número\nala = int(10.9)       # termina en 10",
            ref: "Nivel 2"
        },
        "float": {
            title: "float() — Convertir a número decimal",
            desc: "<p>Convierte un texto o un entero en un número decimal (<code>floating point</code>), conservando la parte fraccionaria.</p><p>Útil para precios, pesos o medidas donde los decimales importan.</p>",
            example: "peso = float('68.5')\nprint(peso + 0.5)",
            ref: "Nivel 2"
        },
        "str": {
            title: "str() — Convertir a texto",
            desc: "<p>Convierte cualquier valor en su representación de texto. Sirve para concatenar números o booleanos dentro de una frase.</p>",
            example: "resultado = 500\nprint('Lograste ' + str(resultado))",
            ref: "Nivel 2"
        },
        "bool": {
            title: "bool() — Convertir a verdadero o falso",
            desc: "<p>Devuelve <code>True</code> o <code>False</code>. En Python, todo valor vacío (0, cadena vacía, lista vacía) es falso y cualquier otro valor es verdadero.</p>",
            example: "activo = bool(1)   # True\noculto = bool(0)  # False",
            ref: "Nivel 3"
        },
        "if": {
            title: "if — Condición",
            desc: "<p>Evalúa una condición. Solo si el resultado es verdadero se ejecutan las líneas indentadas que dependen de él.</p>",
            example: "if energia < 20:\n    print('Tu batería se agota')",
            ref: "Nivel 3"
        },
        "elif": {
            title: "elif — Condición secundaria",
            desc: "<p>Se comprueba solo si la condición anterior (<code>if</code>) fue falsa. Permite encadenar varias alternativas en orden.</p>",
            example: "if color == 'Rojo':\n    print('Peligro')\nelif color == 'Amarillo':\n    print('Precaución')\nelse:\n    print('Siga')",
            ref: "Nivel 3"
        },
        "else": {
            title: "else — Caso por defecto",
            desc: "<p>Bloque de respaldo: se ejecuta cuando ninguna de las condiciones anteriores se cumplió. Nunca admite una condición propia.</p>",
            example: "if edad >= 18:\n    print('Acceso Total')\nelse:\n    print('Acceso Denegado')",
            ref: "Nivel 3"
        },
        "True": {
            title: "True — Booleano verdadero",
            desc: "<p>Valor de verdad positivo. Se escribe con mayúscula inicial y es el resultado de una comparación que se cumple.</p>",
            example: "es_mayor = True",
            ref: "Nivel 3"
        },
        "False": {
            title: "False — Booleano falso",
            desc: "<p>Valor de verdad negativo. Se escribe con mayúscula inicial y aparece cuando una comparación no se cumple.</p>",
            example: "vivo = False",
            ref: "Nivel 3"
        },
        "while": {
            title: "while — Bucle por condición",
            desc: "<p>Repite el bloque mientras la condición siga siendo verdadera. Si nunca cambias el valor que la controla, el bucle no termina.</p>",
            example: "ciclos = 3\nwhile ciclos > 0:\n    print('Faltan:', ciclos)\n    ciclos = ciclos - 1",
            ref: "Nivel 4"
        },
        "break": {
            title: "break — Romper el bucle",
            desc: "<p>Sale inmediatamente del bucle más cercano que lo contiene, aunque la condición siga siendo verdadera.</p>",
            example: "while True:\n    if encontrado:\n        break",
            ref: "Nivel 4"
        },
        "for": {
            title: "for — Bucle sobre una secuencia",
            desc: "<p>Recorre una lista, tupla, texto o el resultado de otra función, tomando un elemento por vuelta. Termina solo cuando se acaba la secuencia.</p>",
            example: "for persona in ['Steven', 'System']:\n    print('Te veo, ' + persona)",
            ref: "Nivel 5"
        },
        "range": {
            title: "range() — Generador de números",
            desc: "<p>Produce una secuencia de números sin guardarlos en memoria. Es el contador clásico de los bucles <code>for</code>.</p><p><code>range(3)</code> genera 0, 1, 2. <code>range(1, 6)</code> genera del 1 al 5.</p>",
            example: "for numero in range(3):\n    print(numero)  # 0, 1, 2",
            ref: "Nivel 5"
        },
        "in": {
            title: "in — Pertenencia",
            desc: "<p>Comprueba si un valor está dentro de una colección (lista, tupla, texto o diccionario). También se usa en los bucles <code>for</code>.</p>",
            example: "if 'Steven' in ['Ana', 'Steven']:\n    print('Está en la lista')",
            ref: "Nivel 5"
        },
        "def": {
            title: "def — Definir una función",
            desc: "<p>Crea una función: un bloque de código con nombre que puedes reutilizar. Recibe parámetros y devuelve un resultado con <code>return</code>.</p>",
            example: "def saludar(nombre):\n    return 'Hola ' + nombre",
            ref: "Nivel 6"
        },
        "return": {
            title: "return — Devolver un resultado",
            desc: "<p>Termina la función y entrega el valor a quien la llamó. Sin <code>return</code>, la función devuelve <code>None</code>.</p>",
            example: "def doble(x):\n    return x * 2",
            ref: "Nivel 7"
        },
        "len": {
            title: "len() — Longitud",
            desc: "<p>Devuelve cuántos elementos tiene una colección: caracteres de un texto, elementos de una lista o pares de un diccionario.</p>",
            example: "print(len('Academia'))  # 8\nprint(len([1, 2, 3]))   # 3",
            ref: "Nivel 8"
        },
        "and": {
            title: "and — Y lógica",
            desc: "<p>Une dos condiciones: ambas tienen que ser verdaderas para que el resultado sea verdadero. Si la primera ya falla, la segunda ni se comprueba.</p>",
            example: "if nivel >= 5 and xp > 100:\n    print('Subiste de rango')",
            ref: "Nivel 10"
        },
        "not": {
            title: "not — Negación",
            desc: "<p>Invierte el valor de verdad: lo que era verdadero pasa a falso y al revés.</p>",
            example: "if not bloqueado:\n    print('Acceso permitido')",
            ref: "Nivel 10"
        },
        "or": {
            title: "or — O lógico",
            desc: "<p>Une dos condiciones: basta con que una sea verdadera para que el resultado sea verdadero.</p>",
            example: "if es_admin or es_profesor:\n    print('Acceso total')",
            ref: "Nivel 10"
        },
        "list": {
            title: "list() — Crear una lista",
            desc: "<p>Construye una lista a partir de otra colección o de un iterable. Una lista es ordenada y se puede modificar.</p>",
            example: "numeros = list(range(5))\nprint(numeros)  # [0, 1, 2, 3, 4]",
            ref: "Nivel 12"
        },
        "tuple": {
            title: "tuple() — Crear una tupla",
            desc: "<p>Construye una tupla: como una lista, pero inmutable. No se puede añadir ni quitar elementos después de crearla.</p>",
            example: "coordenadas = tuple([10, 20])\nprint(coordenadas)",
            ref: "Nivel 12"
        },
        "set": {
            title: "set() — Crear un conjunto",
            desc: "<p>Crea un conjunto: una colección sin elementos repetidos y sin orden fijo. Ideal para eliminar duplicados o comparar pertenencias.</p>",
            example: "unicos = set([1, 2, 2, 3])\nprint(unicos)  # {1, 2, 3}",
            ref: "Nivel 12"
        },
        "dict": {
            title: "dict() — Crear un diccionario",
            desc: "<p>Crea un diccionario: pares de clave y valor. La clave busca rápido y no se repite.</p>",
            example: "usuario = dict(nombre='Ana', edad=25)\nprint(usuario['nombre'])",
            ref: "Nivel 12"
        },
        "try": {
            title: "try — Bloque de riesgo",
            desc: "<p>Ejecuta un bloque que podría fallar. Si lanza una excepción, el programa salta directamente al <code>except</code> en lugar de romperse.</p>",
            example: "try:\n    valor = int(entrada)\nexcept ValueError:\n    print('Eso no era un número')",
            ref: "Nivel 13"
        },
        "except": {
            title: "except — Capturar el error",
            desc: "<p>Recibe la excepción lanzada por el <code>try</code> y decide qué hacer. Puedes indicar el tipo de error que esperas.</p>",
            example: "try:\n    archivo = open('datos.txt')\nexcept FileNotFoundError:\n    print('No existe el archivo')",
            ref: "Nivel 13"
        },
        "finally": {
            title: "finally — Siempre al final",
            desc: "<p>Bloque que se ejecuta sí o sí, haya error o no. Se usa para cerrar archivos o conexiones.</p>",
            example: "try:\n    abrir()\nfinally:\n    print('Se ejecuta siempre')",
            ref: "Nivel 13"
        },
        "raise": {
            title: "raise — Lanzar un error",
            desc: "<p>Provoca una excepción a propósito, para avisar de que una situación no es válida.</p>",
            example: "if edad < 0:\n    raise ValueError('Edad inválida')",
            ref: "Nivel 13"
        },
        "class": {
            title: "class — Definir una clase",
            desc: "<p>Una clase es la plantilla de un objeto: define sus atributos (datos) y sus métodos (acciones). Cada objeto creado a partir de ella tiene sus propios datos.</p>",
            example: "class Personaje:\n    def __init__(self, nombre, hp):\n        self.nombre = nombre\n        self.hp = hp",
            ref: "Nivel 14"
        },
        "self": {
            title: "self — El propio objeto",
            desc: "<p>Referencia al objeto que está ejecutando el método. Siempre es el primer parámetro de los métodos y permite leer o modificar sus atributos.</p>",
            example: "class Personaje:\n    def hablar(self):\n        print('Soy ' + self.nombre)",
            ref: "Nivel 14"
        },
        "__init__": {
            title: "__init__() — Constructor",
            desc: "<p>Método especial que se ejecuta al crear un objeto. Es donde se inicializan sus atributos. Se llama automáticamente con <code>Clase(...)</code>.</p>",
            example: "class Personaje:\n    def __init__(self, nombre, hp):\n        self.nombre = nombre\n        self.hp = hp\n\nheroe = Personaje('Ana', 100)",
            ref: "Nivel 14"
        },
        "pass": {
            title: "pass — Bloque vacío",
            desc: "<p>Marcador de posición: ocupa la línea sin hacer nada. Se usa cuando una clase o función todavía no tiene contenido, pero debe tener un cuerpo.</p>",
            example: "class Vacio:\n    pass",
            ref: "Nivel 14"
        },
        "super": {
            title: "super() — Llamar al padre",
            desc: "<p>Accede a la versión del método de la clase padre, para ampliar su comportamiento en lugar de reescribirlo entero.</p>",
            example: "class Mago(Jugador):\n    def __init__(self, nombre):\n        super().__init__(nombre)\n        self.mana = 50",
            ref: "Nivel 16"
        },
        "import": {
            title: "import — Traer un módulo",
            desc: "<p>Charge el código de un módulo estándar o de un archivo tuyo para poder usar sus funciones.</p>",
            example: "import math\nprint(math.pi)",
            ref: "Nivel 17"
        },
        "from": {
            title: "from ... import — Traer algo concreto",
            desc: "<p>Importa solo lo que necesitas de un módulo, sin cargar el resto.</p>",
            example: "from datetime import datetime\nprint(datetime.now())",
            ref: "Nivel 17"
        },
        "as": {
            title: "as — Renombrar al importar",
            desc: "<p>Le da un alias a lo importado, normalmente para abreviar o para no chocar con otro nombre.</p>",
            example: "import datetime as dt\nprint(dt.datetime.now())",
            ref: "Nivel 18"
        },
        "with": {
            title: "with — Abrir y cerrar solo",
            desc: "<p>Administra recursos (archivos, conexiones) y los libera solo, aunque haya un error dentro del bloque.</p>",
            example: "with open('datos.txt') as f:\n    contenido = f.read()",
            ref: "Nivel 18"
        },
        "open": {
            title: "open() — Abrir un archivo",
            desc: "<p>Abre un archivo para leer (<code>'r'</code>), escribir (<code>'w'</code>) o añadir (<code>'a'</code>). Conviene usarlo siempre dentro de <code>with</code>.</p>",
            example: "with open('notas.txt', 'w') as f:\n    f.write('hola')",
            ref: "Nivel 18"
        },
        "enumerate": {
            title: "enumerate() — Recorrer con índice",
            desc: "<p>Devuelve el índice y el elemento de cada vuelta, sin tener que llevar un contador manual.</p>",
            example: "for i, nombre in enumerate(['Ana', 'Luis']):\n    print(i, nombre)",
            ref: "Nivel 19"
        },
        "zip": {
            title: "zip() — Emparejar colecciones",
            desc: "<p>Empareja los elementos de varias secuencias en el mismo orden, como dos listas que se caminan juntas.</p>",
            example: "for nombre, edad in zip(['Ana'], [25]):\n    print(nombre, edad)",
            ref: "Nivel 19"
        },
        "map": {
            title: "map() — Transformar una colección",
            desc: "<p>Aplica una función a cada elemento de una secuencia y devuelve un generador con los resultados.</p>",
            example: "dobles = list(map(lambda x: x * 2, [1, 2, 3]))",
            ref: "Nivel 19"
        },
        "filter": {
            title: "filter() — Quedarse con algunos",
            desc: "<p>Devuelve solo los elementos que cumplen una condición. La función recibe el elemento y devuelve verdadero o falso.</p>",
            example: "pares = list(filter(lambda x: x % 2 == 0, range(10)))",
            ref: "Nivel 19"
        },
        "lambda": {
            title: "lambda — Función anónima",
            desc: "<p>Define una función mínima en una sola línea, sin <code>def</code> ni nombre. Se usa sobre todo como argumento de <code>map</code>, <code>filter</code> o <code>sorted</code>.</p>",
            example: "cuadrado = lambda x: x * x\nprint(cuadrado(5))",
            ref: "Nivel 19"
        },
        "None": {
            title: "None — Valor vacío",
            desc: "<p>Representa la ausencia de valor. Es lo que devuelve una función sin <code>return</code> y lo que se compara con <code>is None</code>.</p>",
            example: "resultado = input('Opcional: ')\nif resultado == '':\n    resultado = None",
            ref: "Nivel 19"
        },
        "continue": {
            title: "continue — Saltar a la siguiente vuelta",
            desc: "<p>Abandona el resto del bloque y vuelve al principio del bucle. Lo que queda por debajo no se ejecuta en esa vuelta.</p>",
            example: "for numero in [1, 2, 3]:\n    if numero == 2:\n        continue\n    print(numero)",
            ref: "Nivel 4"
        },
        "sum": {
            title: "sum() — Sumar una colección",
            desc: "<p>Suma todos los números de una lista o tupla y devuelve el total.</p>",
            example: "print(sum([1, 2, 3]))  # 6",
            ref: "Nivel 8"
        },
        "min": {
            title: "min() — Valor mínimo",
            desc: "<p>Devuelve el elemento más pequeño de una colección. Admite un valor inicial como segundo argumento.</p>",
            example: "print(min([3, 1, 2]))  # 1",
            ref: "Nivel 8"
        },
        "max": {
            title: "max() — Valor máximo",
            desc: "<p>Devuelve el elemento más grande de una colección.</p>",
            example: "print(max([3, 1, 2]))  # 3",
            ref: "Nivel 8"
        },
        "sorted": {
            title: "sorted() — Ordenar",
            desc: "<p>Devuelve una nueva lista con los elementos ordenados. No modifica la original.</p>",
            example: "print(sorted([3, 1, 2]))  # [1, 2, 3]",
            ref: "Nivel 8"
        },
        "abs": {
            title: "abs() — Valor absoluto",
            desc: "<p>Devuelve el número sin su signo: el negativo se vuelve positivo y el positivo se queda igual.</p>",
            example: "print(abs(-5))  # 5",
            ref: "Nivel 8"
        },
        "round": {
            title: "round() — Redondear",
            desc: "<p>Redondea un número. Por defecto devuelve un entero; el segundo argumento indica los decimales a conservar.</p>",
            example: "print(round(3.14159, 2))  # 3.14",
            ref: "Nivel 8"
        },
        "type": {
            title: "type() — Tipo de un valor",
            desc: "<p>Devuelve el tipo de dato de un valor: <code><class 'int'></code>, <code><class 'str'></code>... Sirve para depurar.</p>",
            example: "print(type(5))    # <class 'int'>\nprint(type('a'))  # <class 'str'>",
            ref: "Nivel 8"
        },
        "isinstance": {
            title: "isinstance() — Comprobar el tipo",
            desc: "<p>Indica si un valor es de un tipo concreto (o de uno de sus subtipos). Es la forma correcta de validar el tipo.</p>",
            example: "if isinstance(entrada, int):\n    print('Es un número')",
            ref: "Nivel 13"
        },
        "is": {
            title: "is — Comparar identidad",
            desc: "<p>Comprueba si dos referencias apuntan al mismo objeto. Se usa sobre todo con <code>None</code>, no para comparar valores.</p>",
            example: "if resultado is None:\n    print('No hubo respuesta')",
            ref: "Nivel 10"
        },
        "global": {
            title: "global — Variable global",
            desc: "<p>Declara que una variable asignada dentro de una función pertenece al ámbito global.</p>",
            example: "def subir():\n    global puntos\n    puntos += 1",
            ref: "Nivel 15"
        },
        "nonlocal": {
            title: "nonlocal — Variable externa",
            desc: "<p>Asigna a una variable del ámbito superior pero no global, dentro de una función anidada.</p>",
            example: "def contador():\n    total = 0\n    def sumar():\n        nonlocal total\n        total += 1",
            ref: "Nivel 15"
        },
        "yield": {
            title: "yield — Generador",
            desc: "<p>Devuelve un valor de la función sin terminarla: la función sigue viva y produce un elemento cada vez que se le pide.</p>",
            example: "def contador():\n    i = 0\n    while True:\n        yield i\n        i += 1",
            ref: "Nivel 17"
        }
    },
    intro: {
        "print": {
            title: "print() — Mostrar un resultado",
            desc: "<p>Escribe un mensaje en la pantalla. En este curso introductorio lo usamos para comprobar de inmediato qué está pasando con la lógica.</p>",
            example: "print('Hola, Academia!')",
            ref: "Nivel 1"
        },
        "input": {
            title: "input() — Pedir datos al usuario",
            desc: "<p>Pausa el programa y espera a que la persona escriba una respuesta. Siempre devuelve texto.</p>",
            example: "respuesta = input('¿Sigue? ')",
            ref: "Nivel 1"
        },
        "if": {
            title: "if — Si... (condición)",
            desc: "<p>La instrucción más importante de la programación: si esta condición se cumple, haz esto; si no, haz lo otro.</p>",
            example: "if energia > 0:\n    print('Sigues adelante')",
            ref: "Nivel 3"
        },
        "elif": {
            title: "elif — Sino, si...",
            desc: "<p>Una segunda condición que solo se comprueba cuando la primera falló. Permite encadenar decisiones.</p>",
            example: "if nota >= 9:\n    print('Excelente')\nelif nota >= 7:\n    print('Bien')",
            ref: "Nivel 3"
        },
        "else": {
            title: "else — De lo contrario",
            desc: "<p>La ruta que se toma cuando nada de lo anterior se cumplió.</p>",
            example: "if luz:\n    print('Día')\nelse:\n    print('Noche')",
            ref: "Nivel 3"
        },
        "while": {
            title: "while — Mientras... (bucle)",
            desc: "<p>Repite un bloque mientras la condición siga siendo verdadera. Es la forma de preguntar y volver a preguntar.</p>",
            example: "intentos = 3\nwhile intentos > 0:\n    print('Te quedan', intentos)\n    intentos -= 1",
            ref: "Nivel 4"
        },
        "for": {
            title: "for — Para cada... (bucle)",
            desc: "<p>Repite un bloque una vez por cada elemento de una lista, un texto o un rango de números.</p>",
            example: "for nombre in ['Ana', 'Luis']:\n    print(nombre)",
            ref: "Nivel 5"
        },
        "range": {
            title: "range() — Generador de números",
            desc: "<p>Produce una secuencia de números, la forma más habitual de controlar cuántas veces se repite un bucle.</p>",
            example: "for i in range(3):\n    print(i)  # 0, 1, 2",
            ref: "Nivel 5"
        },
        "int": {
            title: "int() — Convertir a entero",
            desc: "<p>Convierte un texto en número entero. Necesario porque lo que escribe el usuario llega siempre como texto.</p>",
            example: "edad = int('25')",
            ref: "Nivel 2"
        },
        "float": {
            title: "float() — Convertir a decimal",
            desc: "<p>Convierte un texto en número con decimales.</p>",
            example: "precio = float('19.99')",
            ref: "Nivel 2"
        },
        "str": {
            title: "str() — Convertir a texto",
            desc: "<p>Convierte un valor en texto para poder unirlo con otros datos dentro de una frase.</p>",
            example: "print('Tienes ' + str(5) + ' puntos')",
            ref: "Nivel 2"
        },
        "True": {
            title: "True — Verdadero",
            desc: "<p>El resultado positivo de una comparación o de una condición.</p>",
            example: "sigue_vivo = True",
            ref: "Nivel 3"
        },
        "False": {
            title: "False — Falso",
            desc: "<p>El resultado negativo de una comparación o de una condición.</p>",
            example: "tiene_llave = False",
            ref: "Nivel 3"
        }
    },
    ruby: {
        "puts": {
            title: "puts — Imprimir con salto de línea",
            desc: "<p>Muestra un valor en la consola y añade un salto de línea al final. Es la forma habitual de imprimir en Ruby.</p>",
            example: "puts 'Hola mundo'",
            ref: "Nivel 1"
        },
        "print": {
            title: "print — Imprimir sin salto de línea",
            desc: "<p>Escribe en la consola sin terminar la línea, así que la siguiente salida continúa justo detrás.</p>",
            example: "print 'Unido a la siguiente línea'",
            ref: "Nivel 1"
        },
        "gets": {
            title: "gets — Leer una línea del teclado",
            desc: "<p>Espera a que el usuario escriba una línea y la devuelve. Siempre devuelve texto, y conserva el salto de línea final.</p>",
            example: "nombre = gets.chomp",
            ref: "Nivel 1"
        },
        "chomp": {
            title: "chomp — Quitar el salto de línea",
            desc: "<p>Elimina el carácter de fin de línea de un texto. Se usa casi siempre junto a <code>gets</code>.</p>",
            example: "nombre = gets.chomp",
            ref: "Nivel 1"
        },
        "if": {
            title: "if — Condición",
            desc: "<p>Ejecuta un bloque solo si la condición es verdadera. En Ruby no hace falta llave para una sola línea, pero se recomienda para varias.</p>",
            example: "if vida > 0\n  puts 'Sigues vivo'\nend",
            ref: "Nivel 3"
        },
        "elsif": {
            title: "elsif — Condición secundaria",
            desc: "<p>Alternativa intermedia: se comprueba únicamente si la condición anterior no se cumplió.</p>",
            example: "if puntos > 100\n  puts 'Experto'\nelsif puntos > 50\n  puts 'Avanzado'\nend",
            ref: "Nivel 3"
        },
        "else": {
            title: "else — Caso por defecto",
            desc: "<p>Se ejecuta cuando ninguna condición anterior se cumplió.</p>",
            example: "if baneado\n  puts 'Fuera'\nelse\n  puts 'Bienvenido'\nend",
            ref: "Nivel 3"
        },
        "unless": {
            title: "unless — Si no...",
            desc: "<p>El análogo de <code>if not</code>: el bloque se ejecuta solo cuando la condición es falsa. Se lee al revés, pero el resultado es el mismo.</p>",
            example: "puts 'Pasa' unless baneado",
            ref: "Nivel 3"
        },
        "while": {
            title: "while — Bucle por condición",
            desc: "<p>Repite el bloque mientras la condición siga siendo verdadera.</p>",
            example: "vida = 3\nwhile vida > 0\n  vida -= 1\nend",
            ref: "Nivel 4"
        },
        "until": {
            title: "until — Bucle hasta que...",
            desc: "<p>Repite el bloque mientras la condición sea falsa. Es el inverso de <code>while</code>.</p>",
            example: "until listo\n puts 'Preparando...'\nend",
            ref: "Nivel 4"
        },
        "for": {
            title: "for — Bucle sobre una secuencia",
            desc: "<p>Recorre una lista o un rango. En la práctica Ruby prefiere <code>each</code>, que se lee más natural.</p>",
            example: "for numero in 1..3\n  puts numero\nend",
            ref: "Nivel 4"
        },
        "times": {
            title: "times — Repetir un número de veces",
            desc: "<p>Repite un bloque tantas veces como indiques, sin necesidad de un contador.</p>",
            example: "3.times { puts 'Otra vez' }",
            ref: "Nivel 4"
        },
        "do": {
            title: "do — Abrir un bloque",
            desc: "<p>Inicia un bloque de código en varias líneas. Se cierra con <code>end</code> y puede recibir una variable entre barras verticales.</p>",
            example: "[1, 2].each do |numero|\n  puts numero\nend",
            ref: "Nivel 4"
        },
        "end": {
            title: "end — Cerrar un bloque",
            desc: "<p>Todo <code>if</code>, <code>def</code>, <code>class</code>, <code>do</code> o <code>begin</code> se cierra con <code>end</code>. Es la llave del idioma.</p>",
            example: "if listo\n  puts 'Listo'\nend",
            ref: "Nivel 4"
        },
        "each": {
            title: "each — Recorrer una colección",
            desc: "<p>Recorre una lista o un hash entregando cada elemento. Es el bucle más usado de Ruby.</p>",
            example: "[1, 2].each { |num| puts num }",
            ref: "Nivel 5"
        },
        "map": {
            title: "map — Transformar cada elemento",
            desc: "<p>Aplica un bloque a cada elemento y devuelve una nueva colección con los resultados.</p>",
            example: "dobles = [1, 2, 3].map { |n| n * 2 }",
            ref: "Nivel 5"
        },
        "select": {
            title: "select — Quedarse con algunos",
            desc: "<p>Devuelve solo los elementos que cumplen la condición del bloque. Equivale a <code>filter</code> en otros lenguajes.</p>",
            example: "pares = (1..10).select { |n| n.even? }",
            ref: "Nivel 5"
        },
        "def": {
            title: "def — Definir un método",
            desc: "<p>Crea un método con nombre. Puede recibir parámetros y devolver un valor con <code>end</code> o con la última expresión.</p>",
            example: "def saludar(nombre)\n  \"Hola #{nombre}\"\nend",
            ref: "Nivel 8"
        },
        "return": {
            title: "return — Devolver un resultado",
            desc: "<p>Termina el método y entrega el valor. Si el método no devuelve nada explícitamente, Ruby devuelve el valor de la última expresión.</p>",
            example: "def doble(x)\n  return x * 2\nend",
            ref: "Nivel 9"
        },
        "yield": {
            title: "yield — Delegar en el bloque",
            desc: "<p>Ejecuta el bloque que el recibidor le pasó al método, sin conocer su contenido.</p>",
            example: "def cada_vez\n  yield 1\n  yield 2\nend",
            ref: "Nivel 8"
        },
        "class": {
            title: "class — Definir una clase",
            desc: "<p>Plantilla de objetos: define los atributos y los métodos que tendrán sus instancias.</p>",
            example: "class Jugador\n  def initialize(nombre)\n    @nombre = nombre\n  end\nend",
            ref: "Nivel 14"
        },
        "attr_accessor": {
            title: "attr_accessor — Leer y escribir un atributo",
            desc: "<p>Genera los métodos <code>lectura</code> y <code>escritura</code> de los atributos indicados, ahorrando escribir getters y setters a mano.</p>",
            example: "class Jugador\n  attr_accessor :nombre, :hp\nend",
            ref: "Nivel 14"
        },
        "attr_reader": {
            title: "attr_reader — Solo lectura",
            desc: "<p>Genera únicamente el método que devuelve el atributo. Ideal para datos que no deberían cambiar desde fuera.</p>",
            example: "class Jugador\n  attr_reader :nombre\nend",
            ref: "Nivel 14"
        },
        "new": {
            title: "new — Crear una instancia",
            desc: "<p>Invoca al constructor de la clase y devuelve un objeto nuevo. Internamente llama a <code>initialize</code>.</p>",
            example: "jugador = Jugador.new('Ana')",
            ref: "Nivel 14"
        },
        "initialize": {
            title: "initialize — Constructor",
            desc: "<p>Método especial que se ejecuta al crear el objeto. Es donde se asignan los atributos de instancia, que empiezan por <code>@</code>.</p>",
            example: "def initialize(nombre, hp)\n  @nombre = nombre\n  @hp = hp\nend",
            ref: "Nivel 14"
        },
        "self": {
            title: "self — El propio objeto",
            desc: "<p>Referencia al objeto actual. Permite llamar a otro método del mismo objeto o differentiating métodos con el mismo nombre.</p>",
            example: "def atacar(monstruo)\n  self.puntos += 10\nend",
            ref: "Nivel 15"
        },
        "nil": {
            title: "nil — Valor vacío",
            desc: "<p>Ausencia de valor. Es lo que devuelve un método sin resultado y se compara con <code>nil?</code> o <code>== nil</code>.</p>",
            example: "arma = nil\nputs arma.nil?  # true",
            ref: "Nivel 15"
        },
        "true": {
            title: "true — Verdadero",
            desc: "<p>Valor de verdad positivo. En Ruby solo <code>false</code> y <code>nil</code> son falsos: el cero y la cadena vacía son verdaderos.</p>",
            example: "vivo = true",
            ref: "Nivel 6"
        },
        "false": {
            title: "false — Falso",
            desc: "<p>Valor de verdad negativo.</p>",
            example: "vivo = false",
            ref: "Nivel 3"
        },
        "to_i": {
            title: "to_i — Convertir a entero",
            desc: "<p>Convierte el texto en un número entero. Si no puede, devuelve 0 en lugar de fallar.</p>",
            example: "edad = '25'.to_i",
            ref: "Nivel 2"
        },
        "to_s": {
            title: "to_s — Convertir a texto",
            desc: "<p>Convierte cualquier valor en su versión de texto. Es lo que hace la interpolación <code>#{}</code> por dentro.</p>",
            example: "numero = 500.to_s\nputs 'Lograste ' + numero",
            ref: "Nivel 2"
        },
        "to_f": {
            title: "to_f — Convertir a decimal",
            desc: "<p>Convierte el texto en un número decimal.</p>",
            example: "peso = '68.5'.to_f",
            ref: "Nivel 2"
        },
        "to_sym": {
            title: "to_sym — Convertir a símbolo",
            desc: "<p>Convierte un texto en un símbolo, la etiqueta interna e inmutable que Ruby usa para claves y nombres.</p>",
            example: "clave = 'edad'.to_sym",
            ref: "Nivel 15"
        },
        "capitalize": {
            title: "capitalize — Primera letra en mayúscula",
            desc: "<p>Devuelve una copia del texto con la primera letra en mayúscula y el resto en minúscula.</p>",
            example: "puts 'academia'.capitalize  # Academia",
            ref: "Nivel 11"
        },
        "upcase": {
            title: "upcase — Todo en mayúsculas",
            desc: "<p>Devuelve una copia del texto en mayúsculas.</p>",
            example: "puts 'shout'.upcase  # SHOUT",
            ref: "Nivel 11"
        },
        "downcase": {
            title: "downcase — Todo en minúsculas",
            desc: "<p>Devuelve una copia del texto en minúsculas.</p>",
            example: "puts 'CALMA'.downcase  # calma",
            ref: "Nivel 11"
        },
        "length": {
            title: "length — Longitud",
            desc: "<p>Devuelve el número de caracteres de un texto o de elementos de una colección.</p>",
            example: "puts 'Academia'.length  # 8",
            ref: "Nivel 6"
        },
        "size": {
            title: "size — Tamaño",
            desc: "<p>Alias de <code>length</code>: el número de elementos de una colección.</p>",
            example: "puts [1, 2, 3].size  # 3",
            ref: "Nivel 6"
        },
        "push": {
            title: "push — Añadir al final",
            desc: "<p>Añade un elemento al final de un array y devuelve el array modificado.</p>",
            example: "inventario = []\ninventario.push('Espada')",
            ref: "Nivel 6"
        },
        "pop": {
            title: "pop — Quitar el último",
            desc: "<p>Elimina y devuelve el último elemento de un array. Sin argumentos devuelve <code>nil</code> si el array está vacío.</p>",
            example: "ultimo = inventario.pop",
            ref: "Nivel 6"
        },
        "join": {
            title: "join — Unir en un texto",
            desc: "<p>Une los elementos de un array usando un separador. También funciona al revés, partiendo un texto en partes.</p>",
            example: "puts ['a', 'b', 'c'].join('-')  # a-b-c",
            ref: "Nivel 11"
        },
        "split": {
            title: "split — Partir un texto",
            desc: "<p>Parte un texto en un array usando un separador. Por defecto corta por los espacios.</p>",
            example: "letras = 'abc'.split('')",
            ref: "Nivel 11"
        },
        "keys": {
            title: "keys — Claves de un hash",
            desc: "<p>Devuelve un array con todas las claves de un hash.</p>",
            example: "puts perfil.keys.inspect",
            ref: "Nivel 7"
        },
        "values": {
            title: "values — Valores de un hash",
            desc: "<p>Devuelve un array con todos los valores de un hash.</p>",
            example: "puts perfil.values.inspect",
            ref: "Nivel 7"
        },
        "hash": {
            title: "Hash — Diccionario",
            desc: "<p>Estructura de pares clave-valor. Las claves respond quickly y los valores pueden ser de cualquier tipo.</p>",
            example: "perfil = { 'nombre' => 'Ana', 'edad' => 25 }",
            ref: "Nivel 7"
        },
        "array": {
            title: "Array — Lista",
            desc: "<p>Lista ordenada de elementos que puede contener valores de distintos tipos y modificarse en cualquier momento.</p>",
            example: "equipo = ['Ana', 'Luis', 'Sara']",
            ref: "Nivel 6"
        },
        "string": {
            title: "String — Texto",
            desc: "<p>Una cadena de caracteres. Ruby distingue entre texto mutable (<code>String</code>) e inmutable (<code>Symbol</code>).</p>",
            example: "frase = 'Hola Academia'",
            ref: "Nivel 1"
        },
        "symbol": {
            title: "Symbol — Etiqueta interna",
            desc: "<p>Un texto inmutable y reutilizable, muy eficiente como clave de hash. Se escribe con dos puntos delante.</p>",
            example: "estado = :activo",
            ref: "Nivel 5"
        },
        "sym": {
            title: ":sym — Notación de símbolo",
            desc: "<p>Forma abreviada de escribir un símbolo. En un hash, <code>:clave => valor</code> y <code>clave: valor</code> significan lo mismo.</p>",
            example: "config = { modo: :rapido }",
            ref: "Nivel 5"
        },
        "require": {
            title: "require — Cargar una biblioteca",
            desc: "<p>Importa un archivo o una biblioteca estándar para poder usarla en el programa.</p>",
            example: "require 'json'\nputs JSON.pretty_generate({})",
            ref: "Nivel 17"
        },
        "lambda": {
            title: "lambda — Función anónima",
            desc: "<p>Crea una función sin nombre que se puede pasar a otras funciones. A diferencia de <code>proc</code>, comprueba estrictamente el número de argumentos.</p>",
            example: "doble = lambda { |x| x * 2 }\nputs doble.call(5)",
            ref: "Nivel 19"
        },
        "proc": {
            title: "proc — Bloque reutilizable",
            desc: "<p>Como <code>lambda</code>, pero más permisivo con los argumentos. Se guarda en una variable y se invoca con <code>call</code>.</p>",
            example: "saludo = proc { |nombre| puts \"Hola #{nombre}\" }\nsaludo.call('Ana')",
            ref: "Nivel 19"
        },
        "begin": {
            title: "begin — Bloque de error",
            desc: "<p>Abre una sección donde pueden ocurrir errores y que se cierra con <code>rescue</code> y <code>end</code>.</p>",
            example: "begin\n  puts risky\nrescue => e\n  puts e.message\nend",
            ref: "Nivel 13"
        },
        "rescue": {
            title: "rescue — Capturar el error",
            desc: "<p>Recibe la excepción lanzada dentro del <code>begin</code> y permite recuperarse sin romper el programa.</p>",
            example: "begin\n  Integer('abc')\nrescue ArgumentError\n  puts 'No era un número'\nend",
            ref: "Nivel 13"
        },
        "ensure": {
            title: "ensure — Siempre al final",
            desc: "<p>Bloque que se ejecuta haya error o no. Se usa para cerrar archivos o conexiones.</p>",
            example: "begin\n  abrir\nensure\n  cerrar\nend",
            ref: "Nivel 13"
        },
        "raise": {
            title: "raise — Lanzar un error",
            desc: "<p>Provoca una excepción a propósito con un mensaje explicando qué salió mal.</p>",
            example: "raise 'Edad invalida' if edad < 0",
            ref: "Nivel 13"
        },
        "freeze": {
            title: "freeze — Invertir el objeto",
            desc: "<p>Marca un objeto como inmutable: a partir de ese momento no puede modificarse.</p>",
            example: "nombre = 'Ana'.freeze",
            ref: "Nivel 16"
        }
    },
    web: {
        "html": {
            title: "<html> — Raíz del documento",
            desc: "<p>El elemento raíz de toda página web. Dentro van los metadatos (<code>head</code>) y el contenido visible (<code>body</code>).</p>",
            example: "<!DOCTYPE html>\n<html lang='es'>...</html>",
            ref: "Nivel 1"
        },
        "head": {
            title: "<head> — Metadatos del documento",
            desc: "<p>Contiene la configuración invisible de la página: título, codificación, enlaces a hojas de estilo y scripts.</p>",
            example: "<head>\n  <meta charset='UTF-8'>\n  <title>Academia</title>\n</head>",
            ref: "Nivel 1"
        },
        "body": {
            title: "<body> — Contenido visible",
            desc: "<p>Todo lo que el usuario ve e interactúa: texto, imágenes, botones y formularios.</p>",
            example: "<body>\n  <h1>Bienvenido</h1>\n</body>",
            ref: "Nivel 1"
        },
        "title": {
            title: "<title> — Título de la pestaña",
            desc: "<p>Texto que aparece en la pestaña del navegador y en los resultados de búsqueda. Es el único elemento obligatorio de <code>head</code>.</p>",
            example: "<title>Status Code 418 — Academia</title>",
            ref: "Nivel 1"
        },
        "meta": {
            title: "<meta> — Metadatos del documento",
            desc: "<p>Información invisible sobre la página: codificación de caracteres,viewport para móviles o descripción para buscadores.</p>",
            example: "<meta name='viewport' content='width=device-width, initial-scale=1'>",
            ref: "Nivel 1"
        },
        "style": {
            title: "<style> — CSS interno",
            desc: "<p>Permite escribir reglas CSS dentro del propio documento. Útil para estilos rápidos; para proyectos grandes conviene un archivo aparte.</p>",
            example: "<style>\n  body { color: #a9b1d6; }\n</style>",
            ref: "Nivel 7"
        },
        "link": {
            title: "<link> — Enlazar recursos externos",
            desc: "<p>Conecta la página con recursos externos, casi siempre una hoja de estilos o una tipografía.</p>",
            example: "<link rel='stylesheet' href='assets/css/theme.css'>",
            ref: "Nivel 7"
        },
        "h1": {
            title: "<h1> a <h6> — Encabezados",
            desc: "<p>Jerarquía de títulos del documento. <code>h1</code> es el principal y solo debería haber uno por página; los demás organizan las secciones.</p>",
            example: "<h1>Curso de Python</h1>\n<h2>Nivel 1</h2>",
            ref: "Nivel 1"
        },
        "h2": {
            title: "<h2> — Encabezado de sección",
            desc: "<p>Título de segundo nivel. Define el esqueleto del documento y ayuda a que los lectores de pantalla entiendan la jerarquía.</p>",
            example: "<h2>Variables</h2>",
            ref: "Nivel 1"
        },
        "h3": {
            title: "<h3> — Encabezado de subsección",
            desc: "<p>Tercer nivel de la jerarquía de títulos, para los apartados dentro de una sección.</p>",
            example: "<h3>Asignación</h3>",
            ref: "Nivel 2"
        },
        "h4": {
            title: "<h4> — Encabezado de detalle",
            desc: "<p>Cuarto nivel de títulos, usado para partes muy concretas dentro de una subsección.</p>",
            example: "<h4>Casos límite</h4>",
            ref: "Nivel 2"
        },
        "h5": {
            title: "<h5> — Encabezado de detalle",
            desc: "<p>Quinto nivel de la jerarquía de títulos.</p>",
            example: "<h5>Notas</h5>",
            ref: "Nivel 2"
        },
        "h6": {
            title: "<h6> — Encabezado de detalle",
            desc: "<p>Último nivel de la jerarquía de títulos HTML.</p>",
            example: "<h6>Referencias</h6>",
            ref: "Nivel 2"
        },
        "p": {
            title: "<p> — Párrafo",
            desc: "<p>Bloque de texto. El navegador le aplica un salto de línea antes y después, y ese margen es lo que separa visualmente los párrafos.</p>",
            example: "<p>La academia funciona sin conexión.</p>",
            ref: "Nivel 1"
        },
        "a": {
            title: "<a> — Enlace",
            desc: "<p>Enlace a otra página o recurso. Su atributo <code>href</code> indica el destino y <code>target</code> decide si se abre en la misma pestaña.</p>",
            example: "<a href='leaderboard.html'>Ver ranking</a>",
            ref: "Nivel 3"
        },
        "img": {
            title: "<img> — Imagen",
            desc: "<p>Inserta una imagen. El atributo <code>alt</code> es obligatorio: describe la imagen para quien no puede verla.</p>",
            example: "<img src='assets/avatar.png' alt='Avatar de Ana'>",
            ref: "Nivel 3"
        },
        "nav": {
            title: "<nav> — Navegación",
            desc: "<p>Marca el bloque con los enlaces principales de navegación del sitio.</p>",
            example: "<nav>\n  <a href='menu_inicio.html'>Inicio</a>\n</nav>",
            ref: "Nivel 3"
        },
        "ul": {
            title: "<ul> — Lista sin orden",
            desc: "<p>Lista de viñetas. Cada elemento se marca con <code><li></code>.</p>",
            example: "<ul>\n  <li>Python</li>\n  <li>Ruby</li>\n</ul>",
            ref: "Nivel 4"
        },
        "ol": {
            title: "<ol> — Lista ordenada",
            desc: "<p>Lista numerada. Los números los genera el navegador, así que nunca se escriben a mano.</p>",
            example: "<ol>\n  <li>Instalar</li>\n  <li>Programar</li>\n</ol>",
            ref: "Nivel 4"
        },
        "li": {
            title: "<li> — Elemento de lista",
            desc: "<p>Cada punto de una lista. Solo puede ir dentro de <code>ul</code>, <code>ol</code> o <code>menu</code>.</p>",
            example: "<li>Completar el nivel 1</li>",
            ref: "Nivel 4"
        },
        "table": {
            title: "<table> — Tabla de datos",
            desc: "<p>Estructura tabular: filas (<code>tr</code>) con celdas (<code>td</code> o <code>th</code>). Sirve para datos que se comparan entre sí, no para maquetar.</p>",
            example: "<table>\n  <tr><th>Curso</th><th>Nivel</th></tr>\n  <tr><td>Python</td><td>1</td></tr>\n</table>",
            ref: "Nivel 4"
        },
        "thead": {
            title: "<thead> — Cabecera de la tabla",
            desc: "<p>Grupo con los títulos de las columnas de la tabla.</p>",
            example: "<thead>\n  <tr><th>Nombre</th><th>Puntos</th></tr>\n</thead>",
            ref: "Nivel 4"
        },
        "tbody": {
            title: "<tbody> — Cuerpo de la tabla",
            desc: "<p>Grupo con las filas de datos de la tabla.</p>",
            example: "<tbody>\n  <tr><td>Ana</td><td>120</td></tr>\n</tbody>",
            ref: "Nivel 4"
        },
        "tr": {
            title: "<tr> — Fila de tabla",
            desc: "<p>Una fila de la tabla, con sus celdas dentro.</p>",
            example: "<tr><td>Ana</td><td>120</td></tr>",
            ref: "Nivel 4"
        },
        "td": {
            title: "<td> — Celda de datos",
            desc: "<p>Celda normal de la tabla. Su contenido es el dato que se muestra.</p>",
            example: "<td>Steven</td>",
            ref: "Nivel 4"
        },
        "th": {
            title: "<th> — Celda de encabezado",
            desc: "<p>Celda que actúa como título de columna o de fila. Se muestra en negrita y los lectores de pantalla la usan para nombrar la columna.</p>",
            example: "<th>Rango</th>",
            ref: "Nivel 4"
        },
        "form": {
            title: "<form> — Formulario",
            desc: "<p>Agrupa controles para enviar datos. El atributo <code>action</code> indica a dónde van y <code>method</code> cómo.</p>",
            example: "<form action='/guardar' method='post'>\n  <input name='nombre'>\n</form>",
            ref: "Nivel 5"
        },
        "input": {
            title: "<input> — Campo de entrada",
            desc: "<p>Campo de un solo renglón. Su <code>type</code> decide el comportamiento: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>radio</code>, <code>checkbox</code> o <code>file</code>.</p>",
            example: "<input type='text' name='nombre' placeholder='Tu nombre'>",
            ref: "Nivel 5"
        },
        "button": {
            title: "<button> — Botón",
            desc: "<p>Botón pulsable. Dentro de un formulario envía los datos; con <code>type='button'</code> solo ejecuta JavaScript.</p>",
            example: "<button type='submit'>Entrar</button>",
            ref: "Nivel 5"
        },
        "label": {
            title: "<label> — Etiqueta de un control",
            desc: "<p>Texto asociado a un campo. Al pulsarlo enfoca el control, y su atributo <code>for</code> lo conecta con el <code>id</code> del campo.</p>",
            example: "<label for='email'>Correo</label>\n<input id='email' type='email'>",
            ref: "Nivel 5"
        },
        "select": {
            title: "<select> — Lista desplegable",
            desc: "<p>Campo que muestra una lista de opciones y deja elegir una. Cada opción se define con <code>option</code>.</p>",
            example: "<select name='curso'>\n  <option value='python'>Python</option>\n</select>",
            ref: "Nivel 5"
        },
        "option": {
            title: "<option> — Opción de un desplegable",
            desc: "<p>Cada opción de un <code>select</code>. El atributo <code>value</code> es lo que se envía al servidor.</p>",
            example: "<option value='ruby'>Ruby</option>",
            ref: "Nivel 5"
        },
        "textarea": {
            title: "<textarea> — Campo de texto largo",
            desc: "<p>Campo de varias líneas para escribir texto largo. El contenido inicial va entre las etiquetas.</p>",
            example: "<textarea name='bio' rows='4'></textarea>",
            ref: "Nivel 5"
        },
        "header": {
            title: "<header> — Cabecera de la página",
            desc: "<p>Zona introductoria de la página o de una sección. Normalmente lleva el logotipo, el título y la navegación principal.</p>",
            example: "<header>\n  <h1>Academia</h1>\n</header>",
            ref: "Nivel 6"
        },
        "main": {
            title: "<main> — Contenido principal",
            desc: "<p>El contenido único y central de la página. Debe haber uno solo: es lalandmark que usan los lectores de pantalla para saltar al contenido.</p>",
            example: "<main>\n  <h1>Curso de Python</h1>\n</main>",
            ref: "Nivel 6"
        },
        "footer": {
            title: "<footer> — Pie de la página",
            desc: "<p>Zona final de la página o de una sección. Suele contener créditos, enlaces secundarios o datos de contacto.</p>",
            example: "<footer>\n  <p>Status Code 418</p>\n</footer>",
            ref: "Nivel 6"
        },
        "article": {
            title: "<article> — Contenido independiente",
            desc: "<p>Un bloque con sentido propio y publicable por separado: una noticia, una entrada de blog o una ficha de curso.</p>",
            example: "<article>\n  <h2>Nivel 1</h2>\n  <p>Las variables...</p>\n</article>",
            ref: "Nivel 6"
        },
        "section": {
            title: "<section> — Sección temática",
            desc: "<p>Agrupa contenido relacionado. No es una caja visual: es unadivision con significado en el documento.</p>",
            example: "<section>\n  <h2>Cursos</h2>\n</section>",
            ref: "Nivel 6"
        },
        "aside": {
            title: "<aside> — Contenido complementario",
            desc: "<p>Información lateral relacionada pero no esencial: glosarios, notas o publicidad.</p>",
            example: "<aside>\n  <p>Consejo: lee el código en voz alta.</p>\n</aside>",
            ref: "Nivel 6"
        },
        "div": {
            title: "<div> — Contenedor genérico",
            desc: "<p>Caja neutra sin significado propio. Útil para agrupar y aplicar estilos, pero si puede ser una etiqueta semántica, mejor la etiqueta.</p>",
            example: "<div class='glass p-6'>Contenido</div>",
            ref: "Nivel 1"
        },
        "span": {
            title: "<span> — Fragmento en línea",
            desc: "<p>Envuelve un trozo de texto dentro de una frase para darle estilo sin romper el flujo. Es un elemento en línea.</p>",
            example: "<p>Puntos: <span class='text-accent'>120</span></p>",
            ref: "Nivel 12"
        },
        "strong": {
            title: "<strong> — Énfasis importante",
            desc: "<p>Marca el texto como importante. A diferencia de <code>b</code>, dice <em>qué</em> significa y no solo <em>cómo</em> se ve.</p>",
            example: "<p><strong>Ojo:</strong> esto borra todo.</p>",
            ref: "Nivel 1"
        },
        "em": {
            title: "<em> — Énfasis",
            desc: "<p>Resalta el texto con énfasis. Se usa para ironyías o para marcar una palabra relevante dentro de la frase.</p>",
            example: "<p>Eso fue <em>muy</em> rápido.</p>",
            ref: "Nivel 1"
        },
        "code": {
            title: "<code> — Fragmento de código",
            desc: "<p>Marca un trozo como código con tipografía monoespaciada. Se usa dentro de un <code>pre</code> para bloques de varias líneas.</p>",
            example: "<p>Usa <code>print()</code> para mostrar texto.</p>",
            ref: "Nivel 2"
        },
        "pre": {
            title: "<pre> — Bloque de código",
            desc: "<p>Conserva los saltos de línea y los espacios del código, que es justo lo que un fragmento de programa necesita.</p>",
            example: "<pre><code>for i in range(3):\n    print(i)</code></pre>",
            ref: "Nivel 2"
        },
        "script": {
            title: "<script> — Código JavaScript",
            desc: "<p>Ejecuta JavaScript en la página. Con el atributo <code>defer</code> se carga en paralelo y se ejecuta después de analizar el documento.</p>",
            example: "<script src='assets/js/dictionaries.js' defer></script>",
            ref: "Nivel 15"
        },
        "color": {
            title: "color — Color del texto",
            desc: "<p>Define el color del texto. Se puede escribir con nombre, hexadecimal (<code>#7aa2f7</code>) o con las funciones <code>rgb()</code> y <code>hsl()</code>.</p>",
            example: "color: #a9b1d6;",
            ref: "Nivel 3"
        },
        "background": {
            title: "background — Fondo",
            desc: "<p>Atajo que define color, imagen, posición y repetición del fondo en una sola regla.</p>",
            example: "background: #1a1b26 url('fondo.png') center / cover no-repeat;",
            ref: "Nivel 7"
        },
        "background-color": {
            title: "background-color — Color de fondo",
            desc: "<p>Define el color de fondo de un elemento, por detrás de su contenido.</p>",
            example: "background-color: #24283b;",
            ref: "Nivel 8"
        },
        "margin": {
            title: "margin — Margen exterior",
            desc: "<p>Espacio entre el elemento y lo que tiene alrededor. No forma parte del tamaño del elemento y se puede fijar por lados.</p>",
            example: "margin-bottom: 2rem;",
            ref: "Nivel 8"
        },
        "padding": {
            title: "padding — Relleno interior",
            desc: "<p>Espacio entre el contenido y el borde del elemento. Sí cuenta dentro del tamaño final de la caja.</p>",
            example: "padding: 1.5rem;",
            ref: "Nivel 8"
        },
        "border": {
            title: "border — Borde",
            desc: "<p>Define el borde de un elemento con tres valores: grosor, estilo y color.</p>",
            example: "border: 1px solid #414868;",
            ref: "Nivel 8"
        },
        "width": {
            title: "width — Ancho",
            desc: "<p>Fija el ancho de la caja. Acepta medidas, porcentajes o palabras clave como <code>auto</code> y <code>fit-content</code>.</p>",
            example: "width: 100%;",
            ref: "Nivel 3"
        },
        "height": {
            title: "height — Alto",
            desc: "<p>Fija el alto de la caja. Igual que el ancho, acepta medidas, porcentajes y valores automáticos.</p>",
            example: "height: 80vh;",
            ref: "Nivel 3"
        },
        "display": {
            title: "display — Cómo se muestra el elemento",
            desc: "<p>Decide el modelo de maquetación del elemento: <code>block</code>, <code>inline</code>, <code>flex</code>, <code>grid</code> o <code>none</code>.</p>",
            example: "display: flex;",
            ref: "Nivel 9"
        },
        "flex": {
            title: "flex — Distribución flexible",
            desc: "<p>Convierte el elemento en un contenedor flexible y controla cómo crece o se encoge cada hijo.</p>",
            example: "flex: 1;",
            ref: "Nivel 9"
        },
        "grid": {
            title: "grid — Rejilla",
            desc: "<p>Convierte el elemento en una rejilla de filas y columnas. Muy útil para distribute tarjetas de forma uniforme.</p>",
            example: "display: grid;\ngrid-template-columns: repeat(3, 1fr);",
            ref: "Nivel 10"
        },
        "gap": {
            title: "gap — Separación entre hijos",
            desc: "<p>Espacio entre los hijos de un contenedor flex o grid. Unlike <code>margin</code>, no añade espacio en los bordes exteriores.</p>",
            example: "gap: 1rem;",
            ref: "Nivel 9"
        },
        "justify-content": {
            title: "justify-content — Distribución horizontal",
            desc: "<p>En flex y grid, decide cómo se reparten los hijos a lo largo del eje principal: al inicio, al centro o con espacio entre ellos.</p>",
            example: "justify-content: center;",
            ref: "Nivel 9"
        },
        "align-items": {
            title: "align-items — Alineación vertical",
            desc: "<p>En flex y grid, decide cómo se alinean los hijos en el eje transversal.</p>",
            example: "align-items: center;",
            ref: "Nivel 9"
        },
        "position": {
            title: "position — Posicionamiento",
            desc: "<p>Define cómo se coloca el elemento: <code>static</code>, <code>relative</code>, <code>absolute</code>, <code>fixed</code> o <code>sticky</code>.</p>",
            example: "position: fixed;\ntop: 0;",
            ref: "Nivel 11"
        },
        "font-size": {
            title: "font-size — Tamaño de letra",
            desc: "<p>Define el tamaño del texto. Conviene usar medidas relativas como <code>rem</code> para que responda al tamaño de letra del usuario.</p>",
            example: "font-size: 1.25rem;",
            ref: "Nivel 11"
        },
        "font-weight": {
            title: "font-weight — Grosor de la letra",
            desc: "<p>Define el grosor del texto: de <code>100</code> a <code>900</code>, o con las palabras <code>normal</code> y <code>bold</code>.</p>",
            example: "font-weight: 700;",
            ref: "Nivel 11"
        },
        "text-align": {
            title: "text-align — Alineación del texto",
            desc: "<p>Alinea el texto dentro de su contenedor: a la izquierda, al centro, a la derecha o justificado.</p>",
            example: "text-align: center;",
            ref: "Nivel 11"
        },
        "border-radius": {
            title: "border-radius — Esquinas redondeadas",
            desc: "<p>Redondea las esquinas de la caja. Un valor grande crea una forma de píldora.</p>",
            example: "border-radius: 12px;",
            ref: "Nivel 11"
        },
        "box-shadow": {
            title: "box-shadow — Sombra de la caja",
            desc: "<p>Dibuja una sombra fuera (o dentro, con <code>inset</code>) de la caja. Aporta profundidad sin usar imágenes.</p>",
            example: "box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);",
            ref: "Nivel 12"
        },
        "opacity": {
            title: "opacity — Opacidad",
            desc: "<p>Define la transparencia del elemento, de 0 (invisible) a 1 (opaco). Afecta también a sus hijos.</p>",
            example: "opacity: 0.8;",
            ref: "Nivel 12"
        },
        "z-index": {
            title: "z-index — Orden de superposición",
            desc: "<p>Define qué elemento se dibuja encima cuando se solapan. Solo funciona con <code>position</code> distinto de <code>static</code>.</p>",
            example: "z-index: 50;",
            ref: "Nivel 12"
        },
        "transform": {
            title: "transform — Transformaciones",
            desc: "<p>Permite mover, rotar, escalar o inclinar el elemento sin alterar su hueco en el flujo.</p>",
            example: "transform: translateY(-10px) scale(1.05);",
            ref: "Nivel 13"
        },
        "transition": {
            title: "transition — Animación suave",
            desc: "<p>Indica qué propiedad se anima y durante cuánto tiempo. El navegador interpola el valor intermedio.</p>",
            example: "transition: all 0.3s ease;",
            ref: "Nivel 14"
        },
        "cursor": {
            title: "cursor — Cursor del ratón",
            desc: "<p>Cambia el puntero que se muestra al pasar por encima del elemento. Es una pista visual de que hay algo interactivo.</p>",
            example: "cursor: pointer;",
            ref: "Nivel 12"
        },
        "overflow": {
            title: "overflow — Contenido que desborda",
            desc: "<p>Decide qué pasa cuando el contenido no cabe: se muestra (<code>visible</code>), se recorta (<code>hidden</code>) o aparece una barra de desplazamiento.</p>",
            example: "overflow-x: auto;",
            ref: "Nivel 13"
        },
        "const": {
            title: "const — Constante",
            desc: "<p>Declara una variable que no puede cambiar de valor después de asignarse. Es la opción por defecto para cualquier dato que no se vaya a reasignar.</p>",
            example: "const MAX_PUNTOS = 100;",
            ref: "Nivel 15"
        },
        "let": {
            title: "let — Variable reasignable",
            desc: "<p>Declara una variable que sí puede cambiar de valor más adelante. A diferencia de <code>var</code>, su alcance está limitado al bloque.</p>",
            example: "let puntos = 0;\npuntos += 10;",
            ref: "Nivel 15"
        },
        "var": {
            title: "var — Variable antigua",
            desc: "<p>La forma clásica de declarar variables. Su alcance es la función entera y puederedeclararse, por eso hoy se evita en favor de <code>let</code> y <code>const</code>.</p>",
            example: "var puntos = 0;",
            ref: "Nivel 15"
        },
        "function": {
            title: "function — Declarar una función",
            desc: "<p>Define un bloque de código reutilizable. Puede recibir parámetros y devolver un valor con <code>return</code>.</p>",
            example: "function saludar(nombre) {\n  return 'Hola ' + nombre;\n}",
            ref: "Nivel 17"
        },
        "return": {
            title: "return — Devolver un resultado",
            desc: "<p>Termina la función y entrega el valor a quien la llamó. Sin <code>return</code>, la función devuelve <code>undefined</code>.</p>",
            example: "function doble(x) {\n  return x * 2;\n}",
            ref: "Nivel 17"
        },
        "if": {
            title: "if — Condición",
            desc: "<p>Ejecuta un bloque solo si la condición es verdadera. La condición se escribe entre paréntesis y sin punto y coma.</p>",
            example: "if (energia < 20) {\n  console.log('Batería baja');\n}",
            ref: "Nivel 16"
        },
        "else": {
            title: "else — Caso por defecto",
            desc: "<p>Bloque de respaldo que se ejecuta cuando la condición anterior no se cumplió.</p>",
            example: "if (edad >= 18) {\n  console.log('Acceso');\n} else {\n  console.log('Denegado');\n}",
            ref: "Nivel 16"
        },
        "for": {
            title: "for — Bucle con contador",
            desc: "<p>Repite un bloque un número concreto de veces. Necesita tres partes: inicio, condición y actualización del contador.</p>",
            example: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
            ref: "Nivel 16"
        },
        "while": {
            title: "while — Bucle por condición",
            desc: "<p>Repite el bloque mientras la condición siga siendo verdadera. Si la condición nunca cambia, el bucle no termina.</p>",
            example: "let vida = 3;\nwhile (vida > 0) {\n  vida--;\n}",
            ref: "Nivel 16"
        },
        "forEach": {
            title: "forEach() — Recorrer un array",
            desc: "<p>Ejecuta una función una vez por cada elemento de un array o de un NodeList. Se usa sobre todo para el DOM.</p>",
            example: "document.querySelectorAll('li').forEach(el => {\n  el.classList.add('activo');\n});",
            ref: "Nivel 20"
        },
        "map": {
            title: "map() — Transformar un array",
            desc: "<p>Aplica una función a cada elemento y devuelve un array nuevo con los resultados, sin modificar el original.</p>",
            example: "const dobles = [1, 2, 3].map(n => n * 2);",
            ref: "Nivel 17"
        },
        "filter": {
            title: "filter() — Quedarse con algunos",
            desc: "<p>Devuelve un array nuevo con solo los elementos que cumplen la condición.</p>",
            example: "const pares = [1, 2, 3].filter(n => n % 2 === 0);",
            ref: "Nivel 17"
        },
        "reduce": {
            title: "reduce() — Reducir a un valor",
            desc: "<p>Acumula los elementos de un array en un único resultado: sumas, totales o cuentas.</p>",
            example: "const total = puntos.reduce((suma, p) => suma + p, 0);",
            ref: "Nivel 17"
        },
        "querySelector": {
            title: "querySelector() — Buscar un elemento",
            desc: "<p>Devuelve el primer elemento que coincide con el selector CSS, o <code>null</code> si no hay ninguno.</p>",
            example: "const titulo = document.querySelector('h1');",
            ref: "Nivel 18"
        },
        "querySelectorAll": {
            title: "querySelectorAll() — Buscar varios",
            desc: "<p>Devuelve una lista (NodeList) con todos los elementos que coinciden con el selector.</p>",
            example: "const filas = document.querySelectorAll('tr');",
            ref: "Nivel 18"
        },
        "getElementById": {
            title: "getElementById() — Buscar por id",
            desc: "<p>Devuelve el elemento con ese identificador. Es más rápido que buscar por selector, pero solo funciona con ids únicos.</p>",
            example: "const panel = document.getElementById('lesson-content');",
            ref: "Nivel 18"
        },
        "addEventListener": {
            title: "addEventListener() — Escuchar eventos",
            desc: "<p>Registra una función que se ejecutará cuando ocurra un evento (<code>click</code>, <code>submit</code>, <code>keydown</code>...).</p>",
            example: "boton.addEventListener('click', () => {\n  console.log('Click');\n});",
            ref: "Nivel 18"
        },
        "classList": {
            title: "classList — Lista de clases",
            desc: "<p>Da acceso a las clases CSS de un elemento para añadirlas, quitarlas o comprobar si están: <code>add</code>, <code>remove</code>, <code>toggle</code> y <code>contains</code>.</p>",
            example: "elemento.classList.add('oculto');\nelemento.classList.remove('oculto');",
            ref: "Nivel 18"
        },
        "innerHTML": {
            title: "innerHTML — Contenido HTML",
            desc: "<p>Lee o escribe el HTML que hay dentro de un elemento. Si el dato viene del usuario, hay que sanitizarlo o usar <code>textContent</code>.</p>",
            example: "document.getElementById('salida').innerHTML = '<p>Listo</p>';",
            ref: "Nivel 18"
        },
        "textContent": {
            title: "textContent — Contenido como texto",
            desc: "<p>Igual que <code>innerHTML</code>, pero siempre como texto plano. Es la opción segura cuando el contenido viene de fuera.</p>",
            example: "document.getElementById('salida').textContent = 'Listo';",
            ref: "Nivel 18"
        },
        "JSON": {
            title: "JSON — Intercambio de datos",
            desc: "<p>Formato estándar para enviar datos entre servidor y navegador. <code>JSON.parse</code> convierte un texto en objeto y <code>JSON.stringify</code> hace el camino inverso.</p>",
            example: "const datos = JSON.parse(texto);\nconst texto = JSON.stringify(datos);",
            ref: "Nivel 19"
        },
        "Promise": {
            title: "Promise — Resultado futuro",
            desc: "<p>Representa un valor que todavía no está disponible. Puede estar pendiente, cumplida o rechazada, y se espera con <code>await</code>.</p>",
            example: "const promesa = new Promise((resolve, reject) => resolve('Listo'));",
            ref: "Nivel 19"
        },
        "async": {
            title: "async — Función asíncrona",
            desc: "<p>Marca una función como asíncrona: puede esperar resultados sin bloquear el navegador. Sus errores se capturan con <code>try/catch</code>.</p>",
            example: "async function cargar() {\n  const datos = await fetch('/api/datos');\n}",
            ref: "Nivel 19"
        },
        "await": {
            title: "await — Esperar un resultado",
            desc: "<p>Pausa la función asíncrona hasta que la promesa se resuelve, y devuelve su valor. Solo se usa dentro de <code>async</code>.</p>",
            example: "const respuesta = await fetch('/api/user');\nconst datos = await respuesta.json();",
            ref: "Nivel 19"
        },
        "fetch": {
            title: "fetch() — Peticiones HTTP",
            desc: "<p>Realiza una petición a un servidor y devuelve una promesa con la respuesta. Trae JSON, texto o archivos sin recargar la página.</p>",
            example: "const respuesta = await fetch('/api/user');\nconst datos = await respuesta.json();",
            ref: "Nivel 19"
        },
        "try": {
            title: "try — Bloque de error",
            desc: "<p>Ejecuta un bloque que podría fallar. Si lanza un error, la ejecución salta al <code>catch</code>.</p>",
            example: "try {\n  await cargar();\n} catch (error) {\n  console.error(error);\n}",
            ref: "Nivel 19"
        },
        "catch": {
            title: "catch — Capturar el error",
            desc: "<p>Recibe el error lanzado por el <code>try</code> y permite recuperarse sin romper toda la aplicación.</p>",
            example: "catch (error) {\n  mostrarToast('No se pudo cargar');\n}",
            ref: "Nivel 19"
        },
        "setTimeout": {
            title: "setTimeout() — Ejecutar más tarde",
            desc: "<p>Programa una función para que se ejecute después de un tiempo en milisegundos. No bloquea: el navegador sigue respondiendo mientras tanto.</p>",
            example: "setTimeout(() => {\n  mostrarCarga(false);\n}, 800);",
            ref: "Nivel 19"
        },
        "setInterval": {
            title: "setInterval() — Repetir cada X tiempo",
            desc: "<p>Ejecuta una función cada cierto número de milisegundos, de forma indefinida. Se detiene con <code>clearInterval</code>.</p>",
            example: "const reloj = setInterval(actualizarReloj, 1000);",
            ref: "Nivel 19"
        },
        "localStorage": {
            title: "localStorage — Almacenamiento local",
            desc: "<p>Guarda datos en el navegador de forma persistente, como cadenas de texto. Se lee con <code>getItem</code> y se escribe con <code>setItem</code>.</p>",
            example: "localStorage.setItem('tema', 'dark');\nconst tema = localStorage.getItem('tema');",
            ref: "Nivel 20"
        },
        "parse": {
            title: "JSON.parse() — Texto a objeto",
            desc: "<p>Convierte un texto JSON en un objeto de JavaScript. Lanza un error si el texto no tiene un formato válido.</p>",
            example: "const datos = JSON.parse('{\"nombre\": \"Ana\"}');",
            ref: "Nivel 19"
        },
        "stringify": {
            title: "JSON.stringify() — Objeto a texto",
            desc: "<p>Convierte un objeto de JavaScript en texto JSON, listo para enviarlo por la red o guardarlo.</p>",
            example: "const texto = JSON.stringify({ nombre: 'Ana' });",
            ref: "Nivel 19"
        }
    },
    database: {
        "SELECT": {
            title: "SELECT — Leer datos",
            desc: "<p>Consulta que devuelve filas de una o varias tablas. Es la instrucción de solo lectura: no modifica nada.</p>",
            example: "SELECT id, email FROM usuarios;",
            ref: "Nivel 2"
        },
        "FROM": {
            title: "FROM — Tabla de origen",
            desc: "<p>Indica de qué tabla o tablas se leen los datos. Siempre acompaña a un <code>SELECT</code>.</p>",
            example: "SELECT * FROM usuarios;",
            ref: "Nivel 2"
        },
        "WHERE": {
            title: "WHERE — Filtro de filas",
            desc: "<p>Restringe qué filas cumplen la consulta. Solo se devuelven las que satisfacen la condición.</p>",
            example: "SELECT * FROM usuarios WHERE edad > 18;",
            ref: "Nivel 4"
        },
        "AS": {
            title: "AS — Alias",
            desc: "<p>Renombra una columna o una tabla dentro de la consulta para que el resultado se lea mejor.</p>",
            example: "SELECT nombre AS 'Nombre del usuario' FROM usuarios;",
            ref: "Nivel 1"
        },
        "AND": {
            title: "AND — Las dos condiciones",
            desc: "<p>Une dos condiciones: la fila debe cumplir las dos para entrar en el resultado.</p>",
            example: "SELECT * FROM usuarios\nWHERE edad >= 18 AND ciudad = 'Madrid';",
            ref: "Nivel 6"
        },
        "OR": {
            title: "OR — Cualquiera de las dos",
            desc: "<p>Une dos condiciones: basta con que se cumpla una para que la fila entre en el resultado.</p>",
            example: "SELECT * FROM productos\nWHERE categoria = 'electronica' OR precio < 50;",
            ref: "Nivel 6"
        },
        "NOT": {
            title: "NOT — Negar una condición",
            desc: "<p>Invierte el resultado de una condición.</p>",
            example: "SELECT * FROM usuarios WHERE NOT estado = 'activo';",
            ref: "Nivel 6"
        },
        "IN": {
            title: "IN — Pertenencia a una lista",
            desc: "<p>Comprueba que el valor esté dentro de un conjunto. Mucho más limpio que encadenar varios <code>OR</code>.</p>",
            example: "SELECT * FROM usuarios\nWHERE pais IN ('España', 'México', 'Colombia');",
            ref: "Nivel 6"
        },
        "BETWEEN": {
            title: "BETWEEN — Rango inclusivo",
            desc: "<p>Comprueba que el valor esté entre dos límites, ambos incluidos.</p>",
            example: "SELECT * FROM pedidos\nWHERE fecha BETWEEN '2024-01-01' AND '2024-12-31';",
            ref: "Nivel 6"
        },
        "LIKE": {
            title: "LIKE — Coincidencia de patrón",
            desc: "<p>Busca textos que siguen un patrón. <code>%</code> significa cualquier secuencia y <code>_</code> un solo carácter.</p>",
            example: "SELECT * FROM usuarios WHERE email LIKE '%@gmail.com';",
            ref: "Nivel 6"
        },
        "IS": {
            title: "IS — Comparación con NULL",
            desc: "<p>La forma correcta de comparar con <code>NULL</code>, porque <code>=</code> no funciona con valores nulos.</p>",
            example: "SELECT * FROM usuarios WHERE email IS NULL;",
            ref: "Nivel 12"
        },
        "NULL": {
            title: "NULL — Sin valor",
            desc: "<p>Representa la ausencia de dato. No es lo mismo que una cadena vacía ni que el número cero.</p>",
            example: "INSERT INTO usuarios (email) VALUES (NULL);",
            ref: "Nivel 11"
        },
        "EXISTS": {
            title: "EXISTS — Existe alguna fila",
            desc: "<p>Devuelve verdadero si la subconsulta devuelve al menos una fila. Se usa mucho en consultas relacionadas.</p>",
            example: "SELECT * FROM usuarios u\nWHERE EXISTS (SELECT 1 FROM pedidos p WHERE p.usuario_id = u.id);",
            ref: "Nivel 4"
        },
        "INSERT": {
            title: "INSERT — Insertar filas",
            desc: "<p>Añade filas nuevas a una tabla. Se indica el destino (<code>INTO</code>), las columnas y los valores.</p>",
            example: "INSERT INTO usuarios (nombre, email) VALUES ('Ana', 'ana@mail.com');",
            ref: "Nivel 5"
        },
        "INTO": {
            title: "INTO — Tabla destino",
            desc: "<p>Indica en qué tabla se insertan los datos dentro de un <code>INSERT</code>.</p>",
            example: "INSERT INTO usuarios (nombre) VALUES ('Ana');",
            ref: "Nivel 5"
        },
        "UPDATE": {
            title: "UPDATE — Actualizar filas",
            desc: "<p>Modifica los valores de las filas que cumplen el filtro. Sin un <code>WHERE</code> se cambia la tabla entera.</p>",
            example: "UPDATE usuarios SET edad = 26 WHERE id = 1;",
            ref: "Nivel 6"
        },
        "SET": {
            title: "SET — Qué columnas cambiar",
            desc: "<p>Parte de un <code>UPDATE</code> que enumera las columnas y los valores nuevos, separados por comas.</p>",
            example: "UPDATE usuarios SET edad = 26, ciudad = 'Madrid' WHERE id = 1;",
            ref: "Nivel 11"
        },
        "DELETE": {
            title: "DELETE — Borrar filas",
            desc: "<p>Elimina las filas que cumplen el filtro. Sin <code>WHERE</code> vacía la tabla completa.</p>",
            example: "DELETE FROM usuarios WHERE id = 1;",
            ref: "Nivel 7"
        },
        "TRUNCATE": {
            title: "TRUNCATE — Vaciar la tabla",
            desc: "<p>Borra todas las filas de golpe y reinicia los contadores. Es más rápido que <code>DELETE</code> sin filtro, pero no admite <code>WHERE</code>.</p>",
            example: "TRUNCATE TABLE usuarios;",
            ref: "Nivel 7"
        },
        "JOIN": {
            title: "JOIN — Unir tablas",
            desc: "<p>Combina filas de dos tablas según una condición, normalmente una clave foránea con una clave primaria.</p>",
            example: "SELECT u.nombre, p.total\nFROM usuarios u\nJOIN pedidos p ON p.usuario_id = u.id;",
            ref: "Nivel 10"
        },
        "INNER": {
            title: "INNER JOIN — Solo coincidencias",
            desc: "<p>Devuelve únicamente las filas que tienen coincidencia en las dos tablas. Es el <code>JOIN</code> por defecto.</p>",
            example: "SELECT * FROM usuarios u\nINNER JOIN pedidos p ON p.usuario_id = u.id;",
            ref: "Nivel 12"
        },
        "LEFT": {
            title: "LEFT JOIN — Conserva la tabla izquierda",
            desc: "<p>Devuelve todas las filas de la tabla izquierda y, si hay coincidencia, las de la derecha. Las que no tienen, vienen con <code>NULL</code>.</p>",
            example: "SELECT u.nombre, p.total\nFROM usuarios u\nLEFT JOIN pedidos p ON p.usuario_id = u.id;",
            ref: "Nivel 12"
        },
        "RIGHT": {
            title: "RIGHT JOIN — Conserva la tabla derecha",
            desc: "<p>El inverso de <code>LEFT JOIN</code>: manda la tabla de la derecha y rellena con <code>NULL</code> lo que no empareja.</p>",
            example: "SELECT * FROM pedidos p\nRIGHT JOIN usuarios u ON p.usuario_id = u.id;",
            ref: "Curso de Bases de Datos"
        },
        "OUTER": {
            title: "OUTER JOIN — Unión completa",
            desc: "<p><code>FULL OUTER JOIN</code> devuelve las filas de las dos tablas, emparejadas cuando se puede y con <code>NULL</code> cuando no.</p>",
            example: "SELECT * FROM usuarios u\nFULL OUTER JOIN pedidos p ON p.usuario_id = u.id;",
            ref: "Curso de Bases de Datos"
        },
        "ON": {
            title: "ON — Condición del enlace",
            desc: "<p>Define cómo se relacionan las filas de las tablas que se unen.</p>",
            example: "JOIN pedidos p ON p.usuario_id = u.id",
            ref: "Nivel 10"
        },
        "GROUP": {
            title: "GROUP BY — Agrupar filas",
            desc: "<p>Agrupa las filas que comparten el mismo valor en la columna indicada, para poder resumirlas con funciones de agregación.</p>",
            example: "SELECT ciudad, COUNT(*) FROM usuarios GROUP BY ciudad;",
            ref: "Nivel 11"
        },
        "BY": {
            title: "BY — Parte de la agrupación",
            desc: "<p>Completa las cláusulas <code>GROUP BY</code> y <code>ORDER BY</code>, indicando por qué columna se agrupa o se ordena.</p>",
            example: "SELECT * FROM usuarios ORDER BY nombre ASC;",
            ref: "Nivel 4"
        },
        "ORDER": {
            title: "ORDER BY — Ordenar el resultado",
            desc: "<p>Ordena las filas por una o varias columnas. <code>ASC</code> es ascendente (por defecto) y <code>DESC</code> descendente.</p>",
            example: "SELECT * FROM productos ORDER BY precio DESC;",
            ref: "Nivel 7"
        },
        "HAVING": {
            title: "HAVING — Filtro sobre grupos",
            desc: "<p>Filtra los resultados de un <code>GROUP BY</code>. A diferencia de <code>WHERE</code>, opera sobre grupos ya formados.</p>",
            example: "SELECT ciudad, COUNT(*) FROM usuarios\nGROUP BY ciudad HAVING COUNT(*) > 10;",
            ref: "Nivel 12"
        },
        "LIMIT": {
            title: "LIMIT — Limitar resultados",
            desc: "<p>Corta el número de filas devueltas. Imprescindible para la paginación.</p>",
            example: "SELECT * FROM productos ORDER BY precio DESC LIMIT 5;",
            ref: "Nivel 7"
        },
        "OFFSET": {
            title: "OFFSET — Saltar filas",
            desc: "<p>Indica cuántas filas se descartan antes de empezar a devolver resultados. Se combina con <code>LIMIT</code> para paginar.</p>",
            example: "SELECT * FROM productos LIMIT 10 OFFSET 20;",
            ref: "Nivel 7"
        },
        "DISTINCT": {
            title: "DISTINCT — Sin repetidos",
            desc: "<p>Elimina las filas duplicadas del resultado, dejando solo valores únicos.</p>",
            example: "SELECT DISTINCT ciudad FROM usuarios;",
            ref: "Nivel 8"
        },
        "COUNT": {
            title: "COUNT() — Contar filas",
            desc: "<p>Devuelve cuántas filas hay. <code>COUNT(*)</code> cuenta todas y <code>COUNT(columna)</code> solo las que tienen valor.</p>",
            example: "SELECT COUNT(*) FROM usuarios;",
            ref: "Nivel 11"
        },
        "SUM": {
            title: "SUM() — Sumar",
            desc: "<p>Suma los valores de una columna numérica. Devuelve <code>NULL</code> si no hay filas.</p>",
            example: "SELECT SUM(precio) FROM pedidos;",
            ref: "Nivel 13"
        },
        "AVG": {
            title: "AVG() — Promedio",
            desc: "<p>Calcula la media de los valores de una columna numérica.</p>",
            example: "SELECT AVG(edad) FROM usuarios;",
            ref: "Nivel 13"
        },
        "MIN": {
            title: "MIN() — Valor mínimo",
            desc: "<p>Devuelve el valor más pequeño de la columna.</p>",
            example: "SELECT MIN(precio) FROM productos;",
            ref: "Nivel 13"
        },
        "MAX": {
            title: "MAX() — Valor máximo",
            desc: "<p>Devuelve el valor más grande de la columna.</p>",
            example: "SELECT MAX(precio) FROM productos;",
            ref: "Nivel 13"
        },
        "UNION": {
            title: "UNION — Unir resultados",
            desc: "<p>Combina dos consultas apilando sus resultados. <code>UNION</code> elimina duplicados y <code>UNION ALL</code> los conserva.</p>",
            example: "SELECT nombre FROM usuarios\nUNION\nSELECT nombre FROM empleados;",
            ref: "Nivel 12"
        },
        "ALL": {
            title: "ALL — Sin filtrar duplicados",
            desc: "<p>Modificador de <code>UNION</code> que mantiene todas las filas, incluso las repetidas. También aparece en comparaciones con subconsultas.</p>",
            example: "SELECT nombre FROM usuarios UNION ALL SELECT nombre FROM empleados;",
            ref: "Nivel 12"
        },
        "CASE": {
            title: "CASE — Lógica condicional",
            desc: "<p>Permite decidir el valor de una columna según condiciones, como un <code>if/else</code> dentro de la consulta.</p>",
            example: "SELECT CASE WHEN edad >= 18 THEN 'Mayor' ELSE 'Menor' END FROM usuarios;",
            ref: "Curso de Bases de Datos"
        },
        "WHEN": {
            title: "WHEN — Condición del CASE",
            desc: "<p>Cada rama de un <code>CASE</code>: la condición que se comprueba y el valor que devuelve.</p>",
            example: "CASE WHEN puntos > 100 THEN 'Experto' END",
            ref: "Curso de Bases de Datos"
        },
        "THEN": {
            title: "THEN — Resultado de la rama",
            desc: "<p>Valor que devuelve un <code>CASE</code> cuando su <code>WHEN</code> se cumple.</p>",
            example: "CASE WHEN activo = 1 THEN 'Sí' ELSE 'No' END",
            ref: "Nivel 17"
        },
        "CREATE": {
            title: "CREATE — Crear una estructura",
            desc: "<p>Crea una tabla, un índice o una vista. Define las columnas con su tipo y sus restricciones.</p>",
            example: "CREATE TABLE usuarios (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL\n);",
            ref: "Nivel 8"
        },
        "TABLE": {
            title: "TABLE — Tabla",
            desc: "<p>Palabra clave que indica que la operación afecta a una tabla, ya sea para crearla, alterarla o vaciarla.</p>",
            example: "TRUNCATE TABLE usuarios;",
            ref: "Nivel 8"
        },
        "ALTER": {
            title: "ALTER — Modificar una tabla",
            desc: "<p>Cambia la estructura de una tabla existente: añade, renombra o borra columnas.</p>",
            example: "ALTER TABLE usuarios ADD COLUMN email TEXT;",
            ref: "Curso de Bases de Datos"
        },
        "DROP": {
            title: "DROP — Eliminar una estructura",
            desc: "<p>Borra una tabla, un índice o una vista. Es una operación definitiva.</p>",
            example: "DROP TABLE usuarios;",
            ref: "Curso de Bases de Datos"
        },
        "INDEX": {
            title: "INDEX — Índice",
            desc: "<p>Estructura auxiliar que acelera las búsquedas sobre una columna, a costa de occupy más espacio y ralentizar las escrituras.</p>",
            example: "CREATE INDEX idx_email ON usuarios (email);",
            ref: "Nivel 14"
        },
        "VIEW": {
            title: "VIEW — Vista",
            desc: "<p>Consulta guardada con nombre que se comporta como una tabla. Se recalcula al consultarla.</p>",
            example: "CREATE VIEW activos AS SELECT * FROM usuarios WHERE estado = 'activo';",
            ref: "Curso de Bases de Datos"
        },
        "PRIMARY": {
            title: "PRIMARY KEY — Clave primaria",
            desc: "<p>Columna que identifica de forma única cada fila. No se repite y nunca queda vacía. Suele ser <code>id</code>.</p>",
            example: "id INTEGER PRIMARY KEY",
            ref: "Nivel 8"
        },
        "KEY": {
            title: "KEY — Clave",
            desc: "<p>Parte de <code>PRIMARY KEY</code> y <code>FOREIGN KEY</code>. Una clave secundaria acelera las consultas sin impedir duplicados.</p>",
            example: "CREATE INDEX idx_nombre ON usuarios (nombre);",
            ref: "Nivel 8"
        },
        "FOREIGN": {
            title: "FOREIGN KEY — Clave foránea",
            desc: "<p>Columna que apunta a la clave primaria de otra tabla. Es lo que mantiene la coherencia entre tablas.</p>",
            example: "usuario_id INTEGER REFERENCES usuarios(id)",
            ref: "Nivel 9"
        },
        "REFERENCES": {
            title: "REFERENCES — Tabla referenciada",
            desc: "<p>Indica qué tabla y qué clave primaria está referenciando una clave foránea.</p>",
            example: "REFERENCES usuarios(id)",
            ref: "Nivel 9"
        },
        "BEGIN": {
            title: "BEGIN — Abrir transacción",
            desc: "<p>Arranca un bloque de operaciones que se confirman todas o ninguna. Es la clave para no dejar datos a medias.</p>",
            example: "BEGIN;\nUPDATE cuentas SET saldo = saldo - 100;\nUPDATE cuentas SET saldo = saldo + 100;\nCOMMIT;",
            ref: "Nivel 15"
        },
        "COMMIT": {
            title: "COMMIT — Confirmar la transacción",
            desc: "<p>Guarda de forma definitiva todos los cambios de la transacción abierta.</p>",
            example: "COMMIT;",
            ref: "Curso de Bases de Datos"
        },
        "ROLLBACK": {
            title: "ROLLBACK — Deshacer la transacción",
            desc: "<p>Cancela la transacción y devuelve los datos al estado anterior. Es el seguro ante un error a mitad del proceso.</p>",
            example: "ROLLBACK;",
            ref: "Nivel 15"
        },
        "EXPLAIN": {
            title: "EXPLAIN — Plan de ejecución",
            desc: "<p>Muestra cómo piensa el motor ejecutar la consulta: qué tablas toca, qué índices usa y cuánto coste estima. Sirve para detectar consultas lentas.</p>",
            example: "EXPLAIN SELECT * FROM usuarios WHERE email = 'ana@mail.com';",
            ref: "Nivel 18"
        },
        "setDoc": {
            title: "setDoc() — Guardar un documento",
            desc: "<p>Escribe un documento en Firestore creando el identificador si no existe o reemplazando el documento completo si ya existe.</p>",
            example: "await setDoc(doc(db, 'usuarios', 'ana001'), {\n  nombre: 'Ana',\n  edad: 25\n});",
            ref: "Nivel 5"
        },
        "getDoc": {
            title: "getDoc() — Leer un documento",
            desc: "<p>Lee un único documento por su identificador. Devuelve un <code>snapshot</code> con <code>exists()</code> y <code>data()</code>.</p>",
            example: "const snap = await getDoc(doc(db, 'usuarios', 'ana001'));\nif (snap.exists()) console.log(snap.data());",
            ref: "Nivel 5"
        },
        "addDoc": {
            title: "addDoc() — Crear con id automático",
            desc: "<p>Añade un documento nuevo letting que Firestore genere su identificador.</p>",
            example: "await addDoc(collection(db, 'usuarios'), { nombre: 'Carlos' });",
            ref: "Nivel 5"
        },
        "updateDoc": {
            title: "updateDoc() — Actualizar campos",
            desc: "<p>Modifica solo los campos indicados y deja el resto del documento intacto. Es más rápido que <code>setDoc</code> cuando el documento ya existe.</p>",
            example: "await updateDoc(doc(db, 'usuarios', 'ana001'), { edad: 26 });",
            ref: "Nivel 6"
        },
        "deleteDoc": {
            title: "deleteDoc() — Borrar un documento",
            desc: "<p>Elimina un documento de Firestore por su identificador.</p>",
            example: "await deleteDoc(doc(db, 'usuarios', 'ana001'));",
            ref: "Nivel 7"
        },
        "deleteField": {
            title: "deleteField() — Borrar un campo",
            desc: "<p>Marca un campo para que se elimine al actualizar el documento, sin tener que reescribirlo entero.</p>",
            example: "await updateDoc(ref, { telefono: deleteField() });",
            ref: "Nivel 7"
        },
        "onSnapshot": {
            title: "onSnapshot() — Escuchar cambios",
            desc: "<p>Se queda escuchando un documento o una consulta y ejecuta la función cada vez que los datos cambian, en tiempo real.</p>",
            example: "const unsub = onSnapshot(ref, (snap) => {\n  render(snap.data());\n});",
            ref: "Nivel 4"
        },
        "getDocs": {
            title: "getDocs() — Leer una colección",
            desc: "<p>Trae todos los documentos de una consulta de una sola vez. Para escuchar en vivo hay que usar <code>onSnapshot</code>.</p>",
            example: "const snap = await getDocs(collection(db, 'usuarios'));",
            ref: "Nivel 5"
        },
        "collection": {
            title: "collection() — Referencia a una colección",
            desc: "<p>Apunta a una colección de documentos dentro de una base de datos. Es el punto de partida de casi todas las operaciones de Firestore.</p>",
            example: "const ref = collection(db, 'usuarios');",
            ref: "Nivel 5"
        },
        "doc": {
            title: "doc() — Referencia a un documento",
            desc: "<p>Apunta a un documento concreto indicando su colección y su identificador.</p>",
            example: "const ref = doc(db, 'usuarios', 'ana001');",
            ref: "Nivel 5"
        },
        "query": {
            title: "query() — Consulta con filtros",
            desc: "<p>Construye una consulta sobre una colección combining condiciones, ordenaciones y límites.</p>",
            example: "const q = query(ref,\n  where('edad', '>=', 18),\n  orderBy('nombre'));\n",
            ref: "Nivel 5"
        },
        "where": {
            title: "where() — Filtro de documentos",
            desc: "<p>Aplica una condición a la consulta: el campo, el operador (<code>==</code>, <code>>=</code>, <code><=</code>, ...) y el valor.</p>",
            example: "where('edad', '>=', 18)",
            ref: "Nivel 5"
        },
        "increment": {
            title: "increment() — Incrementar un número",
            desc: "<p>Suma o resta una cantidad a un campo numérico sin tener que leer el valor actual. Evita condiciones de carrera.</p>",
            example: "await updateDoc(ref, { visitas: increment(1) });",
            ref: "Nivel 6"
        },
        "orderBy": {
            title: "orderBy() — Ordenar la consulta",
            desc: "<p>Ordena los resultados de una consulta por un campo, de forma ascendente o descendente.</p>",
            example: "query(ref, orderBy('nombre', 'desc'))",
            ref: "Nivel 12"
        }
    }
};
