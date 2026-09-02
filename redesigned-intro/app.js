/* ═══════════════════════════════════════════════════════════
   NEON CYBER ACADEMY — Verdadera Academia Redesign
   app.js — Full Logic: Course Data, Navigation, Quiz, Firebase
   ═══════════════════════════════════════════════════════════ */

// ─── Course Data (All 9 Levels) ───
const courseData = [
  {
    title: "Logica de Programacion: El Inicio",
    lesson: [
      {
        title: "Que es un Algoritmo?",
        dialogo: `<p>Un <strong>algoritmo</strong> es simplemente una serie de pasos logicos y precisos para resolver un problema. Piensa en una receta de cocina: lleva instrucciones exactas. Si alteras el orden y cocinas el huevo antes de romperlo... Desastre!</p>`
      },
      {
        title: "Pseudocodigo y Lenguajes",
        dialogo: `<p>El <strong>pseudocodigo</strong> es como estructuramos en lenguaje humano nuestras ideas antes de programar en un lenguaje formal (como Python, JavaScript o Ruby).</p><p>A lo largo de este curso de induccion, usaremos una sintaxis amigable para que te acostumbres al flujo y control de la informacion.</p>`
      },
      {
        title: "Pensamiento Logico Computacional",
        dialogo: `<p>A las computadoras no se les asume nada. Si les dices 'camina 5 pasos', no saben si detenerse en una pared a menos que se los detalles con anticipacion. Ese nivel de atencion al detalle es la Logica Computacional.</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Que es un algoritmo?", options: ["Un tipo de computadora", "Una serie de pasos logicos para resolver algo", "Un error del sistema", "Un lenguaje antiguo"], answer: "Una serie de pasos logicos para resolver algo" },
      { type: "multiple-choice", question: "Que es el pseudocodigo?", options: ["Un codigo malicioso", "Un lenguaje de maquina solo de 0s y 1s", "Nuestra manera humana de estructurar pasos logicos antes de programar", "Un error"], answer: "Nuestra manera humana de estructurar pasos logicos antes de programar" },
      { type: "multiple-choice", question: "Las computadoras tienen sentido comun?", options: ["Si, son muy inteligentes", "No, hacen exactamente y literalmente lo que les programas", "A veces, si tienen IA", "Si, pero se equivocan a menudo"], answer: "No, hacen exactamente y literalmente lo que les programas" }
    ]
  },
  {
    title: "Flujo y Toma de Decisiones",
    lesson: [
      {
        title: "El Concepto del Condicional (Si / Entonces)",
        dialogo: `<p>La magia de todo software esta estructurada en decisiones logicas, conocidas como <strong>if / else</strong>. Todo es 'SI pasa esto, HAZ esto. SINO, HAZ lo otro'. Es la bifurcacion de realidades en nuestras recetas algoritmicas.</p>`
      },
      {
        title: "El Concepto de Repeticion (Bucles)",
        dialogo: `<p>Otra gran ventaja de la logica robotica es automatizar lo tedioso. Con los <strong>Bucles (Loops)</strong>, instruimos al algoritmo a repetir la misma accion o decision miles de veces de forma constante hasta que se cumpla algun freno logico.</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Para que sirve un Condicional en Logica?", options: ["Para repetir codigo", "Para tomar decisiones bifurcando caminos (Si/Sino)", "Para guardar informacion", "Para borrar archivos"], answer: "Para tomar decisiones bifurcando caminos (Si/Sino)" },
      { type: "multiple-choice", question: "Que estructura usamos para repetir algo tedioso?", options: ["Un bucle (Loop)", "Una variable", "Un if", "Un texto"], answer: "Un bucle (Loop)" },
      { type: "multiple-choice", question: "Que elemento es fundamental evitar en un bucle logico?", options: ["Usar variables", "Saltarse turnos", "Crear ciclos infinitos sin condicion de salida", "Imprimir resultados cortos"], answer: "Crear ciclos infinitos sin condicion de salida" }
    ]
  },
  {
    title: "Variables y Datos",
    lesson: [
      {
        title: "Que es una Variable?",
        dialogo: `<p>Una <strong>variable</strong> es un espacio en memoria donde almacenamos informacion. Piensa en ella como una caja con una etiqueta: la etiqueta es el nombre de la variable, y lo que esta dentro es su valor.</p><p>Por ejemplo: si guardamos <strong>nombre = 'Ana'</strong>, la caja se llama 'nombre' y contiene el texto 'Ana'.</p>`
      },
      {
        title: "Tipos de Datos",
        dialogo: `<p>Los datos pueden ser de diferentes tipos:</p><ul><li><strong>Texto (String):</strong> 'Hola mundo', 'Ana', '123 Main St'</li><li><strong>Numero entero (Integer):</strong> 5, 100, -7</li><li><strong>Numero decimal (Float):</strong> 3.14, 0.5, -2.7</li><li><strong>Booleano:</strong> True o False (Verdadero o Falso)</li></ul><p>Es crucial conocer el tipo de dato porque no puedes sumar texto con numeros, por ejemplo.</p>`
      },
      {
        title: "Asignacion y Cambio de Valores",
        dialogo: `<p>Cuando creamos una variable, le <strong>asignamos</strong> un valor. Pero las variables pueden cambiar: si teniamos <strong>edad = 15</strong> y luego hacemos <strong>edad = 16</strong>, el valor anterior se pierde y se reemplaza por el nuevo.</p><p>Esto es fundamental para que los programas puedan 'recordar' y 'actualizar' informacion mientras se ejecutan.</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Que es una variable?", options: ["Un error en el codigo", "Un espacio en memoria con un nombre para guardar datos", "Un tipo de computadora", "Un lenguaje de programacion"], answer: "Un espacio en memoria con un nombre para guardar datos" },
      { type: "multiple-choice", question: "Cual de estos es un tipo de dato entero?", options: ["'Hola'", "3.14", "True", "42"], answer: "42" },
      { type: "multiple-choice", question: "Que pasa cuando reasignas una variable?", options: ["Se crea una segunda variable", "El valor anterior se reemplaza por el nuevo", "El programa se detiene", "Nada, las variables no cambian"], answer: "El valor anterior se reemplaza por el nuevo" }
    ]
  },
  {
    title: "Operadores y Expresiones",
    lesson: [
      {
        title: "Operadores Aritmeticos",
        dialogo: `<p>Los <strong>operadores aritmeticos</strong> nos permiten hacer calculos:</p><ul><li><strong>+</strong> Suma: 5 + 3 = 8</li><li><strong>-</strong> Resta: 10 - 4 = 6</li><li><strong>*</strong> Multiplicacion: 3 * 7 = 21</li><li><strong>/</strong> Division: 15 / 3 = 5</li></ul><p>Estos operadores trabajan con numeros y siguen las reglas matematicas de precedencia (multiplicacion antes que suma).</p>`
      },
      {
        title: "Operadores de Comparacion",
        dialogo: `<p>Para tomar decisiones, necesitamos comparar valores:</p><ul><li><strong>==</strong> Igual a: 5 == 5 es True</li><li><strong>!=</strong> Distinto de: 5 != 3 es True</li><li><strong>&gt;</strong> Mayor que: 10 &gt; 7 es True</li><li><strong>&lt;</strong> Menor que: 3 &lt; 8 es True</li><li><strong>&gt;=</strong> Mayor o igual que</li><li><strong>&lt;=</strong> Menor o igual que</li></ul><p>El resultado de una comparacion siempre es un booleano: True o False.</p>`
      },
      {
        title: "Operadores Logicos (AND, OR, NOT)",
        dialogo: `<p>Cuando necesitamos combinar multiples condiciones, usamos operadores logicos:</p><ul><li><strong>AND:</strong> Ambas condiciones deben ser verdaderas. 'Tengo llave Y la puerta esta cerrada' = puedo abrir.</li><li><strong>OR:</strong> Al menos una condicion debe ser verdadera. 'Tengo tarjeta O tengo efectivo' = puedo pagar.</li><li><strong>NOT:</strong> Invierte el valor. 'NO esta lloviendo' = puedo salir.</li></ul>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Cuanto es 5 + 3 * 2?", options: ["16", "11", "13", "10"], answer: "11" },
      { type: "multiple-choice", question: "Que resultado da: 10 != 10?", options: ["True", "False", "Error", "10"], answer: "False" },
      { type: "multiple-choice", question: "Si A=True y B=False, que da A AND B?", options: ["True", "False", "Error", "Depende"], answer: "False" }
    ]
  },
  {
    title: "Condicionales en Profundidad",
    lesson: [
      {
        title: "La Estructura IF",
        dialogo: `<p>El <strong>IF</strong> (SI) es la base de toda decision en un programa. Su logica es: 'SI esta condicion es verdadera, EJECUTA este bloque de instrucciones'.</p><p>Sin IF, los programas serian lineales: harian siempre lo mismo sin importar las circunstancias. Con IF, pueden adaptarse a diferentes situaciones.</p>`
      },
      {
        title: "ELSE y ELIF (Sino y Sino Si)",
        dialogo: `<p>Cuando la condicion del IF no se cumple, podemos usar:</p><ul><li><strong>ELSE:</strong> 'Si no se cumplio lo anterior, haz esto otro' (es el plan B por defecto)</li><li><strong>ELIF:</strong> 'Si no se cumplio lo anterior, PERO se cumple esta otra condicion, haz esto'</li></ul><p>Puedes tener multiples ELIF pero solo un ELSE al final de cada estructura.</p>`
      },
      {
        title: "Anidar Condiciones",
        dialogo: `<p>A veces necesitamos tomar decisiones DENTRO de otras decisiones. Esto se llama <strong>anidar condicionales</strong>:</p><p>SI tengo dinero > 100, ENTONCES SI quiero pizza, comprar pizza. SINO, comprar hamburguesa. SINO, comer en casa.</p><p>Cuidado con anidar demasiado: mas de 3 niveles de anidacion hace el codigo dificil de leer.</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Que pasa si la condicion del IF es falsa y no hay ELSE?", options: ["El programa se detiene", "Se ejecuta el siguiente codigo despues del IF", "Da error", "Se repite el IF"], answer: "Se ejecuta el siguiente codigo despues del IF" },
      { type: "multiple-choice", question: "Cuantos ELSE puede tener una estructura IF?", options: ["Ninguno", "Uno solo", "Ilimitados", "Dos"], answer: "Uno solo" },
      { type: "multiple-choice", question: "Que es anidar condicionales?", options: ["Usar muchos operadores", "Poner un IF dentro de otro IF", "Eliminar condicionales", "Un error de logica"], answer: "Poner un IF dentro de otro IF" }
    ]
  },
  {
    title: "Bucles y Repeticion",
    lesson: [
      {
        title: "El Bucle WHILE (Mientras)",
        dialogo: `<p>El <strong>WHILE</strong> (MIENTRAS) repite un bloque de instrucciones MIENTRAS su condicion sea verdadera.</p><p>Ejemplo: MIENTRAS haya cafe en la taza, sigue tomando. Cuando la taza este vacia (condicion falsa), para.</p><p>Peligro: Si la condicion nunca se vuelve falsa, tendras un <strong>bucle infinito</strong> que colgara tu programa.</p>`
      },
      {
        title: "El Bucle FOR (Para cada)",
        dialogo: `<p>El <strong>FOR</strong> (PARA CADA) repite un bloque de instrucciones un numero determinado de veces o para cada elemento en una coleccion.</p><p>Ejemplo: PARA CADA estudiante en el salon, imprime su nombre. Si hay 30 estudiantes, se repite 30 veces automaticamente.</p>`
      },
      {
        title: "Control de Bucles: Break y Continue",
        dialogo: `<p>A veces necesitamos controlar un bucle desde adentro:</p><ul><li><strong>Break (Romper):</strong> Detiene el bucle inmediatamente. Como un freno de emergencia.</li><li><strong>Continue (Continuar):</strong> Salta la iteracion actual y pasa a la siguiente. Como brincarte un escalon.</li></ul><p>Son herramientas poderosas pero deben usarse con cuidado para no hacer el codigo confuso.</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Que es un bucle infinito?", options: ["Un bucle que se repite para siempre", "Un bucle muy rapido", "Un bucle que nunca empieza", "Un tipo de variable"], answer: "Un bucle que se repite para siempre" },
      { type: "multiple-choice", question: "Que hace break dentro de un bucle?", options: ["Empieza el bucle de nuevo", "Salta una iteracion", "Detiene el bucle inmediatamente", "Nada"], answer: "Detiene el bucle inmediatamente" },
      { type: "multiple-choice", question: "Cual es la diferencia entre WHILE y FOR?", options: ["No hay diferencia", "WHILE repite mientras sea verdad, FOR repite N veces o por cada elemento", "FOR es mas rapido", "WHILE es para numeros"], answer: "WHILE repite mientras sea verdad, FOR repite N veces o por cada elemento" }
    ]
  },
  {
    title: "Funciones y Modularidad",
    lesson: [
      {
        title: "Que es una Funcion?",
        dialogo: `<p>Una <strong>funcion</strong> es un bloque de codigo reutilizable que hace una tarea especifica. Es como crear tu propio comando.</p><p>Ejemplo: En vez de escribir 10 lineas de codigo para calcular promedio cada vez que lo necesitas, creas una funcion 'calcular_promedio' y la usas donde quieras con una sola linea.</p>`
      },
      {
        title: "Parametros y Argumentos",
        dialogo: `<p>Las funciones pueden recibir datos de entrada llamados <strong>parametros</strong>:</p><ul><li><strong>Parametro:</strong> El nombre del dato que la funcion espera (ej: 'nombre', 'edad')</li><li><strong>Argumento:</strong> El valor real que le pasas cuando la llamas (ej: 'Ana', 25)</li></ul><p>Puedes tener funciones con 0, 1, 2 o mas parametros. Sin parametros, la funcion siempre hara lo mismo. Con parametros, se adapta a los datos que recibe.</p>`
      },
      {
        title: "Valor de Retorno",
        dialogo: `<p>Las funciones no solo ejecutan codigo, sino que pueden <strong>devolver un resultado</strong>:</p><p>La funcion 'calcular_promedio' recibe una lista de notas y DEVUELVE el promedio. Ese resultado se puede guardar en una variable o usar directamente.</p><p>Sin valor de retorno, la funcion ejecuta su codigo pero no da nada de vuelta (como un comando que solo imprime).</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Para que sirve una funcion?", options: ["Para guardar datos", "Para crear bloques de codigo reutilizables", "Para borrar archivos", "Para mostrar colores"], answer: "Para crear bloques de codigo reutilizables" },
      { type: "multiple-choice", question: "Que es un parametro?", options: ["El resultado de una funcion", "Un dato de entrada que recibe la funcion", "Un error en el codigo", "Un tipo de bucle"], answer: "Un dato de entrada que recibe la funcion" },
      { type: "multiple-choice", question: "Que es un valor de retorno?", options: ["Lo que la funcion DEVUELVE despues de ejecutarse", "El nombre de la funcion", "Un parametro extra", "Un error"], answer: "Lo que la funcion DEVUELVE despues de ejecutarse" }
    ]
  },
  {
    title: "Listas y Colecciones",
    lesson: [
      {
        title: "Que es una Lista?",
        dialogo: `<p>Una <strong>lista</strong> es una coleccion ordenada de elementos. Piensa en ella como una fila de cajas numeradas empezando desde 0.</p><p>Ejemplo: lista de compras [leche, pan, huevos]. El primer elemento (indice 0) es 'leche', el segundo (indice 1) es 'pan', y asi sucesivamente.</p>`
      },
      {
        title: "Operaciones con Listas",
        dialogo: `<p>Con las listas puedes hacer muchas operaciones:</p><ul><li><strong>Agregar:</strong> Anadir un elemento al final de la lista</li><li><strong>Eliminar:</strong> Quitar un elemento por su posicion o valor</li><li><strong>Acceder:</strong> Obtener un elemento por su indice</li><li><strong>Modificar:</strong> Cambiar el valor de un elemento en una posicion</li><li><strong>Buscar:</strong> Verificar si un elemento existe en la lista</li></ul>`
      },
      {
        title: "Recorrer una Lista",
        dialogo: `<p>Para procesar todos los elementos de una lista, la <strong>recorremos</strong> con un bucle FOR:</p><p>PARA CADA elemento en la lista, haz algo con ese elemento. Esto nos permite procesar 10, 100 o 10000 elementos con el mismo codigo.</p><p>Patron comun: el <strong>acumulador</strong> - recorrer una lista sumando o contando elementos para obtener un total.</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "En una lista [A, B, C], cual es el indice de B?", options: ["0", "1", "2", "3"], answer: "1" },
      { type: "multiple-choice", question: "Que significa recorrer una lista?", options: ["Borrarla", "Procesar cada elemento uno por uno", "Ordenarla alfabeticamente", "Copiarla"], answer: "Procesar cada elemento uno por uno" },
      { type: "multiple-choice", question: "Que es un patron acumulador?", options: ["Un tipo de variable", "Recorrer una lista sumando o contando elementos", "Un error comun", "Un bucle infinito"], answer: "Recorrer una lista sumando o contando elementos" }
    ]
  },
  {
    title: "Proyecto Final: Logica Aplicada",
    lesson: [
      {
        title: "Resolviendo Problemas Reales",
        dialogo: `<p>Todo lo que has aprendido se combina para resolver problemas del mundo real:</p><ol><li>Descomponer el problema en pasos pequenos (algoritmo)</li><li>Identificar que datos necesitamos (variables)</li><li>Tomar decisiones segun los datos (condicionales)</li><li>Repetir acciones cuando sea necesario (bucles)</li><li>Organizar codigo en bloques reutilizables (funciones)</li><li>Almacenar coleciones de datos (listas)</li></ol>`
      },
      {
        title: "Ejemplo: Sistema de Calificaciones",
        dialogo: `<p>Imagina crear un sistema que:</p><ol><li>Pide las notas de 5 materias (lista + bucle)</li><li>Calcula el promedio (funcion + acumulador)</li><li>Si el promedio >= 70: 'Aprobado' (condicional)</li><li>Si el promedio >= 50: 'Supletorio'</li><li>Sino: 'Reprobado'</li><li>Muestra las materias donde obtuvo menor nota (recorrer lista)</li></ol><p>Este es un ejemplo de como TODOS los conceptos trabajan juntos.</p>`
      },
      {
        title: "Tu Camino como Programador",
        dialogo: `<p>Felicidades! Has completado los fundamentos de logica de programacion. Ahora tienes las bases para aprender CUALQUIER lenguaje:</p><ul><li><strong>Python:</strong> El mas popular para principiantes y ciencia de datos</li><li><strong>JavaScript:</strong> El lenguaje de la web</li><li><strong>Ruby:</strong> Elegante y productivo</li><li><strong>SQL:</strong> Para bases de datos</li></ul><p>Los conceptos son los mismos, solo cambia la sintaxis. Ya eres un pensador logico!</p>`
      }
    ],
    quiz: [
      { type: "multiple-choice", question: "Cual es el primer paso para resolver un problema?", options: ["Empezar a programar", "Descomponer el problema en pasos pequenos", "Buscar en internet", "Elegir un lenguaje"], answer: "Descomponer el problema en pasos pequenos" },
      { type: "multiple-choice", question: "Para crear un sistema de calificaciones, que conceptos usarias?", options: ["Solo variables", "Variables, listas, condicionales, bucles y funciones", "Solo bucles", "Ninguno de los anteriores"], answer: "Variables, listas, condicionales, bucles y funciones" },
      { type: "multiple-choice", question: "Que cambia entre lenguajes de programacion?", options: ["Los conceptos logicos", "Solo la sintaxis (como se escribe)", "La logica fundamental", "Todo cambia completamente"], answer: "Solo la sintaxis (como se escribe)" }
    ]
  }
];

// ─── Dictionary Data ───
const keywordDocs = {
  "print": { title: "Comando print()", desc: "<p>Es la funcion mas fundamental de Python. Su proposito es mostrar informacion en la terminal.</p><p>Puedes imprimir textos, variables e incluso calculos directamente separados por comas.</p>", example: "print('Hola Academia!')\nprint(5 + 10) # En consola saldra 15\nprint('Total:', 200)", ref: "Nivel 1" },
  "input": { title: "Comando input()", desc: "<p>Detiene el programa y espera que el usuario teclee algo y presione ENTER.</p><p>Cualquier entrada se registra siempre como <strong>Texto</strong>, nunca como numero.</p>", example: "poder = input('Mide tu nivel: ')\n# Si tecleas 9000 sera texto '9000'", ref: "Nivel 1" },
  "if": { title: "Bloque if (Si...)", desc: "<p>El guardia de seguridad. Evalua una condicion: si es verdadera, ejecuta el bloque indentado.</p>", example: "if energia < 20:\n    print('Tu bateria se agota')", ref: "Nivel 3" },
  "elif": { title: "Bloque elif (Sino, si...)", desc: "<p>Un if secundario. Se ejecuta si los anteriores fallaron.</p>", example: "if color == 'Rojo':\n    print('Peligro')\nelif color == 'Amarillo':\n    print('Precaucion')", ref: "Nivel 3" },
  "else": { title: "Bloque else (De lo contrario...)", desc: "<p>El plan de respaldo. Captura todo caso que rebot\u00f3 de los if.</p>", example: "if edad >= 18:\n    print('Acceso Total')\nelse:\n    print('Acceso Denegado')", ref: "Nivel 3" },
  "while": { title: "Estructura while (Mientras...)", desc: "<p>Repite la secuencia mientras la condicion sea verdadera.</p><p>\u00a1Si olvidas cambiar la variable de control, el bucle sera infinito!</p>", example: "ciclos = 3\nwhile ciclos > 0:\n    print('Faltan:', ciclos)\n    ciclos = ciclos - 1", ref: "Nivel 4" },
  "for": { title: "Estructura for (Para cada...)", desc: "<p>El bucle mas controlado. Recorre listas o textos de forma finita.</p>", example: "for persona in ['Steven', 'Kurumi']:\n    print('Te veo, ' + persona)", ref: "Nivel 5" },
  "range": { title: "Generador range()", desc: "<p>Crea una secuencia de numeros. Suele ir dentro de un for.</p>", example: "for numero in range(3):\n    print(numero) # 0, 1, 2", ref: "Nivel 5" },
  "int": { title: "Casting int()", desc: "<p>Convierte a numero entero. Elimina decimales.</p>", example: "base = int('200') # De Texto a Numero\nala = int(10.9) # Termina siendo 10", ref: "Nivel 2" },
  "float": { title: "Casting float()", desc: "<p>Convierte a numero decimal con precisi\u00f3n.</p>", example: "peso = float('68.5') # Texto a Decimal", ref: "Nivel 2" },
  "str": { title: "Casting str()", desc: "<p>Convierte cualquier cosa en texto.</p>", example: "resultado = 500\nprint('Lograste ' + str(resultado))", ref: "Nivel 2" },
  "True": { title: "Booleano True (Verdadero)", desc: "<p>Absoluta verdad en el procesador.</p>", example: "es_mayor = True", ref: "Nivel 3" },
  "False": { title: "Booleano False (Falso)", desc: "<p>Negacion absoluta.</p>", example: "vivo = False", ref: "Nivel 3" }
};

// ─── State ───
let currentLevel = 0;
let currentLessonStep = 0;
let currentQuizQuestion = 0;
let score = 0;
let userProgress = { completedLevels: [], quizScores: {} };
let currentQuizData = null;
let currentQuizType = null;
let userAnswers = {};
let foundErrors = [];
let lessonMainMonacoEditor = null;
let originalLessonHTML = '';
let tourDecorations = null;
let monacoRequireConfigured = false;
const COURSE_ID = 'intro';

// ─── DOM References ───
const views = {};
const els = {};

function cacheDom() {
  views.levelSelection = document.getElementById('view-levels');
  views.lesson = document.getElementById('view-lesson');
  views.quiz = document.getElementById('view-quiz');
  views.results = document.getElementById('view-results');

  els.loadingOverlay = document.getElementById('loading-overlay');
  els.levelGrid = document.getElementById('level-grid');
  els.progressRingFill = document.getElementById('ring-fill');
  els.progressPercent = document.getElementById('ring-percent');
  els.progressCompleted = document.getElementById('progress-completed');
  els.lessonTitle = document.getElementById('lesson-title');
  els.lessonContent = document.getElementById('lesson-content');
  els.lessonCode = document.getElementById('lesson-code');
  els.lessonCodeFilename = document.getElementById('lesson-code-filename');
  els.monacoContainer = document.getElementById('monaco-container');
  els.lessonProgress = document.getElementById('lesson-progress-fill');
  els.lessonStep = document.getElementById('lesson-step');
  els.prevBtn = document.getElementById('prev-btn');
  els.nextBtn = document.getElementById('next-btn');
  els.quizTitle = document.getElementById('quiz-title');
  els.quizBadge = document.getElementById('quiz-badge');
  els.quizTypeBadge = document.getElementById('quiz-type-badge');
  els.quizQuestion = document.getElementById('quiz-question');
  els.quizOptions = document.getElementById('quiz-options');
  els.quizFeedback = document.getElementById('quiz-feedback');
  els.resultsIcon = document.getElementById('results-icon');
  els.resultsTitle = document.getElementById('results-title');
  els.resultsScore = document.getElementById('results-score');
  els.resultsMessage = document.getElementById('results-message');
  els.nextLevelBtn = document.getElementById('next-level-btn');
  els.explainBtn = document.getElementById('explain-btn');
  els.dictContent = document.getElementById('dict-content');
}

// ─── Navigation ───
function showView(name) {
  Object.values(views).forEach(v => { if (v) v.classList.remove('active'); });
  if (views[name]) views[name].classList.add('active');
  window.scrollTo(0, 0);
  lucide.createIcons();
}

// ─── Toast Notifications ───
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '&#10003;', error: '&#10007;', info: '&#9432;' };
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ─── Confetti ───
function spawnConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#7aa2f7', '#bb9af7', '#9ece6a', '#f7768e', '#e0af68', '#73daca'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = (50 + Math.random() * 30) + '%';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (1 + Math.random() * 1.5) + 's';
    p.style.animationDelay = Math.random() * 0.5 + 's';
    p.style.width = (4 + Math.random() * 8) + 'px';
    p.style.height = (4 + Math.random() * 8) + 'px';
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(p);
  }
  setTimeout(() => { container.innerHTML = ''; }, 3000);
}

