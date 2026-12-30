// Desafios de las cinco paginas challenge_*.html
export default {
 "intro": [
  {
   "level": 1,
   "type": "output",
   "title": "Las Compuertas",
   "subtitle": "NIVEL 1 - PRINCIPIANTE",
   "desc": "Razón sobre operaciones lógicas básicas. ¿Cuál es el resultado de esta expresión?",
   "code": "A = true\nB = false\n\nresultado = A AND B\nputs resultado",
   "options": [
    "true",
    "false",
    "null",
    "Error"
   ],
   "solution": 1,
   "solutionExpl": "AND solo es verdadero si AMBOS operandos son verdaderos. Como B es false, el resultado es false."
  },
  {
   "level": 2,
   "type": "puzzle",
   "title": "Variables de la Vida",
   "subtitle": "NIVEL 2 - PRINCIPIANTE",
   "desc": "Asigna el tipo de dato correcto a cada variable.",
   "template": "nombre = {h1}  -- tipo: cadena de texto\nedad = {h2}      -- tipo: numero entero\nesActivo = {h3}  -- tipo: booleano",
   "holes": {
    "h1": "\"Ana\"",
    "h2": "17",
    "h3": "true"
   },
   "tools": [
    "\"Ana\"",
    "17",
    "true",
    "17.5",
    "'Ana'",
    "false"
   ]
  },
  {
   "level": 3,
   "type": "bug_hunter",
   "title": "El Bucle Roto",
   "subtitle": "NIVEL 3 - PRINCIPIANTE",
   "desc": "Este pseudocódigo tiene un error que provoca un bucle infinito.",
   "codeLines": [
    "contador = 1",
    "MIENTRAS contador < 5:",
    "    IMPRIMIR contador",
    "    contador = contador - 1",
    "FIN MIENTRAS"
   ],
   "solution": 3,
   "solutionExpl": "Error de lógica. `contador - 1` decrementa el contador en lugar de incrementarlo. El bucle jamas llegará a 5; debería ser `contador + 1`."
  },
  {
   "level": 4,
   "type": "output",
   "title": "La Cascada OR",
   "subtitle": "NIVEL 4 - PRINCIPIANTE",
   "desc": "¿Cuál es el resultado final de esta cadena de OR?",
   "code": "A = false\nB = false\nC = true\n\nresultado = A OR B OR C",
   "options": [
    "false",
    "true",
    "null",
    "indefinido"
   ],
   "solution": 1,
   "solutionExpl": "OR solo necesita UN operando verdadero para ser verdadero. C es true, por lo tanto toda la expresión es true."
  },
  {
   "level": 5,
   "type": "puzzle",
   "title": "Diagrama del If",
   "subtitle": "NIVEL 5 - INTERMEDIO",
   "desc": "Completa el bloque condicional para que muestre el mensaje correcto.",
   "template": "nota = 85\n\n{h1} nota >= 60:\n    {h2} 'Aprobado'\n{h3}:\n    IMPRIMIR 'Reprobado'",
   "holes": {
    "h1": "SI",
    "h2": "IMPRIMIR",
    "h3": "SINO"
   },
   "tools": [
    "SI",
    "IMPRIMIR",
    "SINO",
    "MIENTRAS",
    "FIN",
    "PARA"
   ]
  },
  {
   "level": 6,
   "type": "bug_hunter",
   "title": "Comparación Traícionada",
   "subtitle": "NIVEL 6 - INTERMEDIO",
   "desc": "Identifica el error de comparación que da siempre true.",
   "codeLines": [
    "x = 10",
    "SI x = 10:",
    "    IMPRIMIR 'Es diez'",
    "FIN SI"
   ],
   "solution": 1,
   "solutionExpl": "En lógica computacional, `=` es asignación. Para comparar se usa `==`. La línea 2 está asignando, no comparando."
  },
  {
   "level": 7,
   "type": "output",
   "title": "NOT El Negador",
   "subtitle": "NIVEL 7 - INTERMEDIO",
   "desc": "¿Qué retorna el operador NOT sobre esta expresión combinada?",
   "code": "A = true\nB = true\n\nresultado = NOT (A AND B)",
   "options": [
    "true",
    "false",
    "null",
    "1"
   ],
   "solution": 1,
   "solutionExpl": "(A AND B) es (true AND true) = true. NOT true = false. El NOT invierte el resultado lógico."
  },
  {
   "level": 8,
   "type": "puzzle",
   "title": "El Bucle Contador",
   "subtitle": "NIVEL 8 - INTERMEDIO",
   "desc": "Construye un ciclo PARA que imprima los números del 1 al 5.",
   "template": "{h1} i {h2} 1 {h3} 5:\n    IMPRIMIR i\n{h4}",
   "holes": {
    "h1": "PARA",
    "h2": "DE",
    "h3": "HASTA",
    "h4": "FIN PARA"
   },
   "tools": [
    "PARA",
    "DE",
    "MIENTRAS",
    "HASTA",
    "FIN PARA",
    "END"
   ]
  },
  {
   "level": 9,
   "type": "bug_hunter",
   "title": "La Función Fanstasma",
   "subtitle": "NIVEL 9 - AVANZADO",
   "desc": "Esta función intenta retornar el doble de un número pero siempre da 0.",
   "codeLines": [
    "FUNCION doblar(x):",
    "    resultado = x * 2",
    "RETORNAR 0",
    "FIN FUNCION"
   ],
   "solution": 2,
   "solutionExpl": "Error de lógica. `RETORNAR 0` está fuera del contexto del cálculo. Debía ser `RETORNAR resultado` para devolver el valor calculado."
  },
  {
   "level": 10,
   "type": "output",
   "title": "Pila de Llamadas",
   "subtitle": "NIVEL 10 - AVANZADO",
   "desc": "¿En qué orden se imprimirán estos mensajes?",
   "code": "FUNCION A():\n    IMPRIMIR '1'\n    B()\n    IMPRIMIR '3'\n\nFUNCION B():\n    IMPRIMIR '2'\n\nA()",
   "options": [
    "1, 2, 3",
    "1, 3, 2",
    "2, 1, 3",
    "3, 2, 1"
   ],
   "solution": 0,
   "solutionExpl": "Ejecución secuencial: A imprime '1', llama a B que imprime '2', regresa a A que imprime '3'. Orden: 1, 2, 3."
  },
  {
   "level": 11,
   "type": "puzzle",
   "title": "El Interruptor",
   "subtitle": "NIVEL 11 - AVANZADO",
   "desc": "Completa la estructura de selección múltiple (switch).",
   "template": "{h1} opcion:\n    {h2} 1: IMPRIMIR 'Uno'\n    {h2} 2: IMPRIMIR 'Dos'\n    {h3}: IMPRIMIR 'Otro'",
   "holes": {
    "h1": "SEGUN",
    "h2": "CASO",
    "h3": "POR DEFECTO"
   },
   "tools": [
    "SEGUN",
    "CASO",
    "POR DEFECTO",
    "SI",
    "SINO",
    "FIN"
   ]
  },
  {
   "level": 12,
   "type": "output",
   "title": "Recursividad Mortal",
   "subtitle": "NIVEL 12 - AVANZADO",
   "desc": "¿Qué retorna esta función recursiva con n=3?",
   "code": "FUNCION factorial(n):\n    SI n <= 1: RETORNAR 1\n    RETORNAR n * factorial(n - 1)\n\nIMPRIMIR factorial(3)",
   "options": [
    "3",
    "6",
    "9",
    "Bucle infinito"
   ],
   "solution": 1,
   "solutionExpl": "factorial(3) = 3 * factorial(2) = 3 * (2 * factorial(1)) = 3 * 2 * 1 = 6. La base n<=1 detiene la recursión."
  },
  {
   "level": 13,
   "type": "bug_hunter",
   "title": "El Array Perdido",
   "subtitle": "NIVEL 13 - EXPERTO",
   "desc": "Este acceso a un arreglo causará un error en tiempo de ejecución.",
   "codeLines": [
    "arreglo = [10, 20, 30]",
    "PARA i DE 0 HASTA 3:",
    "    IMPRIMIR arreglo[i]",
    "FIN PARA"
   ],
   "solution": 1,
   "solutionExpl": "Error de índice. El arreglo tiene 3 elementos (posiciones 0,1,2). El bucle llega hasta 3, accediendo a `arreglo[3]` que no existe. Debe ser HASTA 2."
  },
  {
   "level": 14,
   "type": "puzzle",
   "title": "El Gran Intercambio",
   "subtitle": "NIVEL 14 - EXPERTO",
   "desc": "Intercambia los valores de dos variables SIN usar una tercera.",
   "template": "a = 5\nb = 10\n\na = a {h1} b\nb = a {h2} b\na = a {h3} b",
   "holes": {
    "h1": "+",
    "h2": "-",
    "h3": "-"
   },
   "tools": [
    "+",
    "-",
    "*",
    "/",
    "=",
    "XOR"
   ]
  },
  {
   "level": 15,
   "type": "output",
   "title": "Verdad de la Tabla",
   "subtitle": "NIVEL 15 - EXPERTO",
   "desc": "¿Cuál es el resultado de esta expresión booleana compleja?",
   "code": "A = true\nB = false\nC = true\n\nresultado = (A OR B) AND (NOT B OR C)",
   "options": [
    "false",
    "true",
    "null",
    "undefined"
   ],
   "solution": 1,
   "solutionExpl": "(A OR B) = (true OR false) = true. (NOT B OR C) = (true OR true) = true. true AND true = true."
  },
  {
   "level": 16,
   "type": "bug_hunter",
   "title": "La Pila Rota",
   "subtitle": "NIVEL 16 - MAGISTER",
   "desc": "Esta operación de pila (stack) está accediendo a un elemento inexistente.",
   "codeLines": [
    "pila = []  -- pila vacía",
    "pila.PUSH(1)",
    "pila.PUSH(2)",
    "elemento = pila.POP()",
    "elemento2 = pila.POP()",
    "elemento3 = pila.POP()  -- problema aquí"
   ],
   "solution": 5,
   "solutionExpl": "Stack Underflow. Después de dos PUSH y dos POP, la pila está vacía. El tercer POP intenta extraer de una pila vacía, lo cual es un error de desbordamiento."
  },
  {
   "level": 17,
   "type": "puzzle",
   "title": "Búsqueda Binaria",
   "subtitle": "NIVEL 17 - MAGISTER",
   "desc": "Completa el algoritmo de búsqueda binaria.",
   "template": "inicio = 0\nfin = largo(arreglo) - 1\n\n{h1} inicio <= fin:\n    medio = (inicio + fin) {h2} 2\n    {h3} arreglo[medio] == objetivo:\n        RETORNAR medio",
   "holes": {
    "h1": "MIENTRAS",
    "h2": "/",
    "h3": "SI"
   },
   "tools": [
    "MIENTRAS",
    "PARA",
    "/",
    "*",
    "SI",
    "SINO"
   ]
  },
  {
   "level": 18,
   "type": "output",
   "title": "La Cola Justa",
   "subtitle": "NIVEL 18 - LEYENDA",
   "desc": "¿En qué orden salen los elementos de una cola (FIFO)?",
   "code": "cola = []\ncola.ENCOLAR('Primero')\ncola.ENCOLAR('Segundo')\ncola.ENCOLAR('Tercero')\n\n-- Extraemos todos:\nIMPRIMIR cola.DESENCOLAR()\nIMPRIMIR cola.DESENCOLAR()",
   "options": [
    "Tercero, Segundo",
    "Primero, Segundo",
    "Segundo, Tercero",
    "Primero, Tercero"
   ],
   "solution": 1,
   "solutionExpl": "Una Cola es FIFO (First In, First Out). El primer elemento en entrar es el primero en salir. Primero entró 'Primero', luego 'Segundo'."
  },
  {
   "level": 19,
   "type": "bug_hunter",
   "title": "El Centinela Fail",
   "subtitle": "NIVEL 19 - LEYENDA",
   "desc": "La condición de salida del bucle nunca se cumple.",
   "codeLines": [
    "bandera = false",
    "contador = 10",
    "MIENTRAS bandera == false:",
    "    contador = contador - 1",
    "    SI contador < 0:",
    "        bandera == true  -- error fatal",
    "FIN MIENTRAS"
   ],
   "solution": 5,
   "solutionExpl": "Operador Equivocado. `bandera == true` es una COMPARACION que no asigna nada. Para detener el bucle se necesita ASIGNAR: `bandera = true`."
  },
  {
   "level": 20,
   "type": "output",
   "title": "Maestro del Algoritmo",
   "subtitle": "NIVEL 20 - DIOS LÓGICO",
   "desc": "¿Cuál es la complejidad de este algoritmo para buscar en un arreglo?",
   "code": "FUNCION buscar(arr, valor):\n    PARA i DE 0 HASTA largo(arr)-1:\n        SI arr[i] == valor:\n            RETORNAR i\n    RETORNAR -1",
   "options": [
    "O(1) - Constante",
    "O(n) - Lineal",
    "O(n²) - Cuadrática",
    "O(log n) - Logarítmica"
   ],
   "solution": 1,
   "solutionExpl": "Búsqueda lineal: en el peor caso recorre todos los 'n' elementos del arreglo. La complejidad es O(n) porque crece proporcionalmente al tamaño del input."
  }
 ],
 "web": [
  {
   "level": 1,
   "type": "bug_hunter",
   "title": "Cimientos Rotos",
   "subtitle": "NIVEL 1 - PRINCIPIANTE",
   "desc": "El navegador está llorando. Descubre por qué esta etiqueta destruye la página.",
   "codeLines": [
    "<div class=\"contenedor\">",
    "    <h1>Título Princiapl</h1>",
    "    <p>Un texto aquí.</p>",
    "    <button>Clickeame<button>",
    "</div>"
   ],
   "solution": 3,
   "solutionExpl": "¡Error! La etiqueta button no se cerró apropiadamente. Debe ser `</button>`."
  },
  {
   "level": 2,
   "type": "puzzle",
   "title": "La Trinidad Web",
   "subtitle": "NIVEL 2 - BÁSICO",
   "desc": "Sella los enlaces externos fundamentales para vincular CSS a nuestro documento HTML.",
   "template": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Página</title>\n    <{h1} rel=\"{h2}\" {h3}=\"style.css\">\n</head>\n</html>",
   "holes": {
    "h1": "link",
    "h2": "stylesheet",
    "h3": "href"
   },
   "tools": [
    "link",
    "script",
    "stylesheet",
    "href",
    "src",
    "style"
   ]
  },
  {
   "level": 3,
   "type": "bug_hunter",
   "title": "Diseño Sangrante",
   "subtitle": "NIVEL 3 - INTERMEDIO",
   "desc": "Una sola gota del código arruinará el vestido. Localiza la regla CSS inválida.",
   "codeLines": [
    ".tarjeta {",
    "    display: flex;",
    "    align-items: center;",
    "    float: center;",
    "    color: white;",
    "}"
   ],
   "solution": 3,
   "solutionExpl": "Propiedad Inexistente. En CSS puro, el float solo acepta `left`, `right` o `none`. `center` no existe. Además, usar float dentro de flexbox es contraproducente."
  },
  {
   "level": 4,
   "type": "puzzle",
   "title": "El Inyector Lógico",
   "subtitle": "NIVEL 4 - INTERMEDIO",
   "desc": "Inyecta un EventListener dinámico al botón de la página.",
   "template": "const btn = document.query{h1}('#boton');\n\nbtn.{h2}('click', () => {\n    alert('Disparado');\n});",
   "holes": {
    "h1": "Selector",
    "h2": "addEventListener"
   },
   "tools": [
    "Select",
    "Selector",
    "addEventListener",
    "onclick",
    "listen",
    "Event"
   ]
  },
  {
   "level": 5,
   "type": "output",
   "title": "Guerra de Especificidad",
   "subtitle": "NIVEL 5 - INTERMEDIO",
   "desc": "Analiza el CSS e identifica de qué color quedará el texto.",
   "code": "<div id=\"hero\" class=\"box\">\n  <p class=\"text\">Hola</p>\n</div>\n<style>\n  div p { color: blue; }\n  .box .text { color: red; }\n  #hero p { color: green; }\n</style>",
   "options": [
    "Azul (blue)",
    "Rojo (red)",
    "Verde (green)",
    "Negro"
   ],
   "solution": 2,
   "solutionExpl": "La especificidad es verde: Un ID (`#hero p`) vale 1-0-1 puntos. Las clases (`.box .text`) valen 0-2-0 puntos. El ID gana contundentemente siempre a las clases."
  },
  {
   "level": 6,
   "type": "bug_hunter",
   "title": "Referencia Fantasma",
   "subtitle": "NIVEL 6 - INTERMEDIO",
   "desc": "Este Javascript pretende alterar HTML, pero el motor rechaza sintaxis de captura vacía.",
   "codeLines": [
    "const titulo = document.getElementById(titulo_principal);",
    "titulo.style.color = 'red';",
    "titulo.innerHTML = 'Hacheado';",
    "console.log('Finalizado');"
   ],
   "solution": 0,
   "solutionExpl": "ReferenceError. Si `titulo_principal` no está declarada como variable previa, la función `getElementById` requiere recibir un String literal (entre comillas) con el nombre del ID."
  },
  {
   "level": 7,
   "type": "puzzle",
   "title": "Mutación de Nodo",
   "subtitle": "NIVEL 7 - INTERMEDIO",
   "desc": "Crea dinámicamente un elemento de lista <li> desde cero e insértalo.",
   "template": "const li = document.{h1}('{h2}');\nli.{h3} = 'Nuevo Item';\nul.append(li);",
   "holes": {
    "h1": "createElement",
    "h2": "li",
    "h3": "textContent"
   },
   "tools": [
    "createElement",
    "li",
    "node",
    "innerHTML",
    "textContent",
    "innerText"
   ]
  },
  {
   "level": 8,
   "type": "bug_hunter",
   "title": "Espejismo Flexbox",
   "subtitle": "NIVEL 8 - INTERMEDIO",
   "desc": "Alguien intentó centrar con Flexbox, pero los ejes colindan y el código miente.",
   "codeLines": [
    ".contenedor-centrado {",
    "    display: flex;",
    "    justify-content: center;",
    "    align-items: middle;",
    "}"
   ],
   "solution": 3,
   "solutionExpl": "Valor Inexistente. `align-items` usa `center` para el centrado transversal. `middle` se utiliza únicamente en flexbox-align legado o vertical-align."
  },
  {
   "level": 9,
   "type": "output",
   "title": "Cierres Mentales",
   "subtitle": "NIVEL 9 - AVANZADO",
   "desc": "El infame problema del asincronismo y var. ¿Qué imprimirá este bucle JS?",
   "code": "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 1000);\n}",
   "options": [
    "0, 1, 2",
    "3, 3, 3",
    "0, 0, 0",
    "Error de memoria"
   ],
   "solution": 1,
   "solutionExpl": "Clásico error de Javascript. `var` no respeta el alcance de bloque. Para cuando el `setTimeout` se dispara, el bucle ya terminó y la variable `i` global quedó en 3."
  },
  {
   "level": 10,
   "type": "puzzle",
   "title": "Llamada Asíncrona",
   "subtitle": "NIVEL 10 - AVANZADO",
   "desc": "Termina el ritual de invocación de la API (Fetch).",
   "template": "{h1} function obtener() {\n  const res = {h2} fetch('/api/data');\n  const obj = await res.{h3}();\n}",
   "holes": {
    "h1": "async",
    "h2": "await",
    "h3": "json"
   },
   "tools": [
    "async",
    "await",
    "then",
    "catch",
    "parse",
    "json"
   ]
  },
  {
   "level": 11,
   "type": "bug_hunter",
   "title": "Destructor de Objetos",
   "subtitle": "NIVEL 11 - AVANZADO",
   "desc": "Una función flecha JS destruye al navegador devolviendo undefined.",
   "codeLines": [
    "const getUser = () => {",
    "    nombre: 'Zafkiel',",
    "    nivel: 99",
    "};",
    "console.log(getUser());"
   ],
   "solution": 0,
   "solutionExpl": "Syntax Error. Las funciones flecha confunden las llaves `{ }` con apertura de bloque lógico, NO de objeto. Para devolver un objeto debe ser `() => ({ nombre: 'z' })`."
  },
  {
   "level": 12,
   "type": "output",
   "title": "Pirámide Z-Index",
   "subtitle": "NIVEL 12 - AVANZADO",
   "desc": "Presta atención al contexto de apilamiento en CSS para saber quién se dibuja encima.",
   "code": "<div style='position:relative; z-index: 10'>\n    <div style='position:absolute; z-index: 999'>Hijo A</div>\n</div>\n<div style='position:relative; z-index: 20'>\n    <div style='position:absolute; z-index: 1'>Hijo B</div>\n</div>",
   "options": [
    "Hijo A queda encima",
    "Hijo B queda encima",
    "Quedan emparejados",
    "Hijo A desaparece"
   ],
   "solution": 1,
   "solutionExpl": "Magia del Stacking Context. Al estar en padres relativos, el contexto del Hijo B se monta sobre un padre Z-Index=20, superando matemáticamente al padre Z-Index=10 del Hijo A."
  },
  {
   "level": 13,
   "type": "puzzle",
   "title": "Grilla Bidimensional",
   "subtitle": "NIVEL 13 - EXPERTO",
   "desc": "Declara un contenedor CSS Grid de 3 columnas de igual tamaño usando fracciones.",
   "template": ".grid-box {\n    display: {h1};\n    grid-template-columns: {h2}(3, {h3});\n    gap: 10px;\n}",
   "holes": {
    "h1": "grid",
    "h2": "repeat",
    "h3": "1fr"
   },
   "tools": [
    "grid",
    "flex",
    "repeat",
    "1fr",
    "auto",
    "columns"
   ]
  },
  {
   "level": 14,
   "type": "bug_hunter",
   "title": "Tragedia Prometida",
   "subtitle": "NIVEL 14 - EXPERTO",
   "desc": "Un Async/Await inofensivo está bloqueando fatalmente en lugar de esperar.",
   "codeLines": [
    "async function cargar() {",
    "    const userData = fetch('/user');",
    "    const info = await userData.json();",
    "    return info;",
    "}"
   ],
   "solution": 1,
   "solutionExpl": "La letalidad de Await. Al intentar usar `.json()`, estallará porque a `fetch` no le pusieron un `await` inicial, por lo tanto `userData` es una Promesa cruda sin resolver."
  },
  {
   "level": 15,
   "type": "output",
   "title": "Bubbling Oculto",
   "subtitle": "NIVEL 15 - EXPERTO",
   "desc": "¿Qué pasará si damos 'clic' exclusivamente a el HIJO?",
   "code": "padre.addEventListener('click', () => print('Padre'));\nhijo.addEventListener('click', (e) => {\n    print('Hijo');\n    e.stopPropagation();\n});",
   "options": [
    "Padre",
    "Hijo",
    "Padre -> Hijo",
    "Hijo -> Padre"
   ],
   "solution": 1,
   "solutionExpl": "Propagación interceptada. Al ejecutar `e.stopPropagation()` mágicamente impedimos que el evento trepe (Bubble Up) y le avise al elemento Padre."
  },
  {
   "level": 16,
   "type": "puzzle",
   "title": "Persistencia Memórica",
   "subtitle": "NIVEL 16 - MAGISTER",
   "desc": "Guarda forzosamente un objeto vivo en el Storage local.",
   "template": "const config = { modo: 'oscuro' };\nlocalStorage.{h1}('config', JSON.{h2}({h3}));",
   "holes": {
    "h1": "setItem",
    "h2": "stringify",
    "h3": "config"
   },
   "tools": [
    "setItem",
    "getItem",
    "stringify",
    "parse",
    "config",
    "data"
   ]
  },
  {
   "level": 17,
   "type": "bug_hunter",
   "title": "Sombra del Efecto",
   "subtitle": "NIVEL 17 - MAGISTER",
   "desc": "Un hook useEffect falso en React está rompiendo las reglas del render.",
   "codeLines": [
    "function Componente() {",
    "    if (usuarioLogueado) {",
    "        useEffect(() => {",
    "            cargarData();",
    "        }, []);",
    "    }"
   ],
   "solution": 2,
   "solutionExpl": "Regla Violada. Los Hooks de vida de Javascript/React NUNCA deben ejecutarse dentro de bucles condicionales `if` o funciones anidadas."
  },
  {
   "level": 18,
   "type": "output",
   "title": "Contexto Desgarrado",
   "subtitle": "NIVEL 18 - LEYENDA",
   "desc": "¿A qué elemento apunta `this` de una función flecha dentro de un objeto tradicional?",
   "code": "const ninja = {\n    nombre: 'Zafkiel',\n    atacar: () => {\n        return this.nombre;\n    }\n};\nconsole.log(ninja.atacar());",
   "options": [
    "'Zafkiel'",
    "undefined",
    "Error absoluto",
    "Un objeto ninja genérico"
   ],
   "solution": 1,
   "solutionExpl": "Traidor `this`. Las Arrow Functions (=>) NO crean su propio contexto, heredando el exterior (Window/undefined). Jamás deberías usarlas como métodos puros de objetos."
  },
  {
   "level": 19,
   "type": "puzzle",
   "title": "Mutación Inmutable",
   "subtitle": "NIVEL 19 - LEYENDA",
   "desc": "Clona profundamente un objeto destructurándolo y editándolo al vuelo.",
   "template": "const a = { x: 1, y: 2 };\nconst b = { {h1}{h2}, y: 99 };\n// b.y es 99 sin alterar 'a'",
   "holes": {
    "h1": "...",
    "h2": "a"
   },
   "tools": [
    "...",
    "*",
    "a",
    "object",
    "clone",
    "super"
   ]
  },
  {
   "level": 20,
   "type": "puzzle",
   "title": "Dios del DOM (Boss Mítico)",
   "subtitle": "NIVEL 20 - DIOS DE LA WEB",
   "desc": "Destruye la lentitud insertando un Fragmento para evitar miles de reflows visuales.",
   "template": "const frac = document.{h1}();\nfor(let i=0; i<100; i++) {\n    let p = document.createElement('p');\n    frac.{h2}(p);\n}\ndocument.body.{h2}({h3});",
   "holes": {
    "h1": "createDocumentFragment",
    "h2": "append",
    "h3": "frac"
   },
   "tools": [
    "createDocumentFragment",
    "Fragment",
    "append",
    "attach",
    "frac",
    "div"
   ]
  }
 ],
 "python": [
  {
   "level": 1,
   "type": "bug_hunter",
   "title": "Hola, Error.",
   "subtitle": "NIVEL 1 - PRINCIPIANTE",
   "desc": "Bienvenido a tu primer desafío. Analiza el bloque de código abajo. Haz CLIC en la línea que tiene el error de sintaxis.",
   "codeLines": [
    "def bienvenida():",
    "    mensage = 'Hola Academia'",
    "    print(mensaje"
   ],
   "solution": 2,
   "solutionExpl": "¡Faltó cerrar el paréntesis! La función `print()` requiere llevar sus argumentos encerrados entre `( )`."
  },
  {
   "level": 2,
   "type": "puzzle",
   "title": "Iniciando Variables",
   "subtitle": "NIVEL 2 - BÁSICO",
   "desc": "Has clic en los huecos y selecciona el comando correcto de la derecha para definir e imprimir tu edad.",
   "template": "nombre = 'Estudiante'\n{h1} = 22\n\n{h2}('Hola, mi edad es:', {h3})",
   "holes": {
    "h1": "edad",
    "h2": "print",
    "h3": "edad"
   },
   "tools": [
    "nombre",
    "print",
    "edad",
    "display",
    "input",
    "return"
   ]
  },
  {
   "level": 3,
   "type": "bug_hunter",
   "title": "Indentación Traicionera",
   "subtitle": "NIVEL 3 - INTERMEDIO",
   "desc": "En Python, los espacios son ley. Haz clic en la línea que rompa la estructura condicional.",
   "codeLines": [
    "def verificar_acceso(usuario):",
    "    if usuario == 'admin':",
    "    print('Acceso concedido')",
    "    else:",
    "        print('Acceso denegado')"
   ],
   "solution": 2,
   "solutionExpl": "IndentationError. La línea `print('Acceso concedido')` DEBE tener sangría porque pertenece al bloque del `if`."
  },
  {
   "level": 4,
   "type": "puzzle",
   "title": "El Constructor Cíclico",
   "subtitle": "NIVEL 4 - AVANZADO",
   "desc": "Construye un bucle `for` que imprima los números pares del 0 al 10.",
   "template": "for i {h1} {h2}(11):\n    if {h3} % 2 == 0:\n        {h4}(i)",
   "holes": {
    "h1": "in",
    "h2": "range",
    "h3": "i",
    "h4": "print"
   },
   "tools": [
    "while",
    "for",
    "in",
    "range",
    "i",
    "10",
    "print",
    "if"
   ]
  },
  {
   "level": 5,
   "type": "puzzle",
   "title": "Colecciones Lógicas",
   "subtitle": "NIVEL 5 - INTERMEDIO",
   "desc": "Añade un nuevo elemento a la lista usando los comandos adecuados.",
   "template": "arsenal = [{h1}, 'katana']\narsenal.{h2}('shuriken')\nprint(arsenal)",
   "holes": {
    "h1": "'kunai'",
    "h2": "append"
   },
   "tools": [
    "'kunai'",
    "append",
    "add",
    "push",
    "insert",
    "+"
   ]
  },
  {
   "level": 6,
   "type": "bug_hunter",
   "title": "El Bucle Infinito",
   "subtitle": "NIVEL 6 - INTERMEDIO",
   "desc": "Este bucle causará que tu servidor explote. Identifica la línea del problema.",
   "codeLines": [
    "contador = 0",
    "while contador < 5:",
    "    print('Disparando averías...')",
    "    contador * 1",
    "print('Fin de programa')"
   ],
   "solution": 3,
   "solutionExpl": "Error de Lógica. `contador * 1` nunca altera el valor. Debía ser `contador += 1`."
  },
  {
   "level": 7,
   "type": "puzzle",
   "title": "Diccionarios de Poder",
   "subtitle": "NIVEL 7 - INTERMEDIO",
   "desc": "Recupera e imprime la llave de 'ataque' del diccionario.",
   "template": "stats = {'vida': 100, 'ataque': 50}\n{h1}(stats[{h2}])",
   "holes": {
    "h1": "print",
    "h2": "'ataque'"
   },
   "tools": [
    "print",
    "echo",
    "ataque",
    "'ataque'",
    "stats"
   ]
  },
  {
   "level": 8,
   "type": "bug_hunter",
   "title": "Claves Perdidas",
   "subtitle": "NIVEL 8 - INTERMEDIO",
   "desc": "Encuentra el error de sintaxis en este diccionario.",
   "codeLines": [
    "usuario = {",
    "    'id': 418,",
    "    'alias' = 'Zafkiel',",
    "    'online': True",
    "}"
   ],
   "solution": 2,
   "solutionExpl": "SyntaxError. Los diccionarios usan DOS PUNTOS (:), nunca signo de igualdad (=)."
  },
  {
   "level": 9,
   "type": "puzzle",
   "title": "Manejo de Errores",
   "subtitle": "NIVEL 9 - AVANZADO",
   "desc": "Evita que la división por cero explote la pantalla.",
   "template": "try:\n    x = 10 / 0\n{h1} {h2}:\n    print('¡División por cero mitigada!')",
   "holes": {
    "h1": "except",
    "h2": "ZeroDivisionError"
   },
   "tools": [
    "catch",
    "except",
    "error",
    "ZeroDivisionError",
    "Exception",
    "finally"
   ]
  },
  {
   "level": 10,
   "type": "bug_hunter",
   "title": "Inmutabilidad Letal",
   "subtitle": "NIVEL 10 - AVANZADO",
   "desc": "Hay un objeto que castiga a quien intente alterar su pureza.",
   "codeLines": [
    "coordenadas = (10, 20)",
    "print('Moviendo objetivo...')",
    "coordenadas[0] = 15",
    "print(coordenadas)"
   ],
   "solution": 2,
   "solutionExpl": "TypeError. Las tuplas son INMUTABLES. No puedes reasignar `coordenadas[0]`."
  },
  {
   "level": 11,
   "type": "puzzle",
   "title": "List Comprehension",
   "subtitle": "NIVEL 11 - AVANZADO",
   "desc": "Crea una lista de cuadrados de forma compacta.",
   "template": "cuadrados = [x*{h1} {h2} x in {h3}(5)]",
   "holes": {
    "h1": "x",
    "h2": "for",
    "h3": "range"
   },
   "tools": [
    "x",
    "2",
    "for",
    "while",
    "in",
    "range"
   ]
  },
  {
   "level": 12,
   "type": "bug_hunter",
   "title": "Guerra de Alcances",
   "subtitle": "NIVEL 12 - AVANZADO",
   "desc": "Esta función fracasará al intentar modificar una variable global.",
   "codeLines": [
    "municion = 10",
    "def disparar():",
    "    municion -= 1",
    "    print(municion)",
    "disparar()"
   ],
   "solution": 2,
   "solutionExpl": "UnboundLocalError. Sin `global municion` no puedes modificar la variable."
  },
  {
   "level": 13,
   "type": "puzzle",
   "title": "Génesis Estructural",
   "subtitle": "NIVEL 13 - EXPERTO",
   "desc": "Inicializa el constructor de la clase Arquitecto.",
   "template": "class Arquitecto:\n    def {h1}(self, nombre):\n        {h2}.nombre = nombre\n\ncreador = {h3}('Steven')",
   "holes": {
    "h1": "__init__",
    "h2": "self",
    "h3": "Arquitecto"
   },
   "tools": [
    "__init__",
    "init",
    "self",
    "this",
    "Arquitecto",
    "new"
   ]
  },
  {
   "level": 14,
   "type": "bug_hunter",
   "title": "El Fantasma del Yo",
   "subtitle": "NIVEL 14 - EXPERTO",
   "desc": "A esta clase le falta el alma de su método.",
   "codeLines": [
    "class Soldado Oscuro:",
    "    def __init__(self, hp):",
    "        self.hp = hp",
    "    def recibir_dano(cantidad):",
    "        self.hp -= cantidad"
   ],
   "solution": 3,
   "solutionExpl": "TypeError. Todo método DEBE recibir `self` como primer parámetro."
  },
  {
   "level": 15,
   "type": "puzzle",
   "title": "Sombra Efímera",
   "subtitle": "NIVEL 15 - EXPERTO",
   "desc": "Crea una función lambda para multiplicar argumentos.",
   "template": "ataque_doble = {h1} x, y: x {h2} y\nprint(ataque_doble(5, 4))",
   "holes": {
    "h1": "lambda",
    "h2": "*"
   },
   "tools": [
    "def",
    "lambda",
    "*",
    "x",
    "=>",
    "returns"
   ]
  },
  {
   "level": 16,
   "type": "bug_hunter",
   "title": "Tráfico de Bibliotecas",
   "subtitle": "NIVEL 16 - MAGISTER",
   "desc": "Una declaración de import está corrupta.",
   "codeLines": [
    "import math as m",
    "import os",
    "include random",
    "print(m.pi)"
   ],
   "solution": 2,
   "solutionExpl": "SyntaxError. En Python usamos `import modulo`, no `include`."
  },
  {
   "level": 17,
   "type": "output",
   "title": "Transmutación Masiva",
   "subtitle": "NIVEL 17 - MAGISTER",
   "desc": "Analiza el código y predice qué imprimirá la función map() con lambda.",
   "code": "nums = [1, 2, 3]\ndobles = list(map(lambda x: x*2, nums))\nprint(dobles)",
   "options": [
    "[2, 4, 6]",
    "[1, 2, 3]",
    "[1, 4, 9]",
    "Error"
   ],
   "solution": 0,
   "solutionExpl": "map() aplica la función lambda a cada elemento. lambda x: x*2 duplica cada valor. [1,2,3] → [2,4,6]"
  },
  {
   "level": 18,
   "type": "bug_hunter",
   "title": "Maldición Caída",
   "subtitle": "NIVEL 18 - LEYENDA",
   "desc": "El escudo decorador yace inútil en el suelo.",
   "codeLines": [
    "def escudo(func):",
    "    def wrapper():",
    "        print('Escudo activado')",
    "        return func()",
    "    return wrapper",
    "escudo",
    "def atacar():",
    "    print('¡Atacando!')"
   ],
   "solution": 5,
   "solutionExpl": "Error. Para envolver la función, usa `@escudo` sobre `def atacar():`."
  },
  {
   "level": 19,
   "type": "puzzle",
   "title": "Energías Generatrices",
   "subtitle": "NIVEL 19 - LEYENDA",
   "desc": "Produce un generador de flujo infinito.",
   "template": "def energia():\n    e = 1\n    while True:\n        {h1} e\n        e += 1",
   "holes": {
    "h1": "yield"
   },
   "tools": [
    "return",
    "yield",
    "break",
    "continue",
    "sys"
   ]
  },
  {
   "level": 20,
   "type": "puzzle",
   "title": "Rey de Arcadia",
   "subtitle": "NIVEL 20 - DIOS DE PYTHON",
   "desc": "Combina invocación del sistema y comprensión de listas.",
   "template": "from sys {h1} exit\n\ndatos = [1, 2, 3]\nresultado = sum([n {h2} n {h3} n in {h4}])\nif resultado > 0:\n    {h5}('Desafío superado.')",
   "holes": {
    "h1": "import",
    "h2": "*",
    "h3": "for",
    "h4": "datos",
    "h5": "exit"
   },
   "tools": [
    "import",
    "include",
    "*",
    "for",
    "in",
    "datos",
    "exit",
    "return"
   ]
  }
 ],
 "ruby": [
  {
   "level": 1,
   "type": "bug_hunter",
   "title": "Primer Tajo",
   "subtitle": "NIVEL 1 - PRINCIPIANTE",
   "desc": "El shuriken está atascado. Corrige el comando de impresión en Ruby.",
   "codeLines": [
    "def saludo",
    "    pritn 'Hola Ninja'",
    "end"
   ],
   "solution": 1,
   "solutionExpl": "Typo fatal. En Ruby usamos `puts` o `print` para imprimir en consola."
  },
  {
   "level": 2,
   "type": "puzzle",
   "title": "Acero Variable",
   "subtitle": "NIVEL 2 - BÁSICO",
   "desc": "Forja tus primeras variables e imprímelas usando interpolación de cadena Ruby.",
   "template": "arma = 'Katana'\ndano = 50\n{h1} \"Usando #{{{h2}}} con daño #{{{h3}}}\"",
   "holes": {
    "h1": "puts",
    "h2": "arma",
    "h3": "dano"
   },
   "tools": [
    "puts",
    "arma",
    "print",
    "dano",
    "$arma"
   ]
  },
  {
   "level": 3,
   "type": "bug_hunter",
   "title": "Trampas Condicionales",
   "subtitle": "NIVEL 3 - INTERMEDIO",
   "desc": "Encuentra el fallo lógico de este control de flujo.",
   "codeLines": [
    "if ki > 100",
    "  puts 'Aura máxima'",
    "else if ki > 50",
    "  puts 'Aura media'",
    "end"
   ],
   "solution": 2,
   "solutionExpl": "Sintaxis Inválida. En Ruby, no usamos `else if`, la estructura correcta debe ser `elsif`."
  },
  {
   "level": 4,
   "type": "puzzle",
   "title": "Senderos Iterativos",
   "subtitle": "NIVEL 4 - INTERMEDIO",
   "desc": "Ejecuta un ciclo que salude exactamente 5 veces estilo Ruby.",
   "template": "5.{h1} do |{h2}|\n  puts \"Saludo número #{{h3}}\"\n{h4}",
   "holes": {
    "h1": "times",
    "h2": "i",
    "h3": "i",
    "h4": "end"
   },
   "tools": [
    "times",
    "for",
    "i",
    "number",
    "end",
    "done"
   ]
  },
  {
   "level": 5,
   "type": "output",
   "title": "Referencia Ausente",
   "subtitle": "NIVEL 5 - INTERMEDIO",
   "desc": "¿Qué imprime en pantalla este método de Ruby cuando se llama sin paréntesis?",
   "code": "def afilar\n  return 'Filo al 100%'\nend\nputs afilar",
   "options": [
    "Error de sintaxis",
    "Filo al 100%",
    "Inconsistencia por paréntesis",
    "nil"
   ],
   "solution": 1,
   "solutionExpl": "En Ruby, los paréntesis son opcionales al llamar métodos. Ruby imprime la última expresión retornada: `Filo al 100%` sin comillas."
  },
  {
   "level": 6,
   "type": "puzzle",
   "title": "Estrellas Ninja",
   "subtitle": "NIVEL 6 - INTERMEDIO",
   "desc": "Almacena tipos de ataque en un Array Ruby y agrega uno al final con el operador shovel.",
   "template": "ataques = ['tajo', 'corte']\nataques {h1} 'puñalada'\nputs ataques",
   "holes": {
    "h1": "<<"
   },
   "tools": [
    "<<",
    "push",
    "append",
    "+=",
    "insert"
   ]
  },
  {
   "level": 7,
   "type": "bug_hunter",
   "title": "Mapeo Oscuro",
   "subtitle": "NIVEL 7 - AVANZADO",
   "desc": "Este código intenta duplicar el daño en el Array, pero está rompiendo.",
   "codeLines": [
    "daños = [10, 20, 30]",
    "daños.map! do daño",
    "  daño * 2",
    "end"
   ],
   "solution": 1,
   "solutionExpl": "Los bloques en Ruby (do..end) reciben los argumentos encerrados entre tuberías (pipes). Debe decir `do |daño|` en la línea 2."
  },
  {
   "level": 8,
   "type": "puzzle",
   "title": "Almas Vinculadas",
   "subtitle": "NIVEL 8 - AVANZADO",
   "desc": "Rescata el valor del símbolo usado como llave en este Hash.",
   "template": "estatus = { {h1} => 100, :mana => 50 }\nputs estatus[{h2}]",
   "holes": {
    "h1": ":vida",
    "h2": ":vida"
   },
   "tools": [
    ":vida",
    "'vida'",
    "vida",
    "key",
    ":mana"
   ]
  },
  {
   "level": 9,
   "type": "output",
   "title": "Nula Presencia",
   "subtitle": "NIVEL 9 - AVANZADO",
   "desc": "¿Qué imprime el clásico operador pipe-igual ||= en este escenario?",
   "code": "chakra = nil\nchakra ||= 100\nchakra ||= 500\nputs chakra",
   "options": [
    "nil",
    "100",
    "500",
    "100500"
   ],
   "solution": 1,
   "solutionExpl": "El operador `||=` asigna el valor SÓLO si la variable actual es `nil` o `false`. Como ya se asignó a 100, el segundo ignorará el 500."
  },
  {
   "level": 10,
   "type": "bug_hunter",
   "title": "Instancias Mortales",
   "subtitle": "NIVEL 10 - AVANZADO",
   "desc": "Esta clase no puede definir variables de su propio estado base.",
   "codeLines": [
    "class Shinobi",
    "  def initialize(clan)",
    "    #clan = clan",
    "  end",
    "end"
   ],
   "solution": 2,
   "solutionExpl": "Variable Temporal. En Ruby `clan` morirá al terminar el método. Necesitas `var de instancia`, es decir `@clan = clan`."
  },
  {
   "level": 11,
   "type": "puzzle",
   "title": "Estatua Espejo",
   "subtitle": "NIVEL 11 - AVANZADO",
   "desc": "Convierte este método de instancia en un método de Clase global.",
   "template": "class Dojo\n  def {h1}.abrir\n    puts 'Dojo listo'\n  end\nend\n{h2}.abrir",
   "holes": {
    "h1": "self",
    "h2": "Dojo"
   },
   "tools": [
    "self",
    "this",
    "super",
    "Dojo",
    "class"
   ]
  },
  {
   "level": 12,
   "type": "output",
   "title": "Último Aliento",
   "subtitle": "NIVEL 12 - AVANZADO",
   "desc": "¿Qué imprime este método? Ruby retorna la última expresión de forma implícita.",
   "code": "def evaluar_daño\n  golpe = 50 + 20\n  veneno = 10\nend\nputs evaluar_daño",
   "options": [
    "70",
    "10",
    "nil",
    "Error"
   ],
   "solution": 1,
   "solutionExpl": "Retorno Implícito. Ruby siempre retorna automáticamente el valor de la ÚLTIMA expresión evaluada. En este caso es `veneno = 10`, por ende imprime 10."
  },
  {
   "level": 13,
   "type": "puzzle",
   "title": "Llamado del Vacío",
   "subtitle": "NIVEL 13 - EXPERTO",
   "desc": "Cede la ejecución hacia el Bloque inyectado.",
   "template": "def emboscada\n  puts 'Saltando...'\n  {h1}\nend\n\nemboscada { {h2} 'Ataque!' }",
   "holes": {
    "h1": "yield",
    "h2": "puts"
   },
   "tools": [
    "yield",
    "call",
    "block",
    "puts",
    "return"
   ]
  },
  {
   "level": 14,
   "type": "bug_hunter",
   "title": "Secreto Privado",
   "subtitle": "NIVEL 14 - EXPERTO",
   "desc": "Este Ninja está exponiendo sus técnicas equivocadamente.",
   "codeLines": [
    "class Ninja",
    "  def secreto",
    "    'Bomba humo'",
    "  private",
    "  end",
    "end"
   ],
   "solution": 3,
   "solutionExpl": "Sintaxis Fatal. `private` no puede ser utilizado DENTRO de la definición de un método. Va suelto en el cuerpo de la Clase."
  },
  {
   "level": 15,
   "type": "puzzle",
   "title": "Accesos Prohibidos",
   "subtitle": "NIVEL 15 - EXPERTO",
   "desc": "Utiliza la macro mágica para otorgar permisos de LECTURA y ESCRITURA automáticos.",
   "template": "class Guerrero\n  {h1} {h2}\n  def initialize\n    @ki = 100\n  end\nend",
   "holes": {
    "h1": "attr_accessor",
    "h2": ":ki"
   },
   "tools": [
    "attr_accessor",
    "attr_reader",
    "attr_writer",
    ":ki",
    "ki_prop"
   ]
  },
  {
   "level": 16,
   "type": "output",
   "title": "Gemas en Cadena",
   "subtitle": "NIVEL 16 - MAGISTER",
   "desc": "¿Cuál es el resultado de encadenar estos métodos sobre un string?",
   "code": "frase = \"El silencio\"\nres = frase.split.map(&:length).reduce(:+)\nputs res",
   "options": [
    "11",
    "Error de Sintaxis",
    "10",
    "['El','silencio']"
   ],
   "solution": 2,
   "solutionExpl": "Split: ['El', 'silencio'] => .map(&:length): [2, 8] => .reduce(:+): 2+8 = 10. La respuesta es 10."
  },
  {
   "level": 17,
   "type": "bug_hunter",
   "title": "Carga Genética",
   "subtitle": "NIVEL 17 - MAGISTER",
   "desc": "Falla el intento de heredar la fortaleza del Padre.",
   "codeLines": [
    "class Maestro",
    "  def base",
    "    100",
    "end",
    "class Aprendiz > Maestro",
    "end"
   ],
   "solution": 4,
   "solutionExpl": "Operador Incorrecto. La herencia de clases en Ruby se define con el comparador de menor: `class Aprendiz < Maestro`."
  },
  {
   "level": 18,
   "type": "puzzle",
   "title": "El Procedimiento",
   "subtitle": "NIVEL 18 - LEYENDA",
   "desc": "Instancia un bloque de código reusable tipo Proc y actívalo.",
   "template": "bomba = {h1}.{h2} { puts 'BOOM' }\nbomba.{h3}",
   "holes": {
    "h1": "Proc",
    "h2": "new",
    "h3": "call"
   },
   "tools": [
    "Proc",
    "lambda",
    "new",
    "init",
    "call",
    "run"
   ]
  },
  {
   "level": 19,
   "type": "output",
   "title": "Asimilación (Mixins)",
   "subtitle": "NIVEL 19 - LEYENDA",
   "desc": "¿Qué método sobreescrito prevalece durante el mixin de un Módulo?",
   "code": "module ArteOscuro\n  def poder; 'sombra'; end\nend\nclass Sacerdote\n  include ArteOscuro\n  def poder; 'luz'; end\nend\nputs Sacerdote.new.poder",
   "options": [
    "sombra",
    "luz",
    "Error de colisión",
    "Ambos"
   ],
   "solution": 1,
   "solutionExpl": "Jerarquía de resolución. A pesar del `include`, el método originario de la clase misma (Sacerdote) siempre tiene preeminencia inicial sobre el módulo."
  },
  {
   "level": 20,
   "type": "puzzle",
   "title": "Dios del Rubí",
   "subtitle": "NIVEL 20 - DIOS NINJA",
   "desc": "Atrapa cualquier posible fallo ejecutando un bloque seguro estilo Try/Catch.",
   "template": "{h1}\n  ataque_arriesgado()\n{h2} StandardError => e\n  puts \"Fallo: #{{h3}}\"\n{h4}",
   "holes": {
    "h1": "begin",
    "h2": "rescue",
    "h3": "e.message",
    "h4": "end"
   },
   "tools": [
    "try",
    "catch",
    "begin",
    "rescue",
    "e.message",
    "end"
   ]
  }
 ],
 "db": [
  {
   "level": 1,
   "type": "puzzle",
   "title": "El Selector SQL",
   "subtitle": "NIVEL 1 - SQL BASICO",
   "desc": "Obtén TODOS los registros de la tabla usuarios.",
   "template": "{h1} {h2}\n{h3} usuarios;",
   "holes": {
    "h1": "SELECT",
    "h2": "*",
    "h3": "FROM"
   },
   "tools": [
    "SELECT",
    "*",
    "FROM",
    "WHERE",
    "ALL",
    "GET"
   ]
  },
  {
   "level": 2,
   "type": "output",
   "title": "El Mundo NoSQL",
   "subtitle": "NIVEL 2 - FIREBASE",
   "desc": "¿Cuál es la jerarquía base de datos en Firestore (Firebase)?",
   "code": "// Firestore almacena datos en formato similar a JSON\n// en lugar de tablas y filas.",
   "options": [
    "Tablas y Filas",
    "Colecciones y Documentos",
    "Claves y Valores",
    "Bases y Tablas"
   ],
   "solution": 1,
   "solutionExpl": "En Firestore los datos se agrupan en Colecciones (equivalente a Tablas), que contienen Documentos (equivalente a Filas/Registros)."
  },
  {
   "level": 3,
   "type": "bug_hunter",
   "title": "El Filtro Roto",
   "subtitle": "NIVEL 3 - SQL",
   "desc": "Identifica el error en esta consulta SQL al filtrar los mayores de edad.",
   "codeLines": [
    "SELECT nombre, edad",
    "FROM estudiantes",
    "WERE edad >= 18;"
   ],
   "solution": 2,
   "solutionExpl": "La cláusula correcta es `WHERE`, no `WERE`. Estos errores de tipeo son los más comunes."
  },
  {
   "level": 4,
   "type": "puzzle",
   "title": "El Filtro Firestore",
   "subtitle": "NIVEL 4 - FIREBASE",
   "desc": "Filtra usuarios mayores de 18 años en Firestore.",
   "template": "const q = query(\n  collection(db, 'usuarios'),\n  {h1}('edad', '{h2}', 18)\n);",
   "holes": {
    "h1": "where",
    "h2": ">="
   },
   "tools": [
    "where",
    ">=",
    "==",
    "filter",
    "get"
   ]
  },
  {
   "level": 5,
   "type": "puzzle",
   "title": "El Ordenador SQL",
   "subtitle": "NIVEL 5 - SQL",
   "desc": "Ordena los resultados de mayor a menor puntuación.",
   "template": "SELECT jugador, puntos\nFROM ranking\n{h1} puntos {h2};",
   "holes": {
    "h1": "ORDER BY",
    "h2": "DESC"
   },
   "tools": [
    "ORDER BY",
    "SORT",
    "DESC",
    "ASC",
    "GROUP BY",
    "BY"
   ]
  },
  {
   "level": 6,
   "type": "puzzle",
   "title": "El Ordenador de Nubes",
   "subtitle": "NIVEL 6 - FIREBASE",
   "desc": "Ordena los documentos de Firestore por fecha de forma descendente.",
   "template": "query(\n  collection(db, 'posts'),\n  {h1}('fecha', '{h2}')\n);",
   "holes": {
    "h1": "orderBy",
    "h2": "desc"
   },
   "tools": [
    "orderBy",
    "desc",
    "asc",
    "sort",
    "where"
   ]
  },
  {
   "level": 7,
   "type": "output",
   "title": "Identidad Secreta",
   "subtitle": "NIVEL 7 - FIREBASE",
   "desc": "¿Cómo obtienes el ID único de un documento al leer de Firestore?",
   "code": "const querySnapshot = await getDocs(q);\nquerySnapshot.forEach((doc) => {\n  console.log( ___ );\n});",
   "options": [
    "doc.id",
    "doc.data().id",
    "doc.key",
    "doc.uid"
   ],
   "solution": 0,
   "solutionExpl": "En Firestore, `doc.id` contiene el identificador del documento, mientras que `doc.data()` contiene los campos guardados."
  },
  {
   "level": 8,
   "type": "bug_hunter",
   "title": "Alias Fantasma",
   "subtitle": "NIVEL 8 - SQL",
   "desc": "Este alias de columna está generando un error de sintaxis en SQL.",
   "codeLines": [
    "SELECT nombre AS nombre_usuario,",
    "       salario AS sueldo,",
    "       edad AS",
    "FROM empleados;"
   ],
   "solution": 2,
   "solutionExpl": "El alias `AS` requiere un nombre después de él. La línea 3 tiene `edad AS` sin especificar el nombre del alias."
  },
  {
   "level": 9,
   "type": "puzzle",
   "title": "El Contador",
   "subtitle": "NIVEL 9 - SQL",
   "desc": "Cuenta cuántos productos existen en la tabla (SQL).",
   "template": "SELECT {h1}({h2}) {h3} total_productos\nFROM productos;",
   "holes": {
    "h1": "COUNT",
    "h2": "*",
    "h3": "AS"
   },
   "tools": [
    "COUNT",
    "SUM",
    "*",
    "AS",
    "TOTAL",
    "LEN"
   ]
  },
  {
   "level": 10,
   "type": "output",
   "title": "Conteo Eficiente",
   "subtitle": "NIVEL 10 - FIREBASE",
   "desc": "¿Cómo debes contar el total de documentos en una colección en Firestore de forma barata?",
   "code": "// Quieres saber cuántos usuarios tienes.",
   "options": [
    "Descargar todos con getDocs y hacer arreglo.length",
    "getDocs() y contar uno a uno",
    "Usar getCountFromServer()",
    "Tener un contador manual en Realtime"
   ],
   "solution": 2,
   "solutionExpl": "`getCountFromServer()` permite a Firebase devolverte solo el conteo sin descargar los documentos enteros, ahorrando costos ($)."
  },
  {
   "level": 11,
   "type": "puzzle",
   "title": "Relación SQL",
   "subtitle": "NIVEL 11 - SQL",
   "desc": "Une dos tablas SQL por su llave foranea (INNER JOIN).",
   "template": "SELECT c.nombre, p.producto\nFROM clientes c\n{h1} {h2} pedidos p\n{h3} c.id = p.cliente_id;",
   "holes": {
    "h1": "INNER",
    "h2": "JOIN",
    "h3": "ON"
   },
   "tools": [
    "INNER",
    "JOIN",
    "ON",
    "WHERE",
    "LEFT",
    "WITH"
   ]
  },
  {
   "level": 12,
   "type": "puzzle",
   "title": "Subcolecciones",
   "subtitle": "NIVEL 12 - FIREBASE",
   "desc": "Accede a la subcolección 'pedidos' de un usuario específico en Firestore.",
   "template": "const userRef = doc(db, 'usuarios', 'user123');\nconst ordersRef = {h1}({h2}, 'pedidos');",
   "holes": {
    "h1": "collection",
    "h2": "userRef"
   },
   "tools": [
    "collection",
    "doc",
    "userRef",
    "db",
    "sub"
   ]
  },
  {
   "level": 13,
   "type": "bug_hunter",
   "title": "SQL Maldito",
   "subtitle": "NIVEL 13 - SQL",
   "desc": "Esta inserción SQL fallará porque los valores no coinciden con las columnas.",
   "codeLines": [
    "INSERT INTO productos (nombre, precio, stock)",
    "VALUES ('Monitor', 299.99, 50, 'Electronico');"
   ],
   "solution": 1,
   "solutionExpl": "Los VALUES superan a las columnas declaradas (4 vs 3). SQL lanzará error de conteo de columnas."
  },
  {
   "level": 14,
   "type": "puzzle",
   "title": "Añadiendo a las Nubes",
   "subtitle": "NIVEL 14 - FIREBASE",
   "desc": "Crea un nuevo documento en Firestore con un ID generado automáticamente.",
   "template": "await {h1}(\n  collection(db, 'productos'),\n  { nombre: 'Monitor', {h2}: 300 }\n);",
   "holes": {
    "h1": "addDoc",
    "h2": "precio"
   },
   "tools": [
    "addDoc",
    "setDoc",
    "precio",
    "updateDoc"
   ]
  },
  {
   "level": 15,
   "type": "output",
   "title": "Añadir vs. Establecer",
   "subtitle": "NIVEL 15 - FIREBASE",
   "desc": "¿Cuál es la diferencia entre addDoc y setDoc en Firestore?",
   "code": "addDoc(collection(db, 'users'), { name: 'Ana' })\n// VS\nsetDoc(doc(db, 'users', 'u1'), { name: 'Ana' })",
   "options": [
    "Ninguna, hacen lo mismo",
    "addDoc genera el ID automáticamente, setDoc requiere que tú le des el ID",
    "setDoc borra la colección",
    "addDoc no funciona en Web"
   ],
   "solution": 1,
   "solutionExpl": "`addDoc` se usa en una collection para que firebase genere el ID aleatorio. `setDoc` se usa en un doc(db, '...', 'id') para definir ese ID manualmente."
  },
  {
   "level": 16,
   "type": "puzzle",
   "title": "Actualización a Medida",
   "subtitle": "NIVEL 16 - FIREBASE",
   "desc": "Actualiza solo el campo 'precio' de un documento existente en Firestore.",
   "template": "const productoRef = doc(db, 'productos', 'prod1');\nawait {h1}(productoRef, {\n  {h2}: 350\n});",
   "holes": {
    "h1": "updateDoc",
    "h2": "precio"
   },
   "tools": [
    "updateDoc",
    "setDoc",
    "addDoc",
    "precio",
    "price"
   ]
  },
  {
   "level": 17,
   "type": "bug_hunter",
   "title": "Destrucción SQL",
   "subtitle": "NIVEL 17 - SQL",
   "desc": "Este UPDATE actualiza por error a TODA la base de datos.",
   "codeLines": [
    "UPDATE empleados",
    "SET salario = salario * 1.5",
    "SLECT * FROM empleados;"
   ],
   "solution": 2,
   "solutionExpl": "FALTA EL WHERE. Un UPDATE sin WHERE actualizará todas las filas. Aparte, la línea 3 tiene un error fatal 'SLECT'."
  },
  {
   "level": 18,
   "type": "puzzle",
   "title": "Borrado en la Nube",
   "subtitle": "NIVEL 18 - FIREBASE",
   "desc": "Elimina un documento específico de la colección 'usuarios' de Firestore.",
   "template": "const userRef = doc(db, 'usuarios', 'user99');\nawait {h1}({h2});",
   "holes": {
    "h1": "deleteDoc",
    "h2": "userRef"
   },
   "tools": [
    "deleteDoc",
    "removeDoc",
    "userRef",
    "erase"
   ]
  },
  {
   "level": 19,
   "type": "output",
   "title": "Escuchar el Tiempo",
   "subtitle": "NIVEL 19 - FIREBASE",
   "desc": "¿Cómo escuchas cambios en tiempo real en una colección en Firestore?",
   "code": "const q = query(collection(db, 'chats'));",
   "options": [
    "Usar setInterval",
    "Usar onSnapshot(q, (snapshot) => {...})",
    "Usar getDocs de forma recursiva",
    "Firestore no tiene modo en tiempo real"
   ],
   "solution": 1,
   "solutionExpl": "`onSnapshot` es la función clave de Firestore para recibir notificaciones automáticas cada vez que cambian los datos (Nuevos, Modificados, Eliminados)."
  },
  {
   "level": 20,
   "type": "output",
   "title": "SQL vs NoSQL",
   "subtitle": "NIVEL 20 - ARQUITECTO",
   "desc": "¿Cuándo es mejor usar una base de datos NoSQL como Firestore en lugar de SQL?",
   "code": "/* SQL: Relacional (Tablas unidas por IDs, Estructura Rígida)\nNoSQL: Documentos (JSON jerárquico, Esquema Flexible) */",
   "options": [
    "Siempre, SQL está obsoleto",
    "Si los datos son altamente relacionales y fijos (Ej: Contabilidad)",
    "Cuando necesitas esquemas flexibles y rápida iteración o tiempo real",
    "Incluso para datos financieros complejos como bancos"
   ],
   "solution": 2,
   "solutionExpl": "NoSQL brilla donde necesitas flexibilidad de esquema, alta escalabilidad horizontal y características como tiempo real. Para datos financieros o altamentente relacionales y estrictos (bancos, inventarios cerrados), SQL sigue siendo el rey."
  }
 ]
};
