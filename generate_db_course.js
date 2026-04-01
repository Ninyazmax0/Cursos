const fs = require('fs');

const pythonCoursePath = './python_course.html';
const dbCoursePath = './database_course.html';

// Leer el template
let content = fs.readFileSync(pythonCoursePath, 'utf8');

// 1. Cambiar Title y Nombres
content = content.replace(/<title>Python - Status Code 418<\/title>/g, '<title>Base de Datos (SQL) - Status Code 418</title>');
content = content.replace(/class="level-icon-wrapper".*?<\/div>/g, '<div class="level-icon-wrapper bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white"><i data-lucide="database" class="w-6 h-6"></i></div>'); 
content = content.replace(/Nivel 1: Conceptos Básicos/g, 'Nivel 1: Qué es una Base de Datos');
content = content.replace(/Python Course/g, 'Database Course');
content = content.replace(/Curso de Python/g, 'Curso de Base de Datos');
content = content.replace(/const COURSE_ID = 'python';/g, "const COURSE_ID = 'database';");
content = content.replace(/language: 'python'/g, "language: 'sql'"); 
content = content.replace(/language-python/g, "language-sql"); 
content = content.replace(/runPythonCode/g, "runSqlCode"); 

const dbCourseData = [
    {
        title: "Nivel 1: ¿Qué es una Base de Datos?",
        lesson: [
            {
                title: "Tablas, Filas y Columnas",
                dialogo: "<p>Una base de datos es una colección estructurada de información. En las bases de datos relacionales, usamos <strong>tablas</strong>.</p><p>Las tablas tienen <strong>columnas</strong> (atributos como 'Nombre', 'Edad') y <strong>filas</strong> (cada registro individual). Imagina una hoja de cálculo gigante.</p>",
                codigo: "-- Ejemplo de tabla\n/*\nTabla: Usuarios\nID | Nombre | Edad\n1  | Ana    | 24\n2  | Luis   | 30\n*/",
                tourSteps: [
                    { text: "Aquí se define la estructura en columnas (ID, Nombre, Edad).", line: 4 },
                    { text: "Y estas son las filas, cada fila es un usuario.", line: 5 }
                ]
            },
            {
                title: "Tipos de Datos",
                dialogo: "<p>Para cada columna, indicamos qué tipo de información va a almacenar (texto, números enteros, fechas...). Los más comunes son VARCHAR (texto) e INT (números enteros).</p>",
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué estructura se asemeja a una hoja de cálculo en SQL?", options: ["Array", "Tabla", "JSON", "Función"], answer: "Tabla" },
            { type: "multiple-choice", question: "¿Qué representa una fila en una tabla de base de datos?", options: ["Un registro único", "Un atributo (columna)", "Un comando SQL", "Una base de datos"], answer: "Un registro único" },
            { type: "multiple-choice", question: "¿Qué tipo usarías para guardar una edad (ej. 24)?", options: ["VARCHAR", "INT", "DATE", "BOOLEAN"], answer: "INT" },
            { type: "multiple-choice", question: "¿Qué representa una columna?", options: ["Un conjunto de registros", "Un atributo", "Una tabla relacional", "Las configuraciones"], answer: "Un atributo" },
            { type: "multiple-choice", question: "¿Qué es una base de datos?", options: ["Un archivo", "Información no estructurada", "Una colección estructurada de información", "Un programa"], answer: "Una colección estructurada de información" },
            { type: "multiple-choice", question: "¿Para qué sirve VARCHAR?", options: ["Números", "Fechas", "Cadenas de texto variables", "Booleanos"], answer: "Cadenas de texto variables" },
            { type: "multiple-choice", question: "En un registro de 'Luis', '30 años', ¿qué es '30'?", options: ["Columna", "Dato de fila", "Tabla", "Variable"], answer: "Dato de fila" },
            { type: "multiple-choice", question: "Las tablas se dividen en:", options: ["Filas y columnas", "Arrays y objetos", "Textos y enteros", "Clases e instancias"], answer: "Filas y columnas" },
            { type: "multiple-choice", question: "¿A qué denominamos 'registro'?", options: ["A una fila de datos", "A un tipo de dato", "A una columna", "A una actualización"], answer: "A una fila de datos" },
            { type: "multiple-choice", question: "Para un email de usuario, ¿qué tipo es recomendado?", options: ["INT", "VARCHAR", "DATETIME", "BIT"], answer: "VARCHAR" }
        ]
    },
    {
        title: "Nivel 2: SELECT y FROM",
        lesson: [
            {
                title: "Introducción a SELECT",
                dialogo: "<p>El comando <code>SELECT</code> extrae datos. Con <code>FROM</code> indicas la tabla. Para todas las columnas usa <code>*</code>.</p>",
                codigo: "SELECT * FROM usuarios;\nSELECT nombre, edad FROM usuarios;",
                tourSteps: [
                    { text: "Selecciona todas (*) las columnas de 'usuarios'.", line: 1 },
                    { text: "Aquí traes columnas específicas separadas por comas.", line: 2 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué comando se usa para leer datos?", options: ["GET", "READ", "SELECT", "PULL"], answer: "SELECT" },
            { type: "multiple-choice", question: "¿Qué hace '*' en un SELECT?", options: ["Multiplica", "Todas las columnas", "Borra todo", "Error"], answer: "Todas las columnas" },
            { type: "multiple-choice", question: "¿Con qué indicas la tabla objetivo?", options: ["TABLE", "WHERE", "SELECT", "FROM"], answer: "FROM" },
            { type: "multiple-choice", question: "Sentencia correcta:", options: ["FROM usuarios SELECT *;", "SELECT * IN usuarios;", "SELECT usuarios FROM *;", "SELECT * FROM usuarios;"], answer: "SELECT * FROM usuarios;" },
            { type: "multiple-choice", question: "Para seleccionar solo 'nombre':", options: ["SELECT nombre FROM usuarios;", "SELECT * nombre FROM usuarios;", "GET nombre FROM usuarios;", "FROM usuarios SELECT nombre;"], answer: "SELECT nombre FROM usuarios;" },
            { type: "multiple-choice", question: "¿Qué devuelve 'SELECT *'?", options: ["Primera fila", "Todas las columnas", "Todas las columnas de todas las filas", "Solo tablas"], answer: "Todas las columnas de todas las filas" },
            { type: "multiple-choice", question: "Los comandos SQL terminan con:", options: [",", ".", ";", ":"], answer: ";" },
            { type: "multiple-choice", question: "¿Por qué se llama 'Consulta' (query)?", options: ["Es pregunta a la BD", "Es temporal", "Cambia la BD", "Es lenta"], answer: "Es pregunta a la BD" },
            { type: "multiple-choice", question: "¿Importan mayúsculas/minúsculas en SQL?", options: ["Sí mucho", "Generalmente no", "Dan timeout", "Börran datos"], answer: "Generalmente no" },
            { type: "multiple-choice", question: "¿Puedes pedir más de una columna?", options: ["No, solo una", "Sí, separadas por espacios", "Sí, separadas por comas", "No, debes usar *"], answer: "Sí, separadas por comas" }
        ]
    },
    {
        title: "Nivel 3: Filtrando con WHERE",
        lesson: [
            {
                title: "Condicionales en SQL",
                dialogo: "<p><code>WHERE</code> filtra el número de filas retornadas basadas en una condición.</p>",
                codigo: "SELECT * FROM usuarios WHERE edad > 18;\nSELECT nombre FROM usuarios WHERE pais = 'Mexico';",
                tourSteps: [
                    { text: "Devuelve registros con edad mayor a 18.", line: 1 },
                    { text: "Se usan comillas simples para strings SQL.", line: 2 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué filtra registros?", options: ["FILTER", "WHERE", "HAVING", "LIMIT"], answer: "WHERE" },
            { type: "multiple-choice", question: "¿Qué operadores son válidos en WHERE?", options: ["+, -, *", "=, <, >, !=", "&&, ||", "add, rem"], answer: "=, <, >, !=" },
            { type: "multiple-choice", question: "¿Cómo limitar textos ('strings')?", options: ["Comillas dobles", "Guiones", "Comillas simples", "Sin nada"], answer: "Comillas simples" },
            { type: "multiple-choice", question: "¿Qué retorna 'SELECT * FROM usuarios WHERE edad=20;'?", options: ["Todos", "Usuarios con edad 20", "20 usuarios", "Error"], answer: "Usuarios con edad 20" },
            { type: "multiple-choice", question: "¿Aplicar WHERE en columnas no seleccionadas?", options: ["No", "Sí", "Solo números", "Solo textos"], answer: "Sí" },
            { type: "multiple-choice", question: "¿Qué hace 'WHERE nombre != \"Ana\"'?", options: ["Solo Ana", "Excluye a Ana", "Borra a Ana", "Toda la tabla"], answer: "Excluye a Ana" },
            { type: "multiple-choice", question: "¿Dónde se pone WHERE?", options: ["Antes de SELECT", "Después de FROM", "Al final", "Sin orden"], answer: "Después de FROM" },
            { type: "multiple-choice", question: "Si olvido WHERE, ¿Qué sucede?", options: ["Borra todo", "Da error", "Se devuelven todas las filas", "Una fila"], answer: "Se devuelven todas las filas" },
            { type: "multiple-choice", question: "¿Variables booleanas?", options: ["True/False o 1/0", "No", "Ints", "Textos"], answer: "True/False o 1/0" },
            { type: "multiple-choice", question: "El operador '=' se usa para...", options: ["Asignar valor", "Validar igualdad", "Borrar", "Avanzar fila"], answer: "Validar igualdad" }
        ]
    },
    {
        title: "Nivel 4: Ordenando Resultados: ORDER BY",
        lesson: [
            {
                title: "El operador ORDER BY",
                dialogo: "<p><code>ORDER BY</code> ordena los resultados. Puede ser Ascendente (ASC) o Descendente (DESC).</p>",
                codigo: "SELECT * FROM productos ORDER BY precio ASC;\nSELECT nombre FROM empleados ORDER BY edad DESC;",
                tourSteps: [
                    { text: "Ordena de menor a mayor precio.", line: 1 },
                    { text: "Ordena de mayor a menor edad.", line: 2 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Para qué sirve ORDER BY?", options: ["Insertar ordenado", "Ordenar resultado (output)", "Borrar", "Indexación"], answer: "Ordenar resultado (output)" },
            { type: "multiple-choice", question: "¿Valor predeterminado si omites ASC o DESC?", options: ["ASC", "DESC", "Aleatorio", "Error"], answer: "ASC" },
            { type: "multiple-choice", question: "¿Qué significa DESC?", options: ["Descendiente (Z a A)", "Descripción", "Descarte", "Desconectado"], answer: "Descendiente (Z a A)" },
            { type: "multiple-choice", question: "¿Ordenar por más de una columna?", options: ["Sí, separadas por comas", "No", "Solo números", "Solo texto"], answer: "Sí, separadas por comas" },
            { type: "multiple-choice", question: "¿Dónde colocar ORDER BY?", options: ["Antes de WHERE", "Antes de SELECT", "Después de WHERE", "En vez de FROM"], answer: "Después de WHERE" },
            { type: "multiple-choice", question: "Si ordenas un VARCHAR, ¿cómo lo hace?", options: ["Por longitud", "Alfabéticamente", "Numéricamente", "No se puede"], answer: "Alfabéticamente" },
            { type: "multiple-choice", question: "Query válida:", options: ["ORDER BY edad SELECT *", "SELECT * FROM users ORDER edad", "SELECT * FROM users ORDER BY edad DESC", "SELECT ORDER BY edad FROM users"], answer: "SELECT * FROM users ORDER BY edad DESC" },
            { type: "multiple-choice", question: "Si filas tienen el mismo valor ordenado...", options: ["Motor elige la posición", "Falla la tabla", "Desaparece una", "Suma los valores"], answer: "Motor elige la posición" },
            { type: "multiple-choice", question: "¿ORDER BY altera los datos en la tabla (disco)?", options: ["Sí permanentemente", "No, solo el resultado entregado", "A veces", "Solo en MySQL"], answer: "No, solo el resultado entregado" },
            { type: "multiple-choice", question: "¿Cuál viene antes en ASC?", options: ["Z", "A", "Da igual", "Depende la versión"], answer: "A" }
        ]
    },
    {
        title: "Nivel 5: Modificando la BD - INSERT INTO",
        lesson: [
            {
                title: "Creando nuevos registros",
                dialogo: "<p><code>INSERT INTO</code> inserta nuevos datos. Se especifica tabla, campos y sus <code>VALUES</code>.</p>",
                codigo: "INSERT INTO usuarios (nombre, edad)\nVALUES ('Kurumi', 25);\n\nINSERT INTO productos (nombre) VALUES ('Reloj');",
                tourSteps: [
                    { text: "Defines las columnas a llenar.", line: 1 },
                    { text: "Otorgas los valores, en el mismo orden.", line: 2 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué hace INSERT INTO?", options: ["Borra datos", "Escribe nuevos registros en la tabla", "Cambia estructuras", "Consulta datos"], answer: "Escribe nuevos registros en la tabla" },
            { type: "multiple-choice", question: "¿Palabra clave previa a los valores?", options: ["ENTRIES", "DATA", "VALUES", "FIELDS"], answer: "VALUES" },
            { type: "multiple-choice", question: "Si insertas sin definir columnas (INSERT INTO tabla VALUES...):", options: ["Error asegurado", "Debes proveer valor para TODAS las columnas", "Las ignora", "Funciona normal"], answer: "Debes proveer valor para TODAS las columnas" },
            { type: "multiple-choice", question: "¿Uso correcto para textos sql?", options: ["Sin comillas", "Comillas dobles", "Comillas simples", "Puntos"], answer: "Comillas simples" },
            { type: "multiple-choice", question: "¿Qué pasa si falta indicar una columna no requerida (nullable)?", options: ["Falla", "Se llena con NULL o default", "Aleatorio", "Rompe BD"], answer: "Se llena con NULL o default" },
            { type: "multiple-choice", question: "¿Insertar multiples filas?", options: ["No, solo una", "Solo GUI", "Sí, con múltiples paréntesis en VALUES", "Solo API"], answer: "Sí, con múltiples paréntesis en VALUES" },
            { type: "multiple-choice", question: "¿Cómo referimos comunmente a un ID propio autogenerado?", options: ["Auto-increments o Identity", "Auto-ID", "Magic Key", "UUID Fix"], answer: "Auto-increments o Identity" },
            { type: "multiple-choice", question: "¿Indicar id en INSERT si es autoincremental?", options: ["Obligatorio", "No, el motor lo asigna solo", "A veces", "Genera error"], answer: "No, el motor lo asigna solo" },
            { type: "multiple-choice", question: "Sentencia válida:", options: ["INSERT INTO p (nom) VALUES ('a')", "INSERT p VALUES nom 'a'", "ADD TO p nom IS 'a'", "INSERT p = a"], answer: "INSERT INTO p (nom) VALUES ('a')" },
            { type: "multiple-choice", question: "¿VALUES puede tener más elementos que columnas definidas?", options: ["Sí", "No, debe coincidir número y tipo", "Solo si sobran", "Técnicamente sí"], answer: "No, debe coincidir número y tipo" }
        ]
    }
];

// Comentar por ahora los niveles del 6 al 20 para hacer un mockup ràpido
for (let i = 6; i <= 20; i++) {
    dbCourseData.push({
        title: "Nivel " + i + ": Tema Base de Datos " + i,
        lesson: [{
            title: "Lección " + i,
            dialogo: "<p>Contenido reservado para futuros niveles de SQL, como JOIN, UPDATE, DELETE o Funciones Agrupadas.</p>",
            codigo: "SELECT * FROM info_" + i + ";\n",
            tourSteps: [{text:"Analizamos la consulta SQL", line: 1}]
        }],
        quiz: Array(10).fill({ type: "multiple-choice", question: "Pregunta temporal", options: ["1","2","3","4"], answer: "1" })
    });
}

// Reemplazar courseData
const codeSplit = content.split('const courseData = [');
if (codeSplit.length > 1) {
    const afterOpenBracket = codeSplit[1];
    const endBracketIndex = afterOpenBracket.indexOf('];\n');
    let afterArray = "";
    if (endBracketIndex !== -1) {
         afterArray = afterOpenBracket.substring(endBracketIndex + 3);
    } else {
         const regexEnd = /\];\s*\/\/ ===/m;
         const match = afterOpenBracket.match(regexEnd);
         if(match) {
             afterArray = afterOpenBracket.substring(match.index + match[0].length);
         } else {
             // asumiendo find the end bracket the hard way...
             // It's huge, I'll just use regex over the whole file string for courseData
         }
    }
}

content = content.replace(/const courseData = \[\s*\{[\s\S]*?\}\s*\];/m, 'const courseData = ' + JSON.stringify(dbCourseData, null, 4) + ';');

fs.writeFileSync(dbCoursePath, content);
console.log('Database done');