// ─── Progress Ring ───
function updateProgressRing() {
  const total = courseData.length;
  const completed = userProgress.completedLevels ? userProgress.completedLevels.length : 0;
  const pct = Math.round((completed / total) * 100);
  const circumference = 283;
  const offset = circumference - (pct / 100) * circumference;

  if (els.progressRingFill) els.progressRingFill.style.strokeDashoffset = offset;
  if (els.progressPercent) els.progressPercent.textContent = pct + '%';
  if (els.progressCompleted) els.progressCompleted.textContent = `${completed}/${total}`;
}

// ─── Level Selection ───
function renderLevelSelection() {
  if (!els.levelGrid) return;
  els.levelGrid.innerHTML = '';

  if (!userProgress.completedLevels) userProgress.completedLevels = [];

  courseData.forEach((level, index) => {
    const isUnlocked = index === 0 || userProgress.completedLevels.includes(index - 1);
    const isCompleted = userProgress.completedLevels.includes(index);

    const card = document.createElement('div');
    card.className = `level-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''}`;
    card.style.animationDelay = (index * 0.08) + 's';

    const iconName = isCompleted ? 'check-circle' : isUnlocked ? 'play-circle' : 'lock';

    card.innerHTML = `
      <div class="level-icon"><i data-lucide="${iconName}"></i></div>
      <div class="level-info">
        <span class="level-number">Nivel ${index + 1}</span>
        <div class="level-title">${level.title}</div>
      </div>
      ${isCompleted ? '<span class="level-badge">HECHO</span>' : ''}
    `;

    if (isUnlocked) {
      card.addEventListener('click', () => startLevel(index));
    }

    els.levelGrid.appendChild(card);
  });

  updateProgressRing();
  lucide.createIcons();
}

