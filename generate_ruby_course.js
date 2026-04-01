const fs = require('fs');

const pythonCoursePath = './python_course.html';
const rubyCoursePath = './ruby_course.html';

// Leer el template
let content = fs.readFileSync(pythonCoursePath, 'utf8');

content = content.replace(/<title>Python - Status Code 418<\/title>/g, '<title>Ruby - Status Code 418</title>');
content = content.replace(/class="level-icon-wrapper".*?<\/div>/g, '<div class="level-icon-wrapper bg-red-500/20 text-red-500 group-hover:bg-red-500 group-hover:text-white"><i data-lucide="gem" class="w-6 h-6"></i></div>'); 
content = content.replace(/Nivel 1: Conceptos Básicos/g, 'Nivel 1: Conceptos Básicos Ruby');
content = content.replace(/Python Course/g, 'Ruby Course');
content = content.replace(/Curso de Python/g, 'Curso de Ruby');
content = content.replace(/const COURSE_ID = 'python';/g, "const COURSE_ID = 'ruby';");
content = content.replace(/language: 'python'/g, "language: 'ruby'"); 
content = content.replace(/language-python/g, "language-ruby"); 

const rubyCourseData = [
    {
        title: "Nivel 1: Bienvenido a Ruby",
        lesson: [
            {
                title: "Imprimiendo en Consola",
                dialogo: "<p>Ruby es un lenguaje dinámico enfocado en la simplicidad y la productividad. Su sintaxis es elegante y natural.</p><p>Para mostrar información usamos <code>puts</code> (put string).</p>",
                codigo: "puts \"¡Hola, Mundo!\"\nputs \"Bienvenido a Ruby.\"",
                tourSteps: [
                    { text: "puts sirve para mostrar texto por consola, añadiendo un salto de línea al final.", line: 1 }
                ]
            },
            {
                title: "Variables en Ruby",
                dialogo: "<p>En Ruby no necesitas declarar el tipo. ¡Simplemente le das un nombre y la igualas!</p>",
                codigo: "nombre = \"Steven\"\nedad = 16\n\nputs \"Hola #{nombre}, tienes #{edad} años!\"",
                tourSteps: [
                    { text: "Variables locales empiezan con minúscula.", line: 1 },
                    { text: "Usa #{variable} dentro de comillas dobles para concatenar cadenas de texto fácilmente.", line: 4 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué comando sirve para imprimir texto en consola?", options: ["print", "log", "puts", "echo"], answer: "puts" },
            { type: "multiple-choice", question: "¿Qué significa puts?", options: ["put syntax", "push to string", "put string", "print utility stream"], answer: "put string" },
            { type: "multiple-choice", question: "¿Cómo se llama una variable al vuelo?", options: ["var nombre = 'Steven'", "let nombre = 'Steven'", "nombre = 'Steven'", "$nombre = 'Steven'"], answer: "nombre = 'Steven'" },
            { type: "multiple-choice", question: "¿Qué pasa si uso puts dos veces seguidas?", options: ["Da error", "Lo imprime todo seguido", "Hace salto de línea al terminar de imprimir cada uno", "Sobrescribe la línea"], answer: "Hace salto de línea al terminar de imprimir cada uno" },
            { type: "multiple-choice", question: "¿Cómo concatenar usando interpolación?", options: ["'Hola ' + nombre", "f'Hola {nombre}'", "\"Hola #{nombre}\"", "`Hola ${nombre}`"], answer: "\"Hola #{nombre}\"" },
            { type: "multiple-choice", question: "¿Se puede interpolar variables en comillas simples ('') ?", options: ["Sí", "No", "Solo si son numbers", "A veces"], answer: "No" },
            { type: "multiple-choice", question: "¿En qué está enfocado Ruby?", options: ["Velocidad extrema de máquina", "Simplicidad y productividad", "Desarrollo de videojuegos AAA", "Apps Moviles Nativas"], answer: "Simplicidad y productividad" },
            { type: "multiple-choice", question: "¿Hace falta declarar tipos como INT edad?", options: ["Sí siempre", "Solo si es string", "No, ruby es dinámico", "Da error si no lo haces"], answer: "No, ruby es dinámico" },
            { type: "multiple-choice", question: "¿Cómo se llaman las variables en formato de texto normal?", options: ["Snake Case (ej: mi_variable)", "Camel Case (ej: miVariable)", "Pascal Case", "Kebab Case"], answer: "Snake Case (ej: mi_variable)" },
            { type: "multiple-choice", question: "¿Quién creó Ruby?", options: ["Guido van Rossum", "Yukihiro Matsumoto (Matz)", "Brendan Eich", "Linus Torvalds"], answer: "Yukihiro Matsumoto (Matz)" }
        ]
    },
    {
        title: "Nivel 2: Tipos de Datos y Conversiones",
        lesson: [
            {
                title: "Tipos de Datos",
                dialogo: "<p>Ruby tiene strings (textos), integers (enteros), floats (decimales), booleanos y un tipo especial: <code>nil</code>.</p><p><code>nil</code> representa la ausencia de un valor, la nada misma.</p>",
                codigo: "entero = 10\ndecimal = 3.14\nes_verdad = true\nnada = nil",
                tourSteps: [
                    { text: "Un objeto Float", line: 2 },
                    { text: "La palabra reservada para vacío o falsey", line: 4 }
                ]
            },
            {
                title: "Conversiones",
                dialogo: "<p>Para convertir tipos se usa <code>to_i</code> (entero), <code>to_f</code> (float) o <code>to_s</code> (string).</p>",
                codigo: "texto = \"100\"\nnumero = texto.to_i\n\nputs numero + 50",
                tourSteps: [
                    { text: "Convertimos un string numérico a entero real para poder sumarlo.", line: 2 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Cuál es el valor que representa la nada en Ruby?", options: ["null", "None", "undefined", "nil"], answer: "nil" },
            { type: "multiple-choice", question: "¿Qué hace to_i?", options: ["A Texto", "A Entero (Integer)", "A Float", "A Booleano"], answer: "A Entero (Integer)" },
            { type: "multiple-choice", question: "¿Qué hace to_s?", options: ["A Float", "A Set", "A Boolean", "A String (Texto)"], answer: "A String (Texto)" },
            { type: "multiple-choice", question: "¿El método correcto para obtener un float de '10.5'?", options: ["to_float", "to_f", "float()", "parseF()"], answer: "to_f" },
            { type: "multiple-choice", question: "¿Pueden sumarse '10' (string) y 10 (int)?", options: ["Sí, da 20", "Sí, da '1010'", "No, da TypeError", "Sí, da 10"], answer: "No, da TypeError" },
            { type: "multiple-choice", question: "¿Qué booleano es falso en Ruby?", options: ["0", "\"\"", "false y nil", "Cualquier texto vacio"], answer: "false y nil" },
            { type: "multiple-choice", question: "¿0 (cero) es verdadero o falso en el condicional de Ruby?", options: ["Verdadero", "Falso", "Tira error", "Nil"], answer: "Verdadero" },
            { type: "multiple-choice", question: "Si haces 'hola'.to_i, ¿qué devuelve?", options: ["Error", "nil", "0", "NaN"], answer: "0" },
            { type: "multiple-choice", question: "¿Ruby considera 'nil' un objeto?", options: ["No, es ausencia", "Sí, es el objeto NilClass", "Depende el SO", "Es una función"], answer: "Sí, es el objeto NilClass" },
            { type: "multiple-choice", question: "¿Qué significa ser un lenguaje 'Altamente Orientado a Objetos'?", options: ["Todo (hasta el nil o los números) es un objeto con métodos", "Que se usa class", "Tiene herencias", "Que no hay arrays"], answer: "Todo (hasta el nil o los números) es un objeto con métodos" }
        ]
    },
    {
        title: "Nivel 3: Operadores",
        lesson: [
            {
                title: "Matemáticas Básicas",
                dialogo: "<p>Ruby soporta todos los operadores. Lo interesante es que en Ruby <strong>10 / 3 = 3</strong> (división decimal entera), para decimales precisas que uno de ellos sea decimal: <strong>10.0 / 3</strong>.</p>",
                codigo: "suma = 5 + 5\nmodulo = 10 % 3\n\nputs \"Modulo de 10 y 3 es #{modulo}\"",
                tourSteps: [
                    { text: "% devuelve el resto de la división.", line: 2 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué devuelve 10 / 4?", options: ["2.5", "2", "Error", "3"], answer: "2" },
            { type: "multiple-choice", question: "¿Cómo logras obtener 2.5 de 10 y 4?", options: ["10 // 4", "10 / 4.0", "div(10,4)", "float(10/4)"], answer: "10 / 4.0" },
            { type: "multiple-choice", question: "¿Qué hace %?", options: ["Porcentaje", "Resto (Módulo)", "División especial", "Exponente"], answer: "Resto (Módulo)" },
            { type: "multiple-choice", question: "¿Cómo se hace exponente en Ruby?", options: ["^", "**", "power()", "exp()"], answer: "**" },
            { type: "multiple-choice", question: "¿Operadores comparativos?", options: ["==, >, <, >=", "===, +, -", "equals, same", "and, or"], answer: "==, >, <, >=" },
            { type: "multiple-choice", question: "¿Qué es '10' == 10 en Ruby?", options: ["true", "false", "Error", "0"], answer: "false" },
            { type: "multiple-choice", question: "¿Funciona += ?", options: ["Sí, incrementa y asigna", "No", "Solo con texto", "A veces"], answer: "Sí, incrementa y asigna" },
            { type: "multiple-choice", question: "¿Qué devuelve 15 % 4?", options: ["3", "4", "0", "15"], answer: "3" },
            { type: "multiple-choice", question: "¿Se puede multiplicar strings? (ej. 'a' * 3)", options: ["No", "Sí, da 'aaa'", "Da 3", "Sí, da 'a3'"], answer: "Sí, da 'aaa'" },
            { type: "multiple-choice", question: "El operador != significa:", options: ["Igual a", "No igual a (diferente)", "Factorial", "Error"], answer: "No igual a (diferente)" }
        ]
    },
    {
        title: "Nivel 4: Condicionales (if, unless)",
        lesson: [
            {
                title: "Tomando decisiones",
                dialogo: "<p>El bloque <code>if / elsif / else</code> se cierra siempre con <code>end</code>.</p><p>Ruby además tiene el elegante <code>unless</code>, que es exactamente un 'si no es cierto'.</p>",
                codigo: "edad = 20\n\nif edad >= 18\n  puts \"Mayor de edad\"\nelsif edad == 17\n  puts \"Casi mayor\"\nelse\n  puts \"Menor\"\nend\n\nunless edad < 18\n  puts \"Puedes entrar (verificado con unless)\"\nend",
                tourSteps: [
                    { text: "Como usar un if estándar", line: 3 },
                    { text: "Unless es lo mismo que 'if not', se lee más humano.", line: 11 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Con qué se sierra un bloque condicional en ruby?", options: ["}", "end", "done", "fi"], answer: "end" },
            { type: "multiple-choice", question: "¿Qué es elsif?", options: ["Una falla sintáctica", "La versión de else if de ruby", "El else final", "Una librería"], answer: "La versión de else if de ruby" },
            { type: "multiple-choice", question: "¿Qué palabra clave es opuesta a if?", options: ["!if", "false", "unless", "except"], answer: "unless" },
            { type: "multiple-choice", question: "unless x > 5 significa...", options: ["Solo si x es mayor", "Si x NO es mayor a 5", "Que x = 5", "Repite hasta 5"], answer: "Si x NO es mayor a 5" },
            { type: "multiple-choice", question: "¿Se puede colocar la condicional al final? (ej. puts 'Hola' if cierto)", options: ["Nunca", "Sí, condicionales en línea", "Solo el unless", "Con plugin"], answer: "Sí, condicionales en línea" },
            { type: "multiple-choice", question: "Si edad = 10; if edad, ¿qué pasa?", options: ["Falso", "Verdadero", "Nil", "Error"], answer: "Verdadero" },
            { type: "multiple-choice", question: "¿Hace falta parentesis () en las condiciones de Ruby?", options: ["Sí, siempre", "Son obligatorios en unless", "Son opcionales y raros", "Solo con números"], answer: "Son opcionales y raros" },
            { type: "multiple-choice", question: "Operador ternario en ruby:", options: ["[cond] ?? a : b", "condicion ? verdad : falso", "if() do()", "Ninguno"], answer: "condicion ? verdad : falso" },
            { type: "multiple-choice", question: "¿Ruby tiene switch?", options: ["Se usa case / when", "Switch estandar de C", "Solo ifs múltiples", "No"], answer: "Se usa case / when" },
            { type: "multiple-choice", question: "En un case, cada bloque va precedido por:", options: ["case", "when", "if", "el"], answer: "when" }
        ]
    },
    {
        title: "Nivel 5: Arrays e Iteradores (each)",
        lesson: [
            {
                title: "Listas de elementos",
                dialogo: "<p>Un Array es una colección de elementos. ¡El método rey de Ruby no es <code>for</code>, es <code>each</code>!</p>",
                codigo: "frutas = [\"Manzana\", \"Pera\", \"Uva\"]\n\nfrutas.each do |fruta|\n  puts \"Me encanta la #{fruta}\"\nend\n\nfrutas.push(\"Fresa\")",
                tourSteps: [
                    { text: "Declaramos un Array con corchetes.", line: 1 },
                    { text: "El iterador .each repite el código por cada elemento.", line: 3 },
                    { text: "|fruta| es la variable de bloque que toma el valor en turno.", line: 3 },
                    { text: "Añadimos al final.", line: 7 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Cómo se define un array?", options: ["List()", "[]", "{}", "<>"], answer: "[]" },
            { type: "multiple-choice", question: "¿Qué método se usa mayoritariamente para iterar?", options: ["for", "while", "loop", "each"], answer: "each" },
            { type: "multiple-choice", question: "¿Dónde se declara la variable que contiene el elemento actual de each?", options: ["(var)", "|var|", "$var", "var="], answer: "|var|" },
            { type: "multiple-choice", question: "¿Qué hace push?", options: ["Saca el último elemento", "Agrega al inicio", "Agrega al final", "Borra todo"], answer: "Agrega al final" },
            { type: "multiple-choice", question: "Conocer el tamaño de un array:", options: ["size()", "length", "Ambos funcionan", "Ninguno"], answer: "Ambos funcionan" },
            { type: "multiple-choice", question: "¿El índice 0 existe?", options: ["No, inician en 1", "Sí, es el primer elemento", "Es el último", "Es la longitud"], answer: "Sí, es el primer elemento" },
            { type: "multiple-choice", question: "¿Qué pasa si pides index -1?", options: ["Error", "Te da el último elemento", "Te da nil", "Falla silencioso"], answer: "Te da el último elemento" },
            { type: "multiple-choice", question: "¿Pueden tener distintos tipos de datos?", options: ["No", "Sí (string e int juntos)", "Solo si declaras el tipo", "Con plugins"], answer: "Sí (string e int juntos)" },
            { type: "multiple-choice", question: "¿Cómo sacar el primer elemento de la lista y acortarla?", options: ["pop", "shift", "unshift", "push"], answer: "shift" },
            { type: "multiple-choice", question: "¿Cómo se cierra un bloque 'do'?", options: ["}", "end", "Cierre manual", ")"], answer: "end" }
        ]
    }
];

// Comentar por ahora los niveles del 6 al 20 para hacer un mockup ràpido
for (let i = 6; i <= 20; i++) {
    rubyCourseData.push({
        title: "Nivel " + i + ": Tema Ruby " + i,
        lesson: [{
            title: "Lección " + i,
            dialogo: "<p>Contenido reservado para futuros niveles como Hashes, Clases o Rails.</p>",
            codigo: "puts \"Nivel #{"+ i +"}\"\n",
            tourSteps: [{text:"Código de nivel", line: 1}]
        }],
        quiz: Array(10).fill({ type: "multiple-choice", question: "Pregunta temporal", options: ["1","2","3","4"], answer: "1" })
    });
}

const codeSplit = content.split('const courseData = [');
if (codeSplit.length > 1) {
    // We already know it splits successfully
}

content = content.replace(/const courseData = \[\s*\{[\s\S]*?\}\s*\];/m, 'const courseData = ' + JSON.stringify(rubyCourseData, null, 4) + ';');


fs.writeFileSync(rubyCoursePath, content);
console.log('Ruby done');

