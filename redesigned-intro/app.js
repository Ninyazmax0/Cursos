/* ═══════════════════════════════════════════════════════════
   ACADEMY QUEST MAP — Coddy.tech 3-Layer SVG Hexagon System
   Complete game logic: 9 levels, quiz, XP, Firebase, Monaco
   ═══════════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════
// COURSE DATA — All 9 Levels
// ═══════════════════════════════════════════
const courseData = [
  {
    title: "Logica de Programacion: El Inicio",
    lesson: [
      { title: "Que es un Algoritmo?", dialogo: `<p>Un <strong>algoritmo</strong> es simplemente una serie de pasos logicos y precisos para resolver un problema. Piensa en una receta de cocina: lleva instrucciones exactas. Si alteras el orden y cocinas el huevo antes de romperlo... Desastre!</p>` },
      { title: "Pseudocodigo y Lenguajes", dialogo: `<p>El <strong>pseudocodigo</strong> es como estructuramos en lenguaje humano nuestras ideas antes de programar en un lenguaje formal (como Python, JavaScript o Ruby).</p><p>A lo largo de este curso de induccion, usaremos una sintaxis amigable para que te acostumbres al flujo y control de la informacion.</p>` },
      { title: "Pensamiento Logico Computacional", dialogo: `<p>A las computadoras no se les asume nada. Si les dices 'camina 5 pasos', no saben si detenerse en una pared a menos que se los detalles con anticipacion. Ese nivel de atencion al detalle es la Logica Computacional.</p>` }
    ],
    quiz: [
      { question: "Que es un algoritmo?", options: ["Un tipo de computadora", "Una serie de pasos logicos para resolver algo", "Un error del sistema", "Un lenguaje antiguo"], answer: "Una serie de pasos logicos para resolver algo" },
      { question: "Que es el pseudocodigo?", options: ["Un codigo malicioso", "Un lenguaje de maquina solo de 0s y 1s", "Nuestra manera humana de estructurar pasos logicos antes de programar", "Un error"], answer: "Nuestra manera humana de estructurar pasos logicos antes de programar" },
      { question: "Las computadoras tienen sentido comun?", options: ["Si, son muy inteligentes", "No, hacen exactamente y literalmente lo que les programas", "A veces, si tienen IA", "Si, pero se equivocan a menudo"], answer: "No, hacen exactamente y literalmente lo que les programas" }
    ]
  },
  {
    title: "Flujo y Toma de Decisiones",
    lesson: [
      { title: "El Concepto del Condicional (Si / Entonces)", dialogo: `<p>La magia de todo software esta estructurada en decisiones logicas, conocidas como <strong>if / else</strong>. Todo es 'SI pasa esto, HAZ esto. SINO, HAZ lo otro'. Es la bifurcacion de realidades en nuestras recetas algoritmicas.</p>` },
      { title: "El Concepto de Repeticion (Bucles)", dialogo: `<p>Otra gran ventaja de la logica robotica es automatizar lo tedioso. Con los <strong>Bucles (Loops)</strong>, instruimos al algoritmo a repetir la misma accion o decision miles de veces de forma constante hasta que se cumpla algun freno logico.</p>` }
    ],
    quiz: [
      { question: "Para que sirve un Condicional en Logica?", options: ["Para repetir codigo", "Para tomar decisiones bifurcando caminos (Si/Sino)", "Para guardar informacion", "Para borrar archivos"], answer: "Para tomar decisiones bifurcando caminos (Si/Sino)" },
      { question: "Que estructura usamos para repetir algo tedioso?", options: ["Un bucle (Loop)", "Una variable", "Un if", "Un texto"], answer: "Un bucle (Loop)" },
      { question: "Que elemento es fundamental evitar en un bucle logico?", options: ["Usar variables", "Saltarse turnos", "Crear ciclos infinitos sin condicion de salida", "Imprimir resultados cortos"], answer: "Crear ciclos infinitos sin condicion de salida" }
    ]
  },
  {
    title: "Variables y Datos",
    lesson: [
      { title: "Que es una Variable?", dialogo: `<p>Una <strong>variable</strong> es un espacio en memoria donde almacenamos informacion. Piensa en ella como una caja con una etiqueta: la etiqueta es el nombre de la variable, y lo que esta dentro es su valor.</p><p>Por ejemplo: si guardamos <strong>nombre = 'Ana'</strong>, la caja se llama 'nombre' y contiene el texto 'Ana'.</p>` },
      { title: "Tipos de Datos", dialogo: `<p>Los datos pueden ser de diferentes tipos:</p><ul><li><strong>Texto (String):</strong> 'Hola mundo', 'Ana', '123 Main St'</li><li><strong>Numero entero (Integer):</strong> 5, 100, -7</li><li><strong>Numero decimal (Float):</strong> 3.14, 0.5, -2.7</li><li><strong>Booleano:</strong> True o False (Verdadero o Falso)</li></ul><p>Es crucial conocer el tipo de dato porque no puedes sumar texto con numeros, por ejemplo.</p>` },
      { title: "Asignacion y Cambio de Valores", dialogo: `<p>Cuando creamos una variable, le <strong>asignamos</strong> un valor. Pero las variables pueden cambiar: si teniamos <strong>edad = 15</strong> y luego hacemos <strong>edad = 16</strong>, el valor anterior se pierde y se reemplaza por el nuevo.</p><p>Esto es fundamental para que los programas puedan 'recordar' y 'actualizar' informacion mientras se ejecutan.</p>` }
    ],
    quiz: [
      { question: "Que es una variable?", options: ["Un error en el codigo", "Un espacio en memoria con un nombre para guardar datos", "Un tipo de computadora", "Un lenguaje de programacion"], answer: "Un espacio en memoria con un nombre para guardar datos" },
      { question: "Cual de estos es un tipo de dato entero?", options: ["'Hola'", "3.14", "True", "42"], answer: "42" },
      { question: "Que pasa cuando reasignas una variable?", options: ["Se crea una segunda variable", "El valor anterior se reemplaza por el nuevo", "El programa se detiene", "Nada, las variables no cambian"], answer: "El valor anterior se reemplaza por el nuevo" }
    ]
  },
  {
    title: "Operadores y Expresiones",
    lesson: [
      { title: "Operadores Aritmeticos", dialogo: `<p>Los <strong>operadores aritmeticos</strong> nos permiten hacer calculos:</p><ul><li><strong>+</strong> Suma: 5 + 3 = 8</li><li><strong>-</strong> Resta: 10 - 4 = 6</li><li><strong>*</strong> Multiplicacion: 3 * 7 = 21</li><li><strong>/</strong> Division: 15 / 3 = 5</li></ul><p>Estos operadores trabajan con numeros y siguen las reglas matematicas de precedencia (multiplicacion antes que suma).</p>` },
      { title: "Operadores de Comparacion", dialogo: `<p>Para tomar decisiones, necesitamos comparar valores:</p><ul><li><strong>==</strong> Igual a: 5 == 5 es True</li><li><strong>!=</strong> Distinto de: 5 != 3 es True</li><li><strong>&gt;</strong> Mayor que: 10 &gt; 7 es True</li><li><strong>&lt;</strong> Menor que: 3 &lt; 8 es True</li><li><strong>&gt;=</strong> Mayor o igual que</li><li><strong>&lt;=</strong> Menor o igual que</li></ul><p>El resultado de una comparacion siempre es un booleano: True o False.</p>` },
      { title: "Operadores Logicos (AND, OR, NOT)", dialogo: `<p>Cuando necesitamos combinar multiples condiciones, usamos operadores logicos:</p><ul><li><strong>AND:</strong> Ambas condiciones deben ser verdaderas. 'Tengo llave Y la puerta esta cerrada' = puedo abrir.</li><li><strong>OR:</strong> Al menos una condicion debe ser verdadera. 'Tengo tarjeta O tengo efectivo' = puedo pagar.</li><li><strong>NOT:</strong> Invierte el valor. 'NO esta lloviendo' = puedo salir.</li></ul>` }
    ],
    quiz: [
      { question: "Cuanto es 5 + 3 * 2?", options: ["16", "11", "13", "10"], answer: "11" },
      { question: "Que resultado da: 10 != 10?", options: ["True", "False", "Error", "10"], answer: "False" },
      { question: "Si A=True y B=False, que da A AND B?", options: ["True", "False", "Error", "Depende"], answer: "False" }
    ]
  },
  {
    title: "Condicionales en Profundidad",
    lesson: [
      { title: "La Estructura IF", dialogo: `<p>El <strong>IF</strong> (SI) es la base de toda decision en un programa. Su logica es: 'SI esta condicion es verdadera, EJECUTA este bloque de instrucciones'.</p><p>Sin IF, los programas serian lineales: harian siempre lo mismo sin importar las circunstancias. Con IF, pueden adaptarse a diferentes situaciones.</p>` },
      { title: "ELSE y ELIF (Sino y Sino Si)", dialogo: `<p>Cuando la condicion del IF no se cumple, podemos usar:</p><ul><li><strong>ELSE:</strong> 'Si no se cumplio lo anterior, haz esto otro' (es el plan B por defecto)</li><li><strong>ELIF:</strong> 'Si no se cumplio lo anterior, PERO se cumple esta otra condicion, haz esto'</li></ul><p>Puedes tener multiples ELIF pero solo un ELSE al final de cada estructura.</p>` },
      { title: "Anidar Condiciones", dialogo: `<p>A veces necesitamos tomar decisiones DENTRO de otras decisiones. Esto se llama <strong>anidar condicionales</strong>:</p><p>SI tengo dinero > 100, ENTONCES SI quiero pizza, comprar pizza. SINO, comprar hamburguesa. SINO, comer en casa.</p><p>Cuidado con anidar demasiado: mas de 3 niveles de anidacion hace el codigo dificil de leer.</p>` }
    ],
    quiz: [
      { question: "Que pasa si la condicion del IF es falsa y no hay ELSE?", options: ["El programa se detiene", "Se ejecuta el siguiente codigo despues del IF", "Da error", "Se repite el IF"], answer: "Se ejecuta el siguiente codigo despues del IF" },
      { question: "Cuantos ELSE puede tener una estructura IF?", options: ["Ninguno", "Uno solo", "Ilimitados", "Dos"], answer: "Uno solo" },
      { question: "Que es anidar condicionales?", options: ["Usar muchos operadores", "Poner un IF dentro de otro IF", "Eliminar condicionales", "Un error de logica"], answer: "Poner un IF dentro de otro IF" }
    ]
  },
  {
    title: "Bucles y Repeticion",
    lesson: [
      { title: "El Bucle WHILE (Mientras)", dialogo: `<p>El <strong>WHILE</strong> (MIENTRAS) repite un bloque de instrucciones MIENTRAS su condicion sea verdadera.</p><p>Ejemplo: MIENTRAS haya cafe en la taza, sigue tomando. Cuando la taza este vacia (condicion falsa), para.</p><p>Peligro: Si la condicion nunca se vuelve falsa, tendras un <strong>bucle infinito</strong> que colgara tu programa.</p>` },
      { title: "El Bucle FOR (Para cada)", dialogo: `<p>El <strong>FOR</strong> (PARA CADA) repite un bloque de instrucciones un numero determinado de veces o para cada elemento en una coleccion.</p><p>Ejemplo: PARA CADA estudiante en el salon, imprime su nombre. Si hay 30 estudiantes, se repite 30 veces automaticamente.</p>` },
      { title: "Control de Bucles: Break y Continue", dialogo: `<p>A veces necesitamos controlar un bucle desde adentro:</p><ul><li><strong>Break (Romper):</strong> Detiene el bucle inmediatamente. Como un freno de emergencia.</li><li><strong>Continue (Continuar):</strong> Salta la iteracion actual y pasa a la siguiente. Como brincarte un escalon.</li></ul><p>Son herramientas poderosas pero deben usarse con cuidado para no hacer el codigo confuso.</p>` }
    ],
    quiz: [
      { question: "Que es un bucle infinito?", options: ["Un bucle que se repite para siempre", "Un bucle muy rapido", "Un bucle que nunca empieza", "Un tipo de variable"], answer: "Un bucle que se repite para siempre" },
      { question: "Que hace break dentro de un bucle?", options: ["Empieza el bucle de nuevo", "Salta una iteracion", "Detiene el bucle inmediatamente", "Nada"], answer: "Detiene el bucle inmediatamente" },
      { question: "Cual es la diferencia entre WHILE y FOR?", options: ["No hay diferencia", "WHILE repite mientras sea verdad, FOR repite N veces o por cada elemento", "FOR es mas rapido", "WHILE es para numeros"], answer: "WHILE repite mientras sea verdad, FOR repite N veces o por cada elemento" }
    ]
  },
  {
    title: "Funciones y Modularidad",
    lesson: [
      { title: "Que es una Funcion?", dialogo: `<p>Una <strong>funcion</strong> es un bloque de codigo reutilizable que hace una tarea especifica. Es como crear tu propio comando.</p><p>Ejemplo: En vez de escribir 10 lineas de codigo para calcular promedio cada vez que lo necesitas, creas una funcion 'calcular_promedio' y la usas donde quieras con una sola linea.</p>` },
      { title: "Parametros y Argumentos", dialogo: `<p>Las funciones pueden recibir datos de entrada llamados <strong>parametros</strong>:</p><ul><li><strong>Parametro:</strong> El nombre del dato que la funcion espera (ej: 'nombre', 'edad')</li><li><strong>Argumento:</strong> El valor real que le pasas cuando la llamas (ej: 'Ana', 25)</li></ul><p>Puedes tener funciones con 0, 1, 2 o mas parametros. Sin parametros, la funcion siempre hara lo mismo. Con parametros, se adapta a los datos que recibe.</p>` },
      { title: "Valor de Retorno", dialogo: `<p>Las funciones no solo ejecutan codigo, sino que pueden <strong>devolver un resultado</strong>:</p><p>La funcion 'calcular_promedio' recibe una lista de notas y DEVUELVE el promedio. Ese resultado se puede guardar en una variable o usar directamente.</p><p>Sin valor de retorno, la funcion ejecuta su codigo pero no da nada de vuelta (como un comando que solo imprime).</p>` }
    ],
    quiz: [
      { question: "Para que sirve una funcion?", options: ["Para guardar datos", "Para crear bloques de codigo reutilizables", "Para borrar archivos", "Para mostrar colores"], answer: "Para crear bloques de codigo reutilizables" },
      { question: "Que es un parametro?", options: ["El resultado de una funcion", "Un dato de entrada que recibe la funcion", "Un error en el codigo", "Un tipo de bucle"], answer: "Un dato de entrada que recibe la funcion" },
      { question: "Que es un valor de retorno?", options: ["Lo que la funcion DEVUELVE despues de ejecutarse", "El nombre de la funcion", "Un parametro extra", "Un error"], answer: "Lo que la funcion DEVUELVE despues de ejecutarse" }
    ]
  },
  {
    title: "Listas y Colecciones",
    lesson: [
      { title: "Que es una Lista?", dialogo: `<p>Una <strong>lista</strong> es una coleccion ordenada de elementos. Piensa en ella como una fila de cajas numeradas empezando desde 0.</p><p>Ejemplo: lista de compras [leche, pan, huevos]. El primer elemento (indice 0) es 'leche', el segundo (indice 1) es 'pan', y asi sucesivamente.</p>` },
      { title: "Operaciones con Listas", dialogo: `<p>Con las listas puedes hacer muchas operaciones:</p><ul><li><strong>Agregar:</strong> Anadir un elemento al final de la lista</li><li><strong>Eliminar:</strong> Quitar un elemento por su posicion o valor</li><li><strong>Acceder:</strong> Obtener un elemento por su indice</li><li><strong>Modificar:</strong> Cambiar el valor de un elemento en una posicion</li><li><strong>Buscar:</strong> Verificar si un elemento existe en la lista</li></ul>` },
      { title: "Recorrer una Lista", dialogo: `<p>Para procesar todos los elementos de una lista, la <strong>recorremos</strong> con un bucle FOR:</p><p>PARA CADA elemento en la lista, haz algo con ese elemento. Esto nos permite procesar 10, 100 o 10000 elementos con el mismo codigo.</p><p>Patron comun: el <strong>acumulador</strong> - recorrer una lista sumando o contando elementos para obtener un total.</p>` }
    ],
    quiz: [
      { question: "En una lista [A, B, C], cual es el indice de B?", options: ["0", "1", "2", "3"], answer: "1" },
      { question: "Que significa recorrer una lista?", options: ["Borrarla", "Procesar cada elemento uno por uno", "Ordenarla alfabeticamente", "Copiarla"], answer: "Procesar cada elemento uno por uno" },
      { question: "Que es un patron acumulador?", options: ["Un tipo de variable", "Recorrer una lista sumando o contando elementos", "Un error comun", "Un bucle infinito"], answer: "Recorrer una lista sumando o contando elementos" }
    ]
  },
  {
    title: "Proyecto Final: Logica Aplicada",
    lesson: [
      { title: "Resolviendo Problemas Reales", dialogo: `<p>Todo lo que has aprendido se combina para resolver problemas del mundo real:</p><ol><li>Descomponer el problema en pasos pequenos (algoritmo)</li><li>Identificar que datos necesitamos (variables)</li><li>Tomar decisiones segun los datos (condicionales)</li><li>Repetir acciones cuando sea necesario (bucles)</li><li>Organizar codigo en bloques reutilizables (funciones)</li><li>Almacenar coleciones de datos (listas)</li></ol>` },
      { title: "Ejemplo: Sistema de Calificaciones", dialogo: `<p>Imagina crear un sistema que:</p><ol><li>Pide las notas de 5 materias (lista + bucle)</li><li>Calcula el promedio (funcion + acumulador)</li><li>Si el promedio >= 70: 'Aprobado' (condicional)</li><li>Si el promedio >= 50: 'Supletorio'</li><li>Sino: 'Reprobado'</li><li>Muestra las materias donde obtuvo menor nota (recorrer lista)</li></ol><p>Este es un ejemplo de como TODOS los conceptos trabajan juntos.</p>` },
      { title: "Tu Camino como Programador", dialogo: `<p>Felicidades! Has completado los fundamentos de logica de programacion. Ahora tienes las bases para aprender CUALQUIER lenguaje:</p><ul><li><strong>Python:</strong> El mas popular para principiantes y ciencia de datos</li><li><strong>JavaScript:</strong> El lenguaje de la web</li><li><strong>Ruby:</strong> Elegante y productivo</li><li><strong>SQL:</strong> Para bases de datos</li></ul><p>Los conceptos son los mismos, solo cambia la sintaxis. Ya eres un pensador logico!</p>` }
    ],
    quiz: [
      { question: "Cual es el primer paso para resolver un problema?", options: ["Empezar a programar", "Descomponer el problema en pasos pequenos", "Buscar en internet", "Elegir un lenguaje"], answer: "Descomponer el problema en pasos pequenos" },
      { question: "Para crear un sistema de calificaciones, que conceptos usarias?", options: ["Solo variables", "Variables, listas, condicionales, bucles y funciones", "Solo bucles", "Ninguno de los anteriores"], answer: "Variables, listas, condicionales, bucles y funciones" },
      { question: "Que cambia entre lenguajes de programacion?", options: ["Los conceptos logicos", "Solo la sintaxis (como se escribe)", "La logica fundamental", "Todo cambia completamente"], answer: "Solo la sintaxis (como se escribe)" }
    ]
  }
];

// ═══════════════════════════════════════════
// KEYWORD DICTIONARY
// ═══════════════════════════════════════════
const keywordDocs = {
  "print": { title: "Comando print()", desc: "<p>Es la funcion mas fundamental de Python. Su proposito es mostrar informacion en la terminal.</p>", example: "print('Hola Academia!')\nprint(5 + 10) # En consola saldra 15", ref: "Nivel 1" },
  "input": { title: "Comando input()", desc: "<p>Detiene el programa y espera que el usuario teclee algo y presione ENTER.</p><p>Cualquier entrada se registra siempre como <strong>Texto</strong>, nunca como numero.</p>", example: "poder = input('Mide tu nivel: ')\n# Si tecleas 9000 sera texto '9000'", ref: "Nivel 1" },
  "if": { title: "Bloque if (Si...)", desc: "<p>El guardia de seguridad. Evalua una condicion: si es verdadera, ejecuta el bloque indentado.</p>", example: "if energia < 20:\n    print('Tu bateria se agota')", ref: "Nivel 3" },
  "elif": { title: "Bloque elif (Sino, si...)", desc: "<p>Un if secundario. Se ejecuta si los anteriores fallaron.</p>", example: "if color == 'Rojo':\n    print('Peligro')\nelif color == 'Amarillo':\n    print('Precaucion')", ref: "Nivel 3" },
  "else": { title: "Bloque else (De lo contrario...)", desc: "<p>El plan de respaldo. Captura todo caso que rebotó de los if.</p>", example: "if edad >= 18:\n    print('Acceso Total')\nelse:\n    print('Acceso Denegado')", ref: "Nivel 3" },
  "while": { title: "Estructura while (Mientras...)", desc: "<p>Repite la secuencia mientras la condicion sea verdadera.</p>", example: "ciclos = 3\nwhile ciclos > 0:\n    print('Faltan:', ciclos)\n    ciclos = ciclos - 1", ref: "Nivel 4" },
  "for": { title: "Estructura for (Para cada...)", desc: "<p>El bucle mas controlado. Recorre listas o textos de forma finita.</p>", example: "for persona in ['Steven', 'Kurumi']:\n    print('Te veo, ' + persona)", ref: "Nivel 5" },
  "range": { title: "Generador range()", desc: "<p>Crea una secuencia de numeros. Suele ir dentro de un for.</p>", example: "for numero in range(3):\n    print(numero) # 0, 1, 2", ref: "Nivel 5" },
  "int": { title: "Casting int()", desc: "<p>Convierte a numero entero. Elimina decimales.</p>", example: "base = int('200') # De Texto a Numero\nala = int(10.9) # Termina siendo 10", ref: "Nivel 2" },
  "float": { title: "Casting float()", desc: "<p>Convierte a numero decimal con precisión.</p>", example: "peso = float('68.5') # Texto a Decimal", ref: "Nivel 2" },
  "str": { title: "Casting str()", desc: "<p>Convierte cualquier cosa en texto.</p>", example: "resultado = 500\nprint('Lograste ' + str(resultado))", ref: "Nivel 2" },
  "True": { title: "Booleano True (Verdadero)", desc: "<p>Absoluta verdad en el procesador.</p>", example: "es_mayor = True", ref: "Nivel 3" },
  "False": { title: "Booleano False (Falso)", desc: "<p>Negacion absoluta.</p>", example: "vivo = False", ref: "Nivel 3" }
};

// ═══════════════════════════════════════════
// SECTION DEFINITIONS
// ═══════════════════════════════════════════
const SECTIONS = [
  { label: "Introduccion", levels: [0, 1] },
  { label: "Variables y Datos", levels: [2, 3] },
  { label: "Condicionales", levels: [4] },
  { label: "Bucles", levels: [5] },
  { label: "Funciones", levels: [6, 7] },
  { label: "Proyecto Final", levels: [8] }
];

// ═══════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════
let currentLevel = 0;
let currentLessonStep = 0;
let currentQuizQuestion = 0;
let score = 0;
let totalXP = 0;
let totalStars = 0;
let userProgress = { completedLevels: [], quizScores: {}, xp: 0, stars: 0 };
let lessonMonacoEditor = null;
let originalLessonHTML = '';
let tourDecorations = null;
let monacoRequireConfigured = false;
const COURSE_ID = 'intro';

// ═══════════════════════════════════════════
// CODDY.TECH 3-LAYER SVG HEXAGON TEMPLATES
// ═══════════════════════════════════════════

// Level color HSL values
const LEVEL_COLORS = [
  { h: 198, s: 71, l: 43 },  // 1: blue
  { h: 270, s: 67, l: 67 },  // 2: purple
  { h: 85,  s: 58, l: 55 },  // 3: green
  { h: 36,  s: 71, l: 60 },  // 4: yellow/orange
  { h: 348, s: 83, l: 67 },  // 5: pink/red
  { h: 172, s: 56, l: 60 },  // 6: cyan
  { h: 198, s: 71, l: 43 },  // 7: blue
  { h: 270, s: 67, l: 67 },  // 8: purple
  { h: 85,  s: 58, l: 55 },  // 9: green
];

// SVG path templates
const SHADOW_PATH = 'M24.8779 0.720114C26.1312 0.248359 27.5528 0 29 0C30.4472 0 31.8688 0.248359 33.1221 0.720114L53.8779 8.53107C55.1311 9.00281 56.1718 9.68132 56.8954 10.4984C57.619 11.3155 58 12.2423 58 13.1858V28.812C58 29.7555 57.619 30.6824 56.8954 31.4995C56.1718 32.3165 55.1311 32.995 53.8779 33.4668L33.1221 41.2799C31.8688 41.7516 30.4472 42 29 42C27.5528 42 26.1312 41.7516 24.8779 41.2799L4.12213 33.4668C2.86887 32.995 1.82816 32.3165 1.10457 31.4995C0.380991 30.6824 3.73414e-05 29.7555 5.78469e-07 28.812V13.188C-0.000541663 12.2441 0.380137 11.3168 1.10375 10.4993C1.82736 9.68184 2.86839 9.00299 4.12213 8.53107L24.8779 0.720114Z';

const BASE_PATH_OUTER = 'M30.8829 10.9944C32.4387 10.343 34.2035 10 36 10C37.7965 10 39.5613 10.343 41.1171 10.9944L66.8829 21.781C68.4386 22.4325 69.7306 23.3694 70.6288 24.4978C71.527 25.6261 72 26.9061 72 28.209V49.788C72 51.091 71.527 52.3709 70.6288 53.4992C69.7306 54.6276 68.4386 55.5646 66.8829 56.216L41.1171 67.0056C39.5613 67.657 37.7965 68 36 68C34.2035 68 32.4387 67.657 30.8829 67.0056L5.11712 56.216C3.56136 55.5646 2.26944 54.6276 1.3712 53.4992C0.472955 52.3709 4.63549e-05 51.091 7.181e-07 49.788V28.212C-0.00067241 26.9085 0.471895 25.628 1.37017 24.4991C2.26845 23.3702 3.56076 22.4327 5.11712 21.781L30.8829 10.9944Z';

const BASE_PATH_INNER = 'M31.269 1.91687L31.2691 1.91684C32.6948 1.31987 34.3274 1 36 1C37.6726 1 39.3052 1.31987 40.7309 1.91684L40.731 1.91687L66.4966 12.7034C66.4967 12.7034 66.4967 12.7034 66.4967 12.7034C67.9237 13.301 69.0695 14.1446 69.8464 15.1206C70.6198 16.092 71 17.1568 71 18.209V39.788C71 40.8403 70.6198 41.905 69.8464 42.8764C69.0694 43.8525 67.9237 44.6961 66.4966 45.2936L40.7309 56.0832C39.3052 56.6801 37.6726 57 36 57C34.3274 57 32.6948 56.6801 31.2691 56.0832L5.50338 45.2936C4.07632 44.6961 2.93056 43.8525 2.15356 42.8764C1.38023 41.905 1.00004 40.8403 1 39.788L1 18.212L1 18.2114C0.999457 17.1588 1.37935 16.0936 2.15268 15.1217C2.92967 14.1452 4.07573 13.3012 5.50329 12.7034C5.50331 12.7034 5.50334 12.7034 5.50337 12.7034L31.269 1.91687Z';

const TOP_PATH = 'M25.2301 1.65603L25.2302 1.65601C26.3621 1.22994 27.6634 1 29 1C30.3366 1 31.6379 1.22994 32.7698 1.65601L32.7699 1.65603L53.5256 9.46696C54.6606 9.89419 55.553 10.4908 56.1468 11.1614C56.7354 11.8261 57 12.5245 57 13.1859V28.812C57 29.4734 56.7354 30.1718 56.1468 30.8365C55.553 31.507 54.6606 32.1037 53.5256 32.5309L53.8779 33.4668L53.5256 32.5309L32.7698 40.344C31.6379 40.7701 30.3366 41 29 41C27.6634 41 26.3621 40.7701 25.2302 40.344L4.47443 32.5309L4.1247 33.46L4.47441 32.5309C3.3394 32.1037 2.44704 31.507 1.85321 30.8365C1.26459 30.1718 1.00004 29.4734 1 28.812C1 28.812 1 28.812 1 28.812L1 13.188L1 13.1874C0.99962 12.5258 1.26393 11.8271 1.85254 11.1621C2.44634 10.4913 3.33892 9.89439 4.47434 9.46699C4.47436 9.46698 4.47439 9.46697 4.47441 9.46696L25.2301 1.65603Z';

function buildActiveSVGs(hslColor) {
  const { h, s, l } = hslColor;
  const shadowFill = '#0e3c56';
  const baseFill = `hsl(${h}, ${s}%, ${l}%)`;
  const baseStroke = `hsl(${h + 12}, ${Math.max(s - 11, 0)}%, ${Math.max(l - 2.5, 0)}%)`;

  return {
    shadow: `<svg class="hex-shadow" width="58" height="42" viewBox="0 0 58 42"><path d="${SHADOW_PATH}" fill="${shadowFill}"/></svg>`,
    base: `<svg class="hex-base" width="72" height="68" viewBox="0 0 72 68"><path d="${BASE_PATH_OUTER}" fill="${baseFill}"/><path d="${BASE_PATH_INNER}" fill="${baseFill}" stroke="${baseStroke}" stroke-width="2"/></svg>`,
    top: `<svg class="hex-top" width="58" height="42" viewBox="0 0 58 42"><path d="${TOP_PATH}" fill="${baseFill}" stroke="${baseStroke}" stroke-width="2"/></svg>`
  };
}

function buildLockedSVGs() {
  const shadowFill = '#313436';
  const fill = '#414447';
  const stroke = '#313436';

  return {
    shadow: `<svg class="hex-shadow" width="58" height="42" viewBox="0 0 58 42"><path d="${SHADOW_PATH}" fill="${shadowFill}"/></svg>`,
    base: `<svg class="hex-base" width="72" height="68" viewBox="0 0 72 68"><path d="${BASE_PATH_OUTER}" fill="${fill}"/><path d="${BASE_PATH_INNER}" fill="${fill}" stroke="${stroke}" stroke-width="2"/></svg>`,
    top: `<svg class="hex-top" width="58" height="42" viewBox="0 0 58 42"><path d="${TOP_PATH}" fill="${fill}" stroke="${stroke}" stroke-width="2"/></svg>`
  };
}

// ═══════════════════════════════════════════
// DOM CACHE
// ═══════════════════════════════════════════
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const views = {};
const els = {};

function cacheDom() {
  views.map = $('#view-map');
  views.lesson = $('#view-lesson');
  views.quiz = $('#view-quiz');
  views.results = $('#view-results');

  els.loading = $('#loading-overlay');
  els.levelNodes = $('#level-nodes');
  els.hudXp = $('#hud-xp');
  els.hudStars = $('#hud-stars');
  els.hudProgressFill = $('#hud-progress-fill');
  els.lessonTitle = $('#lesson-header-title');
  els.lessonContent = $('#lesson-content');
  els.lessonCode = $('#lesson-code');
  els.lessonCodeFilename = $('#lesson-code-filename');
  els.monacoContainer = $('#monaco-container');
  els.lessonProgressFill = $('#lesson-progress-fill');
  els.lessonStep = $('#lesson-step');
  els.lessonDots = $('#lesson-dots');
  els.prevBtn = $('#prev-btn');
  els.nextBtn = $('#next-btn');
  els.quizBadge = $('#quiz-badge');
  els.quizQuestion = $('#quiz-question');
  els.quizOptions = $('#quiz-options');
  els.quizFeedback = $('#quiz-feedback');
  els.resultsStars = $('#results-stars');
  els.resultsIcon = $('#results-icon');
  els.resultsTitle = $('#results-title');
  els.resultsScore = $('#results-score');
  els.resultsXp = $('#results-xp');
  els.resultsMessage = $('#results-message');
  els.nextLevelBtn = $('#next-level-btn');
  els.explainBtn = $('#explain-btn');
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════
function showView(name) {
  Object.values(views).forEach(v => { if (v) v.classList.remove('active'); });
  if (views[name]) views[name].classList.add('active');
  window.scrollTo(0, 0);
  const hudTop = $('#hud-top');
  const hudBottom = $('#hud-bottom');
  const hudProgress = $('#hud-progress-bar');
  if (name === 'map') {
    hudTop.style.display = '';
    hudBottom.style.display = '';
    hudProgress.style.display = '';
  } else {
    hudTop.style.display = 'none';
    hudBottom.style.display = 'none';
    hudProgress.style.display = 'none';
  }
  lucide.createIcons();
}

// ═══════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════
function showToast(message, type = 'info') {
  const container = $('#toast-container');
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

// ═══════════════════════════════════════════
// CONFETTI
// ═══════════════════════════════════════════
function spawnConfetti() {
  const container = $('#confetti-container');
  const colors = ['#73daca', '#7aa2f7', '#bb9af7', '#9ece6a', '#f7768e', '#e0af68'];
  for (let i = 0; i < 50; i++) {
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

// ═══════════════════════════════════════════
// XP ANIMATION
// ═══════════════════════════════════════════
function animateXP(from, to) {
  const duration = 1000;
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (to - from) * eased);
    els.hudXp.textContent = current;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ═══════════════════════════════════════════
// MAP RENDERING — Coddy.tech 3-Layer SVG Hexagons
// ═══════════════════════════════════════════
function renderMap() {
  if (!els.levelNodes) return;
  els.levelNodes.innerHTML = '';

  if (!userProgress.completedLevels) userProgress.completedLevels = [];

  let nodeIndex = 0;

  SECTIONS.forEach((section, sIdx) => {
    // Section header
    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `<span>${section.label}</span>`;
    els.levelNodes.appendChild(header);

    section.levels.forEach((levelIdx, lIdx) => {
      // Connector line before each node (except the first ever node)
      if (nodeIndex > 0) {
        const connector = document.createElement('div');
        connector.className = 'connector-line';
        els.levelNodes.appendChild(connector);
      }

      const isCompleted = userProgress.completedLevels.includes(levelIdx);
      const isUnlocked = levelIdx === 0 || userProgress.completedLevels.includes(levelIdx - 1);
      const isCurrent = isUnlocked && !isCompleted;
      const state = isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked';

      const stars = userProgress.quizScores[levelIdx] !== undefined
        ? calcStars(userProgress.quizScores[levelIdx], courseData[levelIdx].quiz.length)
        : 0;

      const node = document.createElement('div');
      node.className = `level-node ${state}`;

      // CONTINUAR button above active node
      if (isCurrent) {
        const continuarBtn = document.createElement('button');
        continuarBtn.className = 'continuar-btn';
        continuarBtn.innerHTML = `<i data-lucide="play" style="width:14px;height:14px;"></i> CONTINUAR`;
        continuarBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          startLevel(levelIdx);
        });
        node.appendChild(continuarBtn);
      }

      // === 3-LAYER SVG HEXAGON ===
      const hexNode = document.createElement('div');
      hexNode.className = 'hex-node';

      let svgs;
      if (state === 'locked') {
        svgs = buildLockedSVGs();
      } else {
        svgs = buildActiveSVGs(LEVEL_COLORS[levelIdx]);
      }

      // Layer 1: Shadow
      hexNode.insertAdjacentHTML('beforeend', svgs.shadow);

      // Layer 2: Base
      hexNode.insertAdjacentHTML('beforeend', svgs.base);

      // Layer 3: Top wrapper (with content)
      const topWrapper = document.createElement('div');
      topWrapper.className = 'hex-top-wrapper';
      topWrapper.insertAdjacentHTML('beforeend', svgs.top);

      // Content (number or lock icon)
      const content = document.createElement('span');
      content.className = 'hex-content';
      if (state === 'locked') {
        content.innerHTML = '<i data-lucide="lock" style="width:16px;height:16px;"></i>';
      } else {
        content.textContent = levelIdx + 1;
      }
      topWrapper.appendChild(content);
      hexNode.appendChild(topWrapper);

      node.appendChild(hexNode);

      // Check badge for completed
      if (isCompleted) {
        const checkSpan = document.createElement('span');
        checkSpan.className = 'hex-check';
        checkSpan.innerHTML = '<i data-lucide="check" style="width:12px;height:12px;"></i>';
        node.appendChild(checkSpan);
      }

      // Player token for current
      if (isCurrent) {
        const token = document.createElement('span');
        token.className = 'player-token';
        token.textContent = '\u25B2';
        node.appendChild(token);
      }

      // Label
      const label = document.createElement('div');
      label.className = 'node-label';
      const title = courseData[levelIdx].title;
      label.textContent = title.length > 28 ? title.substring(0, 26) + '...' : title;
      node.appendChild(label);

      // Stars
      const starsDiv = document.createElement('div');
      starsDiv.className = 'node-stars';
      for (let s = 0; s < 3; s++) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'currentColor');
        svg.classList.add('node-star');
        if (s < stars) svg.classList.add('earned');
        svg.innerHTML = '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>';
        starsDiv.appendChild(svg);
      }
      node.appendChild(starsDiv);

      // Click handler
      if (state === 'locked') {
        node.addEventListener('click', () => {
          node.style.animation = 'none';
          node.offsetHeight;
          node.style.animation = 'shakeCard 0.4s ease';
          showToast('Completa el nivel anterior primero', 'error');
        });
      } else {
        node.addEventListener('click', () => startLevel(levelIdx));
      }

      els.levelNodes.appendChild(node);
      nodeIndex++;
    });
  });

  updateHUD();
  lucide.createIcons();
}

function calcStars(correctAnswers, total) {
  const pct = (correctAnswers / total) * 100;
  if (pct >= 100) return 3;
  if (pct >= 75) return 2;
  if (pct >= 50) return 1;
  return 0;
}

// ═══════════════════════════════════════════
// HUD UPDATE
// ═══════════════════════════════════════════
function updateHUD() {
  const completed = userProgress.completedLevels ? userProgress.completedLevels.length : 0;
  const total = courseData.length;
  const pct = Math.round((completed / total) * 100);

  els.hudXp.textContent = userProgress.xp || 0;
  els.hudStars.textContent = userProgress.stars || 0;
  els.hudProgressFill.style.width = pct + '%';
}

// ═══════════════════════════════════════════
// START LEVEL
// ═══════════════════════════════════════════
function startLevel(levelIndex) {
  currentLevel = levelIndex;
  currentLessonStep = 0;
  showView('lesson');
  setTimeout(() => renderLesson(), 50);
}

// ═══════════════════════════════════════════
// RENDER LESSON
// ═══════════════════════════════════════════
function renderLesson() {
  if (lessonMonacoEditor) {
    lessonMonacoEditor.dispose();
    lessonMonacoEditor = null;
  }

  const levelData = courseData[currentLevel];
  const stepData = levelData.lesson[currentLessonStep];

  els.lessonTitle.textContent = `Nivel ${currentLevel + 1}: ${stepData.title}`;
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
      }
    }

    setTimeout(() => {
      if (els.monacoContainer) {
        ensureMonacoLoaded(() => {
          lessonMonacoEditor = monaco.editor.create(els.monacoContainer, {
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

          lessonMonacoEditor.onMouseDown(function(e) {
            if (e.target.type === monaco.editor.MouseTargetType.CONTENT_TEXT) {
              var word = lessonMonacoEditor.getModel().getWordAtPosition(e.target.position);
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
  els.lessonProgressFill.style.width = progress + '%';
  els.lessonStep.textContent = `${currentLessonStep + 1} / ${levelData.lesson.length}`;

  els.lessonDots.innerHTML = '';
  for (let i = 0; i < levelData.lesson.length; i++) {
    const dot = document.createElement('div');
    dot.className = 'lesson-dot' + (i === currentLessonStep ? ' active' : i < currentLessonStep ? ' done' : '');
    els.lessonDots.appendChild(dot);
  }

  els.prevBtn.disabled = currentLessonStep === 0;
  if (currentLessonStep === levelData.lesson.length - 1) {
    els.nextBtn.innerHTML = 'Iniciar Quiz <i data-lucide="zap" style="width:16px;height:16px;"></i>';
  } else {
    els.nextBtn.innerHTML = 'Siguiente <i data-lucide="chevron-right" style="width:16px;height:16px;"></i>';
  }

  lucide.createIcons();
}

// ═══════════════════════════════════════════
// MONACO LOADER
// ═══════════════════════════════════════════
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

// ═══════════════════════════════════════════
// KEYWORD TOOLTIP
// ═══════════════════════════════════════════
function showKeywordTooltip(word, posLine) {
  const doc = keywordDocs[word];
  if (!doc) return;

  if (originalLessonHTML === '') {
    originalLessonHTML = els.lessonContent.innerHTML;
  }

  if (lessonMonacoEditor && posLine) {
    const decorations = [{
      range: new monaco.Range(posLine, 1, posLine, 1),
      options: { isWholeLine: true, className: 'lineHighlight' }
    }];
    if (!tourDecorations) tourDecorations = lessonMonacoEditor.createDecorationsCollection();
    tourDecorations.set(decorations);
    lessonMonacoEditor.revealLineInCenter(posLine);
  }

  els.lessonContent.style.opacity = '0';
  setTimeout(() => {
    els.lessonContent.innerHTML = `
      <div class="dict-panel">
        <button class="dict-back" onclick="restoreLessonContent()">
          <i data-lucide="arrow-left" style="width:14px;height:14px;"></i> Regresar a la Leccion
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
            <i data-lucide="map-pin" style="width:14px;height:14px;color:var(--cyan);"></i>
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
window.restoreLessonContent = restoreLessonContent;

// ═══════════════════════════════════════════
// CODE EXPLANATION TOUR
// ═══════════════════════════════════════════
function startLessonTour(tourSteps) {
  if (!tourSteps || tourSteps.length === 0) return;
  if (originalLessonHTML === '') {
    originalLessonHTML = els.lessonContent.innerHTML;
  }

  let currentStep = 0;

  function renderTourStep(index) {
    if (index >= tourSteps.length) { restoreLessonContent(); return; }
    const step = tourSteps[index];

    if (lessonMonacoEditor && step.line) {
      const decorations = [{
        range: new monaco.Range(step.line, 1, step.line, 1),
        options: { isWholeLine: true, className: 'lineHighlight' }
      }];
      if (!tourDecorations) tourDecorations = lessonMonacoEditor.createDecorationsCollection();
      tourDecorations.set(decorations);
      lessonMonacoEditor.revealLineInCenter(step.line);
    }

    const btnText = index === tourSteps.length - 1 ? 'Completar' : 'Siguiente Linea';

    els.lessonContent.style.opacity = '0';
    setTimeout(() => {
      els.lessonContent.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">
          <button class="dict-back" onclick="restoreLessonContent()">
            <i data-lucide="arrow-left" style="width:14px;height:14px;"></i> Volver
          </button>
          <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">Paso ${index+1} de ${tourSteps.length}</span>
        </div>
        <div style="padding:1.5rem;border-radius:14px;border:1px solid rgba(115,218,202,0.2);background:rgba(0,0,0,0.2);box-shadow:0 8px 32px rgba(0,0,0,0.2);">
          <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;color:var(--text);margin-bottom:0.75rem;">${step.title || 'Linea ' + step.line}</h3>
          <div style="color:var(--text-dim);line-height:1.7;margin-bottom:1.25rem;">${step.text}</div>
          <div style="text-align:right;">
            <button class="btn-primary" id="tour-next-btn" style="font-size:0.85rem;">${btnText} <i data-lucide="chevron-right" style="width:14px;height:14px;"></i></button>
          </div>
        </div>
      `;
      els.lessonContent.style.opacity = '1';
      lucide.createIcons();
      document.getElementById('tour-next-btn').addEventListener('click', () => renderTourStep(index + 1));
    }, 150);
  }

  renderTourStep(0);
}

// ═══════════════════════════════════════════
// QUIZ
// ═══════════════════════════════════════════
function startQuiz() {
  currentQuizQuestion = 0;
  score = 0;
  showView('quiz');
  setTimeout(() => renderQuizQuestion(), 50);
}

function renderQuizQuestion() {
  const levelData = courseData[currentLevel];
  const q = levelData.quiz[currentQuizQuestion];

  els.quizBadge.textContent = `${currentQuizQuestion + 1}/${levelData.quiz.length}`;
  els.quizQuestion.textContent = q.question;
  renderQuizOptions(q);
}

function renderQuizOptions(q) {
  els.quizOptions.innerHTML = '';
  const letters = ['a', 'b', 'c', 'd'];
  const shuffled = [...q.options].sort(() => Math.random() - 0.5);

  shuffled.forEach((opt, i) => {
    const card = document.createElement('div');
    card.className = 'quiz-card';
    card.dataset.answer = opt;
    card.dataset.isCorrect = opt === q.answer ? 'true' : 'false';
    card.innerHTML = `
      <div class="quiz-card-inner">
        <span class="opt-letter">${letters[i]}</span>
        <span class="opt-text">${opt}</span>
      </div>
    `;
    card.addEventListener('click', () => handleQuizAnswer(card));
    els.quizOptions.appendChild(card);
  });

  els.quizFeedback.classList.add('hidden');
}

function handleQuizAnswer(card) {
  const isCorrect = card.dataset.isCorrect === 'true';
  const allCards = els.quizOptions.querySelectorAll('.quiz-card');

  allCards.forEach(c => {
    c.classList.add('disabled');
    if (c.dataset.isCorrect === 'true') c.classList.add('correct');
  });

  if (isCorrect) {
    card.classList.add('correct');
    score++;
    els.quizFeedback.className = 'quiz-feedback correct';
    els.quizFeedback.textContent = '\u00a1Correcto! Buen trabajo.';
  } else {
    card.classList.add('incorrect');
    els.quizFeedback.className = 'quiz-feedback incorrect';
    els.quizFeedback.textContent = 'Incorrecto. La respuesta correcta estaba resaltada en verde.';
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

// ═══════════════════════════════════════════
// RESULTS
// ═══════════════════════════════════════════
function showResults() {
  const totalQ = courseData[currentLevel].quiz.length;
  const pct = Math.round((score / totalQ) * 100);
  const stars = calcStars(score, totalQ);
  const xpEarned = stars === 3 ? 300 : stars === 2 ? 200 : stars === 1 ? 100 : 50;
  const passed = score >= Math.ceil(totalQ * 0.5);

  if (!userProgress.quizScores) userProgress.quizScores = {};
  if (userProgress.quizScores[currentLevel] === undefined || score > userProgress.quizScores[currentLevel]) {
    userProgress.quizScores[currentLevel] = score;
  }

  if (passed) {
    if (!userProgress.completedLevels.includes(currentLevel)) {
      userProgress.completedLevels.push(currentLevel);
    }
    const prevStars = userProgress.quizScores[currentLevel + '_stars'] || 0;
    if (stars > prevStars) {
      userProgress.stars = (userProgress.stars || 0) - prevStars + stars;
      userProgress.quizScores[currentLevel + '_stars'] = stars;
    } else if (prevStars === 0) {
      userProgress.stars = (userProgress.stars || 0) + stars;
      userProgress.quizScores[currentLevel + '_stars'] = stars;
    }
    const prevXp = userProgress.quizScores[currentLevel + '_xp'] || 0;
    const xpDiff = xpEarned - prevXp;
    userProgress.xp = (userProgress.xp || 0) + xpDiff;
    userProgress.quizScores[currentLevel + '_xp'] = xpEarned;
  }

  saveProgress();

  els.resultsStars.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.classList.add('results-star');
    if (i < stars) svg.classList.add('earned');
    svg.innerHTML = '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>';
    els.resultsStars.appendChild(svg);
  }

  if (passed) {
    els.resultsIcon.style.color = 'var(--yellow)';
    els.resultsTitle.textContent = '\u00a1Felicidades!';
    els.resultsTitle.style.color = 'var(--yellow)';
    els.nextLevelBtn.classList.remove('hidden');
    spawnConfetti();
  } else {
    els.resultsIcon.style.color = 'var(--red)';
    els.resultsTitle.textContent = '\u00a1Intentalo de nuevo!';
    els.resultsTitle.style.color = 'var(--red)';
    els.nextLevelBtn.classList.add('hidden');
  }

  els.resultsScore.textContent = `${score}/${totalQ} respuestas correctas (${pct}%)`;
  els.resultsXp.textContent = `+${xpEarned} XP ganados`;
  els.resultsMessage.textContent = passed ? 'Has completado este nivel.' : 'Necesitas al menos 50% para aprobar.';

  showView('results');

  const oldXP = userProgress.xp - xpEarned;
  animateXP(oldXP, userProgress.xp);
}

// ═══════════════════════════════════════════
// FIREBASE / LOCAL STORAGE
// ═══════════════════════════════════════════
async function saveProgress() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  if (currentUser.id && window.updateCourseProgress) {
    const progressPayload = { ...userProgress, lastUpdated: new Date().toISOString() };
    currentUser.introProgress = progressPayload;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    try {
      await window.updateCourseProgress(currentUser.id, 'introProgress', progressPayload);
    } catch (e) {
      console.error('Error saving progress:', e);
    }
  }
}

function loadLocalProgress() {
  const saved = localStorage.getItem('introCourseProgress');
  if (saved) {
    try {
      userProgress = JSON.parse(saved);
      if (!userProgress.completedLevels) userProgress.completedLevels = [];
      if (!userProgress.quizScores) userProgress.quizScores = {};
    } catch (e) {
      userProgress = { completedLevels: [], quizScores: {}, xp: 0, stars: 0 };
    }
  }
}

// ═══════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', async () => {
  cacheDom();

  let firebaseTools;
  try {
    firebaseTools = await import('../assets/js/firebase-config.js');
  } catch (e) {
    console.warn('Firebase not available, running offline');
    loadLocalProgress();
    renderMap();
    showView('map');
    if (els.loading) els.loading.classList.add('hidden');
    return;
  }

  const { showLoading, hideLoading: fbHideLoading, getUserFromFirestore } = firebaseTools;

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
        if (!userProgress.xp) userProgress.xp = 0;
        if (!userProgress.stars) userProgress.stars = 0;
      } else {
        userProgress = { completedLevels: [], quizScores: {}, xp: 0, stars: 0 };
      }

      localStorage.setItem('currentUser', JSON.stringify(firestoreUser));
    }

    renderMap();
    showView('map');
    if (fbHideLoading) fbHideLoading();
    if (els.loading) els.loading.classList.add('hidden');

    try {
      const ach = await import('../assets/js/achievements.js');
      setTimeout(() => ach.auditUserAchievements && ach.auditUserAchievements(), 1000);
    } catch (e) { /* ignore */ }

  } catch (e) {
    console.error('Init error:', e);
    loadLocalProgress();
    renderMap();
    showView('map');
    if (fbHideLoading) fbHideLoading();
    if (els.loading) els.loading.classList.add('hidden');
  }
});

// ═══════════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════════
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
  if (e.target.closest('#lesson-close')) {
    renderMap();
    showView('map');
  }
  if (e.target.closest('#quiz-close')) {
    renderMap();
    showView('map');
  }
  if (e.target.closest('#retry-btn')) {
    startLevel(currentLevel);
  }
  if (e.target.closest('#next-level-btn')) {
    if (currentLevel + 1 < courseData.length) {
      startLevel(currentLevel + 1);
    } else {
      renderMap();
      showView('map');
    }
  }
  if (e.target.closest('.tab-btn')) {
    const tab = e.target.closest('.tab-btn');
    $$('.tab-btn').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    if (tab.dataset.tab === 'map') {
      renderMap();
      showView('map');
    }
  }
});