// ─── Start Level ───
function startLevel(levelIndex) {
  currentLevel = levelIndex;
  currentLessonStep = 0;
  showView('lesson');
  setTimeout(() => renderLesson(), 50);
}

// ─── Render Lesson ───
function renderLesson() {
  if (lessonMainMonacoEditor) {
    lessonMainMonacoEditor.dispose();
    lessonMainMonacoEditor = null;
  }

  const levelData = courseData[currentLevel];
  const stepData = levelData.lesson[currentLessonStep];

  els.lessonTitle.textContent = `Nivel ${currentLevel + 1}: ${stepData.title || 'Leccion'}`;
  els.lessonContent.innerHTML = stepData.dialogo;

  if (stepData.codigo) {
    els.lessonCode.classList.remove('hidden');
    els.lessonCodeFilename.textContent = stepData.filename || 'ejemplo.py';

    if (els.explainBtn) {
      if (stepData.tourSteps && stepData.tourSteps.length > 0) {
        els.explainBtn.classList.add('visible');
        els.explainBtn.onclick = () => startLessonTour(stepData.tourSteps);
      } else {
        els.explainBtn.classList.remove('visible');
        els.explainBtn.onclick = null;
      }
    }

    setTimeout(() => {
      if (els.monacoContainer) {
        ensureMonacoLoaded(() => {
          lessonMainMonacoEditor = monaco.editor.create(els.monacoContainer, {
            value: stepData.codigo.trim(),
            language: 'python',
            theme: 'vs-dark',
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
            scrollBeyondLastLine: false,
            padding: { top: 16 },
            automaticLayout: true
          });

          lessonMainMonacoEditor.onMouseDown(function(e) {
            if (e.target.type === monaco.editor.MouseTargetType.CONTENT_TEXT) {
              var word = lessonMainMonacoEditor.getModel().getWordAtPosition(e.target.position);
              if (word) showKeywordTooltip(word.word, e.target.position.lineNumber);
            }
          });
        });
      }
    }, 100);
  } else {
    els.lessonCode.classList.add('hidden');
  }

  const progress = ((currentLessonStep + 1) / levelData.lesson.length) * 100;
  els.lessonProgress.style.width = progress + '%';
  els.lessonStep.textContent = `${currentLessonStep + 1} / ${levelData.lesson.length}`;
  els.prevBtn.disabled = currentLessonStep === 0;

  if (currentLessonStep === levelData.lesson.length - 1) {
    els.nextBtn.innerHTML = 'Iniciar Quiz <i data-lucide="zap"></i>';
  } else {
    els.nextBtn.innerHTML = 'Siguiente <i data-lucide="arrow-right"></i>';
  }

  lucide.createIcons();
}

// ─── Monaco Loader ───
function ensureMonacoLoaded(callback) {
  if (window.monaco) return callback();
  if (!monacoRequireConfigured) {
    require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.33.0/min/vs' } });
    monacoRequireConfigured = true;
  }
  require(['vs/editor/editor.main'], function() {
    window.monaco = monaco;
    callback();
  });
}

// ─── Dictionary Tooltip ───
function showKeywordTooltip(word, posLine) {
  const doc = keywordDocs[word];
  if (!doc) return;

  if (originalLessonHTML === '') {
    originalLessonHTML = els.lessonContent.innerHTML;
  }

  if (lessonMainMonacoEditor && posLine) {
    const decorations = [{
      range: new monaco.Range(posLine, 1, posLine, 1),
      options: { isWholeLine: true, className: 'lineHighlight' }
    }];
    if (!tourDecorations) tourDecorations = lessonMainMonacoEditor.createDecorationsCollection();
    tourDecorations.set(decorations);
    lessonMainMonacoEditor.revealLineInCenter(posLine);
  }

  els.lessonContent.style.opacity = '0';
  setTimeout(() => {
    els.lessonContent.innerHTML = `
      <div class="dict-panel">
        <button class="dict-back" onclick="restoreLessonContent()">
          <i data-lucide="arrow-left"></i> Regresar a la Leccion
        </button>
        <div class="dict-card">
          <div class="dict-word">${word}</div>
          <div class="dict-tag">Definicion</div>
          <div class="dict-desc">${doc.desc}</div>
          <div class="dict-example">
            <div class="dict-example-label">Ejemplo Practico</div>
            <pre><code>${doc.example}</code></pre>
          </div>
          <div class="dict-ref">
            <i data-lucide="map-pin" class="ref-icon"></i>
            Visto en ${doc.ref}
          </div>
        </div>
      </div>
    `;
    els.lessonContent.style.opacity = '1';
    lucide.createIcons();
  }, 200);
}

function restoreLessonContent() {
  if (originalLessonHTML !== '') {
    els.lessonContent.style.opacity = '0';
    setTimeout(() => {
      els.lessonContent.innerHTML = originalLessonHTML;
      els.lessonContent.style.opacity = '1';
      originalLessonHTML = '';
      if (tourDecorations) tourDecorations.clear();
    }, 200);
  }
}

// ─── Code Explanation Tour ───
function startLessonTour(tourSteps) {
  if (!tourSteps || tourSteps.length === 0) return;

  if (originalLessonHTML === '') {
    originalLessonHTML = els.lessonContent.innerHTML;
  }

  let currentStep = 0;

  function renderTourStep(index) {
    if (index >= tourSteps.length) { restoreLessonContent(); return; }

    const step = tourSteps[index];

    if (lessonMainMonacoEditor && step.line) {
      const decorations = [{
        range: new monaco.Range(step.line, 1, step.line, 1),
        options: { isWholeLine: true, className: 'lineHighlight' }
      }];
      if (!tourDecorations) tourDecorations = lessonMainMonacoEditor.createDecorationsCollection();
      tourDecorations.set(decorations);
      lessonMainMonacoEditor.revealLineInCenter(step.line);
    }

    const btnText = index === tourSteps.length - 1 ? 'Completar' : 'Siguiente Linea';
    const iconName = index === tourSteps.length - 1 ? 'check-circle' : 'arrow-down-circle';

    els.lessonContent.style.opacity = '0';
    setTimeout(() => {
      els.lessonContent.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">
          <button class="btn-secondary" onclick="restoreLessonContent()" style="font-size:0.85rem;">
            <i data-lucide="arrow-left"></i> Volver
          </button>
          <span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted);">Paso ${index+1} de ${tourSteps.length}</span>
        </div>
        <div style="padding:1.5rem;border-radius:14px;border:1px solid rgba(122,162,247,0.2);background:rgba(0,0,0,0.2);box-shadow:0 8px 32px rgba(0,0,0,0.2);">
          <h3 style="font-size:1.15rem;font-weight:700;color:var(--text-primary);margin-bottom:0.75rem;">${step.title || 'Linea ' + step.line}</h3>
          <div style="color:var(--text-secondary);line-height:1.7;margin-bottom:1.25rem;">${step.text}</div>
          <div style="text-align:right;">
            <button class="btn-primary" id="tour-next-btn" style="font-size:0.85rem;">${btnText} <i data-lucide="${iconName}"></i></button>
          </div>
        </div>
        <p style="text-align:center;font-size:0.8rem;color:var(--text-muted);margin-top:1rem;">Haz clic en palabras clave azules en el codigo para ver el diccionario</p>
      `;
      els.lessonContent.style.opacity = '1';
      lucide.createIcons();

      document.getElementById('tour-next-btn').addEventListener('click', () => renderTourStep(index + 1));
    }, 150);
  }

  renderTourStep(0);
}

// ─── Quiz ───
function startQuiz() {
  currentQuizQuestion = 0;
  score = 0;
  renderQuizQuestion();
  showView('quiz');
}

function renderQuizQuestion() {
  const levelData = courseData[currentLevel];
  const questionData = levelData.quiz[currentQuizQuestion];
  currentQuizData = questionData;
  currentQuizType = questionData.type;

  els.quizTitle.textContent = `Quiz - Nivel ${currentLevel + 1}`;
  els.quizBadge.textContent = `${currentQuizQuestion + 1}/${levelData.quiz.length}`;
  els.quizQuestion.textContent = questionData.question;
  els.quizTypeBadge.textContent = 'Seleccion multiple';
  els.quizTypeBadge.style.display = 'inline-block';

  renderMultipleChoice();
}

function renderMultipleChoice() {
  els.quizOptions.innerHTML = '';
  const letters = ['a', 'b', 'c', 'd'];
  const shuffled = [...currentQuizData.options].sort(() => Math.random() - 0.5);

  shuffled.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.dataset.answer = opt;
    btn.dataset.isCorrect = opt === currentQuizData.answer ? 'true' : 'false';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => handleQuizAnswer(btn));
    els.quizOptions.appendChild(btn);
  });

  els.quizFeedback.classList.add('hidden');
}

function handleQuizAnswer(btn) {
  const isCorrect = btn.dataset.isCorrect === 'true';
  const allBtns = els.quizOptions.querySelectorAll('.quiz-option');

  allBtns.forEach(b => {
    b.classList.add('disabled');
    if (b.dataset.isCorrect === 'true') b.classList.add('correct');
  });

  if (isCorrect) {
    btn.classList.add('correct');
    score++;
    els.quizFeedback.className = 'quiz-feedback correct';
    els.quizFeedback.textContent = '\u00a1Correcto! ' + (currentQuizData.explanation || 'Buen trabajo.');
  } else {
    btn.classList.add('incorrect');
    els.quizFeedback.className = 'quiz-feedback incorrect';
    els.quizFeedback.textContent = 'Incorrecto. ' + (currentQuizData.explanation || 'La respuesta correcta estaba resaltada.');
  }
  els.quizFeedback.classList.remove('hidden');

  setTimeout(() => {
    currentQuizQuestion++;
    if (currentQuizQuestion < courseData[currentLevel].quiz.length) {
      renderQuizQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

// ─── Results ───
function showResults() {
  const totalQuestions = courseData[currentLevel].quiz.length;
  const passed = score >= Math.ceil(totalQuestions * 0.7);
  const pct = Math.round((score / totalQuestions) * 100);

  if (!userProgress.quizScores) userProgress.quizScores = {};
  if (userProgress.quizScores[currentLevel] === undefined || score > userProgress.quizScores[currentLevel]) {
    userProgress.quizScores[currentLevel] = score;
    saveProgress();
  }

  if (passed) {
    els.resultsIcon.setAttribute('data-lucide', 'award');
    els.resultsIcon.style.color = 'var(--accent-green)';
    els.resultsTitle.textContent = '\u00a1Felicidades!';
    els.resultsTitle.style.color = 'var(--accent-green)';
    els.resultsMessage.textContent = 'Has aprobado el cuestionario.';
    els.nextLevelBtn.classList.remove('hidden');
    markLevelCompleted(currentLevel);
    spawnConfetti();
  } else {
    els.resultsIcon.setAttribute('data-lucide', 'refresh-cw');
    els.resultsIcon.style.color = 'var(--accent-red)';
    els.resultsTitle.textContent = '\u00a1Intentalo de nuevo!';
    els.resultsTitle.style.color = 'var(--accent-red)';
    els.resultsMessage.textContent = 'Necesitas al menos 70% para aprobar.';
    els.nextLevelBtn.classList.add('hidden');
  }

  els.resultsScore.textContent = `Puntuacion: ${score}/${totalQuestions} (${pct}%)`;
  lucide.createIcons();
  showView('results');
}

// ─── Firebase / LocalStorage Sync ───
function markLevelCompleted(levelIndex) {
  if (!userProgress.completedLevels.includes(levelIndex)) {
    userProgress.completedLevels.push(levelIndex);
    saveProgress();
  }
}

async function saveProgress() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  if (currentUser.id && window.updateCourseProgress) {
    const progressPayload = { ...userProgress, lastUpdated: new Date().toISOString() };
    currentUser.introProgress = progressPayload;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    try {
      await window.updateCourseProgress(currentUser.id, 'introProgress', progressPayload);
      showToast('Progreso guardado', 'success');
    } catch (e) {
      console.error('Error saving progress:', e);
      showToast('Error al guardar', 'error');
    }
  }
}

// ─── Hide Loading Overlay ───
function hideLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) overlay.classList.add('hidden');
}

// ─── Init ───
document.addEventListener('DOMContentLoaded', async () => {
  cacheDom();

  // Try loading Firebase
  let firebaseTools;
  try {
    firebaseTools = await import('../assets/js/firebase-config.js');
  } catch (e) {
    console.warn('Firebase not available, running offline');
    loadLocalProgress();
    renderLevelSelection();
    showView('levelSelection');
    hideLoadingOverlay();
    return;
  }

  const { showLoading, hideLoading: fbHideLoading, checkConnection, getUserFromFirestore } = firebaseTools;

  const localSession = JSON.parse(localStorage.getItem('currentUser'));
  if (!localSession || !localSession.id) {
    window.location.href = '../index.html';
    return;
  }

  if (showLoading) showLoading('Sincronizando curso...');

  try {
    if (getUserFromFirestore) {
      const firestoreUser = await getUserFromFirestore(localSession.id);
      if (!firestoreUser) throw new Error('Usuario no encontrado');

      let applyAdminPrivileges;
      try {
        const mod = await import('../assets/js/predefined-profiles.js');
        applyAdminPrivileges = mod.applyAdminPrivileges;
      } catch (e) { /* ignore */ }

      const user = applyAdminPrivileges ? applyAdminPrivileges(firestoreUser, localSession.id) : firestoreUser;

      if (user.introProgress) {
        userProgress = user.introProgress;
        if (!userProgress.completedLevels) userProgress.completedLevels = [];
        if (!userProgress.quizScores) userProgress.quizScores = {};
      } else {
        userProgress = { completedLevels: [], quizScores: {} };
      }

      localStorage.setItem('currentUser', JSON.stringify(firestoreUser));
    }

    renderLevelSelection();
    showView('levelSelection');
    if (fbHideLoading) fbHideLoading();
    hideLoadingOverlay();

    try {
      const ach = await import('../assets/js/achievements.js');
      setTimeout(() => ach.auditUserAchievements && ach.auditUserAchievements(), 1000);
    } catch (e) { /* ignore */ }

  } catch (e) {
    console.error('Init error:', e);
    loadLocalProgress();
    renderLevelSelection();
    showView('levelSelection');
    if (fbHideLoading) fbHideLoading();
    hideLoadingOverlay();
  }
});

function loadLocalProgress() {
  const saved = localStorage.getItem('introCourseProgress');
  if (saved) {
    try { userProgress = JSON.parse(saved); } catch (e) {
      userProgress = { completedLevels: [], quizScores: {} };
    }
  }
}

// ─── Event Listeners ───
document.addEventListener('click', (e) => {
  if (e.target.closest('#prev-btn')) {
    if (currentLessonStep > 0) { currentLessonStep--; renderLesson(); }
  }
  if (e.target.closest('#next-btn')) {
    if (currentLessonStep < courseData[currentLevel].lesson.length - 1) {
      currentLessonStep++;
      renderLesson();
    } else {
      startQuiz();
    }
  }
  if (e.target.closest('#close-lesson-btn')) {
    renderLevelSelection();
    showView('levelSelection');
  }
  if (e.target.closest('#retry-btn')) {
    startLevel(currentLevel);
  }
  if (e.target.closest('#next-level-btn')) {
    if (currentLevel + 1 < courseData.length) {
      startLevel(currentLevel + 1);
    } else {
      renderLevelSelection();
      showView('levelSelection');
    }
  }
});
