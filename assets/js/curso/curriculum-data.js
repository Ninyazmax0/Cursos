/* Contenido completo de los 20 niveles extraido de python_course.html */
export const LEGACY_COURSE_DATA = [

    { // Nivel 1
        title: "Conceptos Básicos: Nuestro Primer Día",
        lesson: [
            {
                title: "Bienvenido a Python",
                dialogo: `<p>Antes de que escribas siquiera tu primera línea de código, necesitas entender qué es programar realmente.</p>
                <p>Básicamente, es darle instrucciones precisas a una computadora. Son veloces, pero carecen de iniciativa. En Python, guardamos datos en la memoria usando espacios etiquetados que llamamos <strong>Variables</strong>.</p>`
            },
            {
                title: "Variables: Tu Espacio en Memoria",
                dialogo: `<p>A la derecha verás tu primer fragmento de código. Todo código de Python se lee de arriba hacia abajo, y las sentencias para guardar información se leen de derecha a izquierda.</p>`,
                codigo: "nivel = 1\n" +
                        "nombre = \"Steven\"\n" +
                        "print(nombre)",
                tourSteps: [
                    { text: "En esta línea hemos creado una Variable. Piensa en ella como una caja en la memoria nombrada como <code>nivel</code>. El símbolo <code>=</code> no es igualdad matemática aquí, significa <strong>ASIGNACIÓN</strong> (guardar adentro).", line: 1 },
                    { text: "Aquí estamos guardando un texto (String). Es vital que todo texto vaya siempre entre comillas <code>\"\"</code>. Si lo olvidas, Python creerá que intentas llamar a otra variable con ese nombre y fallará.", line: 2 },
                    { text: "<code>print()</code> es la función básica para mostrar resultados en pantalla. Al poner <code>nombre</code> ahí dentro libre de comillas, mostrará su valor contenido: 'Steven'.", line: 3 }
                ]
            },
            {
                title: "La Mutabilidad de las Variables",
                dialogo: `<p>¿Por qué crees que los llamaron 'variables'? ¡Porque pueden mutar (cambiar su valor) permanentemente durante la ejecución del programa!</p>
                <p>Los datos antiguos se borran y reemplazan en el segundo exacto en que asignas un nuevo valor a la misma variable.</p>`,
                codigo: "poder = 1\n" +
                        "poder = 5000\n" +
                        "print(poder)",
                diagrama: {
                    antes: { etiqueta: "Antes:", codigo: "poder = 1" },
                    despues: { etiqueta: "Después de reasignar:", codigo: "poder = 5000" }
                },
                clave: "Una variable puede tomar diferentes valores a lo largo del programa.",
                tourSteps: [
                    { text: "Inicias tu variable <code>poder</code> con un valor temporal de 1.", line: 1 },
                    { text: "Después decides sobrescribirla. Python descarta el número 1 inicial y guarda el 5000 definitivo.", line: 2 },
                    { text: "La consola revelará entonces el último valor almacenado.", line: 3 }
                ]
            },
            {
                title: "Interactuando con el Operador",
                dialogo: `<p>Hasta ahora hemos asignado variables nosotros mismos escribiéndolas fijas (Hardcodeadas) en el script.</p>
                <p>Pero el código de verdad solicita mucha información a los usuarios en tiempo real. Para hacer que la terminal se detenga y escuche al usuario, usamos una función llamada <code>input()</code>.</p>`
            },
            {
                title: "Ingresando información con input()",
                dialogo: `<p>Con esto, el programa detendrá totalmente su avance hasta que el usuario decida escribir algo en su teclado.</p>`,
                codigo: "victima = input(\"¿Cuál es tu dulce nombre? \")\n" +
                        "print(\"¡Has caído en mi red, \" + victima + \"!\")",
                tourSteps: [
                    { text: "Con <code>input()</code> la terminal de comandos de Python se <strong>pausará</strong>. Esperará a que el usuario teclee algo y presione ENTER para guardarlo dentro de la variable.", line: 1 },
                    { text: "Aquí usamos la 'Concatenación' mediante el signo <code>+</code>. Al sumar dos textos, Python los une para armar una gran frase.", line: 2 }
                ]
            },
            {
                title: "Importante: El Peligro de input()",
                dialogo: `<p>Acá existe un detalle técnico fundamental con los teclados:</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🔥 ALERTA INMINENTE:</strong>
                    <p class="text-sm">Todo texto o número que ingrese por input() es capturado como puramente Texto crudo (String) y no es posible usarlo para hacer cálculos matemáticos directos. <code>" "</code>.</p>
                </div>`,
                codigo: "edad = input(\"Dime tu edad: \")\n" +
                        "print(edad)",
                tourSteps: [
                    { text: "Si un usuario ingresa que tiene '16' años de edad, Python lo guardará como texto <code>\"16\"</code>. ¡Imposible añadirle un uno matemáticamente! Más adelante aprenderemos como transformar de regreso (Casting) esos textos a números puros de vuelta.", line: 1 }
                ]
            },
            {
                title: "Misión Cumplida (Fin del Nivel 1)",
                dialogo: `<p>¡Felicidades por completar tu Primer Nivel!</p>
                <p>Acabas de asimilar con éxito las bases iniciales lógicas: guardar información en variables, reescribirlas ordenadamente, imprimir su resultado mediante <code>print()</code> e interactuar pidiendo datos básicos con un <code>input()</code> pausante.</p>
                <p>Prueba tu conocimiento en el Quiz Evaluativo que sigue a continuación para poder reclamar la victoria sobre este desafío.</p>`
            }
                ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué significa el signo = en: edad = 20?", options: ["Comparar dos valores", "Guardar 20 dentro de la caja 'edad'", "Hacer una suma", "Declarar un número"], answer: "Guardar 20 dentro de la caja 'edad'" },
            { type: "multiple-choice", question: "¿Qué pasará al ejecutar: print(hola) sin comillas?", options: ["Imprime 'hola'", "Imprime un espacio", "Error: Python busca una variable llamada hola", "No pasa nada"], answer: "Error: Python busca una variable llamada hola" },
            { type: "multiple-choice", question: "¿Cuál es la forma correcta de guardar un número decimal?", options: ["peso = '60.5'", "peso = 60,5", "peso = 60.5", "peso = float('60,5')"], answer: "peso = 60.5" },
            { type: "multiple-choice", question: "Dado: x = 5 / y = x / print(y) ¿Qué imprime?", options: ["x", "y", "5", "Nada"], answer: "5" },
            { type: "multiple-choice", question: "Encuentra el error: print('Hola, ' nombre)", options: ["Falta la coma: print('Hola, ', nombre)", "Falta el punto y coma", "nombre debe ir con comillas", "No hay error"], answer: "Falta la coma: print('Hola, ', nombre)" },
            { type: "multiple-choice", question: "¿De qué tipo es: activo = True?", options: ["Integer", "String", "Float", "Boolean"], answer: "Boolean" },
            { type: "multiple-choice", question: "Dado: color='Rojo' / color='Azul' / print(color). ¿Qué imprime?", options: ["Rojo", "Azul", "Rojo Azul", "Error"], answer: "Azul" },
            { type: "multiple-choice", question: "¿Qué función pausa el programa para que el usuario escriba algo?", options: ["print()", "get()", "input()", "read()"], answer: "input()" },
            { type: "multiple-choice", question: "El usuario escribe 15 en un input(). ¿Qué tipo es ese 15 para Python?", options: ["Integer", "Float", "Boolean", "String"], answer: "String" },
            { type: "multiple-choice", question: "Dado: texto = '10' / print(texto). ¿Puede usarse ese 10 en sumas matemáticas?", options: ["Sí, es un número", "No, es texto con las letras 1 y 0", "Solo si lo imprimís", "Depende de la PC"], answer: "No, es texto con las letras 1 y 0" }
        ]
    },
    { // Nivel 2
        title: "Matemáticas para Máquinas",
        lesson: [
            {
                title: "Haciendo cálculos",
                dialogo: `<p>La función favorita de los procesadores es hacer matemáticas miles de millones de veces por segundo. Para usarla tenemos símbolos claros.</p>
                <p>Antes de calcular nada, dos cosas que nadie te cuenta. La primera: el signo <code>=</code> aquí no significa "es igual a", como en matemáticas. Significa <strong>"guarda esto aquí"</strong>. La segunda: el orden siempre es el mismo. Python resuelve primero todo lo que hay a la <strong>derecha</strong> del <code>=</code>, lo convierte en un solo valor, y solo entonces lo guarda en el nombre de la <strong>izquierda</strong>.</p>
                <p>Esos nombres (<code>a</code>, <code>b</code>, <code>c</code>, <code>d</code>) son etiquetas que eliges tú. Podrías llamarlas <code>suma</code>, <code>resta</code> o <code>resultado</code>: a Python le da igual, pero a quien lea tu código no, así que acostúmbrate a ponerles nombres que digan qué guardan.</p>`,
                codigo: "a = 10 + 5\n" +
                        "b = 10 - 5\n" +
                        "c = 10 * 5\n" +
                        "d = 10 / 5\n" +
                        "print(d)",
                tourSteps: [
                    { text: "Primero calcula <code>10 + 5</code>, que da 15, y lo guarda en la etiqueta <code>a</code>. El <code>=</code> no pregunta si son iguales: guarda el resultado.", line: 1 },
                    { text: "Lo mismo con la resta: calcula <code>10 - 5</code> y guarda 5 en <code>b</code>. Fíjate en que siempre trabaja primero la derecha.", line: 2 },
                    { text: "El asterisco <code>*</code> es la multiplicación. En Python no existe la letra 'x' para multiplicar, siempre es <code>*</code>. Guarda 50 en <code>c</code>.", line: 3 },
                    { text: "La barra <code>/</code> divide, pero con un detalle: <strong>siempre devuelve un número decimal</strong>, aunque la división salga exacta. Por eso <code>d</code> guarda 2.0 y no 2.", line: 4 },
                    { text: "<code>print(d)</code> muestra en la consola lo que hay <strong>dentro</strong> de <code>d</code>, no la letra 'd'. Al ejecutarlo verás <code>2.0</code>, confirmando lo de la línea anterior.", line: 5 }
                ]
            },
            {
                title: "Variables Operando entre Ellas",
                dialogo: "<p>¿Para qué molestarte sumando números tú mismo? El verdadero poder es enseñarle al código a operar las variables complejas de tu juego o tu calculadora.</p>",
                codigo: "balas_pistola = 12\n" +
                        "balas_escopeta = 8\n\n" +
                        "balas_totales = balas_pistola + balas_escopeta\n" +
                        "print(\"Total de munición:\")\n" +
                        "print(balas_totales)",
                tourSteps: [
                    { text: "Definimos dos variables con valores base.", line: 1 },
                    { text: "Python jalará lo que haya dentro de las variables en este momento exacto, las sumará y guardará el total (20) en <code>balas_totales</code>.", line: 4 },
                    { text: "Y finalmente revelamos el resultado de nuestra operación combinada en la consola.", line: 6 }
                ]
            },
            {
                title: "Los 2 Operadores Supremos (// y %)",
                dialogo: `<p>Hay dos operadores en el mundo de la lógica del desarrollo que usarás exhaustivamente, muy usados en videojuegos e inteligencia artificial.</p>
                <ul class="ml-5 mt-2 space-y-2 list-disc">
                    <li><strong>División Entera (//):</strong> Elimina los decimales truncando al entero. Divide y descarta los picos. Ej: <code>10 // 3</code> te arrojará exactamente 3 limpios.</li>
                    <li><strong>El Sobrante de la División "Módulo" (%):</strong> Bastante útil e imprescindible. Esto no divide, te dice "cuántos trozos me SOBRARON de una división perfecta".</li>
                </ul>
                <p><strong>Un súper truco vital:</strong> Para saber si un número es par o impar, siempre haz <code>variable % 2</code>. Si es "0" de sobrante, ¡Tu número es par, está balanceado!</p>`,
                codigo: "sobrante = 10 % 3\nprint(sobrante)",
                tourSteps: [
                    { text: "Si divido 10 manzanas entre 3 amigos, les tocan 3 a cada uno. ¿Cuántas me sobran? Exacto: 1. Ese es el Módulo <code>%</code>.", line: 1 },
                    { text: "Vemos que el output es literalmente el sobrante de la división.", line: 2 }
                ]
            },
            {
                title: "El Problema de Sumar Textos",
                dialogo: `<p>Como te advertimos en el Nivel 1. Sumar a una palabra no tiene sentido matemático, así que Python los concatena pegando palabra a palabra.</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Errores Comunes:</strong>
                    <p class="text-sm">Si intentas sumar texto + un número entero real (<code>"Hola" + 5</code>), Python te mostrará las famosas letras rojas de <strong>TypeError</strong> porque no sabe mezclar abecedario con mates directas.</p>
                </div>`,
                codigo: "numero_falso1 = \"10\"\n" +
                        "numero_falso2 = \"5\"\n" +
                        "print(numero_falso1 + numero_falso2)",
                tourSteps: [
                    { text: "Fíjate en las comillas. Estos son <code>Strings</code>, texto puramente decorativo para Python.", line: 1 },
                    { text: "Al hacer <code>+</code> entre Strings, Python concatena. Así que en vez de 15, nos escupirá un bizarro \"105\".", line: 3 }
                ]
            },
            {
                title: "Casting: Transmutar y forzar variables",
                dialogo: `<p>Pero entonces... ¿cómo hago cálculos si <code>input()</code> siempre pausa y me devuelve Strings? Para esto, ordenaremos un "Cast" (Conversión Forzosa de Dato):</p>
                <ul class="ml-5 mt-2 space-y-2 list-disc">
                    <li><code>int( cajita )</code>: Aplastará un texto como "10", volviéndolo un 10 matemático útil.</li>
                    <li><code>str( cajita )</code>: Transformará el número a texto con comillas, ideal para concatenar.</li>
                </ul>`,
                codigo: "dinero_texto = input(\"Dime cuánto dinero traes: \")\n" + 
                        "dinero_real = int(dinero_texto)\n\n" + 
                        "print(\"Te sumaré 5 extras.\")\n" + 
                        "print(dinero_real + 5)",
                tourSteps: [
                    { text: "El <code>input()</code> detiene todo y recoge el dinero como String.", line: 1 },
                    { text: "Aquí usamos <code>int()</code> para triturar las comillas de ese String y forzarlo a ser un verdadero Integer (enteros).", line: 2 },
                    { text: "¡Ahora la suma sí operará correctamente!", line: 5 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "Dado: x = 4 / y = 2 / print(x * y + 2). ¿Qué imprime?", options: ["16", "10", "12", "6"], answer: "10" },
            { type: "multiple-choice", question: "Dado: a = '5' / b = '5' / print(a + b). ¿Qué imprime?", options: ["10", "Error", "55", "5 5"], answer: "55" },
            { type: "multiple-choice", question: "¿Por qué falla: edad + 1 si edad = input()?", options: ["input devuelve String, no número", "El 1 está mal escrito", "edad no existe", "Falta el +"], answer: "input devuelve String, no número" },
            { type: "multiple-choice", question: "¿Qué símbolo devuelve el SOBRANTE de una división?", options: ["//", "/", "%", "**"], answer: "%" },
            { type: "multiple-choice", question: "Dado: vidas = 3 / vidas = vidas - 1 / print(vidas). ¿Qué imprime?", options: ["3", "-1", "4", "2"], answer: "2" },
            { type: "multiple-choice", question: "¿Cuánto da 14 % 2?", options: ["7", "0", "1", "14"], answer: "0" },
            { type: "multiple-choice", question: "¿Cuánto da 10 // 4?", options: ["2.5", "2", "3", "0.5"], answer: "2" },
            { type: "multiple-choice", question: "¿Cómo arreglas para que sume: x = input() / x + 5?", options: ["x = str(input())", "x = int(input())", "x = input() + 5", "No hace falta nada"], answer: "x = int(input())" },
            { type: "multiple-choice", question: "¿Qué hace str(150)?", options: ["Resta 150", "Convierte 150 al texto '150'", "Convierte texto a número", "Imprime 150"], answer: "Convierte 150 al texto '150'" },
            { type: "multiple-choice", question: "Dado: x = int('2') / print(x * 3). ¿Qué imprime?", options: ["222", "6", "Error", "2"], answer: "6" }
        ]
    },
    { // Nivel 3
        title: "Decisiones de Código (if, else)",
        lesson: [
            {
                title: "¿Cómo piensan los Robots y la IA?",
                dialogo: `<p>¿Cómo hace un videojuego para matarte de un Game Over <strong>sólo</strong> si tus vidas llegan a cero y no antes? ¡Tomando decisiones condicionales!</p>
                <p>Las computadoras evalúan una pregunta (condición): "SI sucede esto... haz mi bloque A. SINO, ignora y haz el B". A esto le llamamos puras sentencias o estructuras de control.</p>`
            },
            {
                title: "Booleans y la Lógica Comparativa",
                dialogo: `<p>Antes de decidir los caminos, Python necesita obligatoriamente comparar las cajas de variables. Las comparaciones devolverán siempre un mágico valor invisible de la nada: un <strong>Booleano</strong> <code>True</code> o un Booleano <code>False</code>.</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Errores Comunes:</strong>
                    <p class="text-sm">Escribir <code>if nivel = 100</code> romperá tu programa en mil pedazos. Recuerda: para guardar datos (<code>=</code>) para comparar y evaluar futuro (<code>==</code>).</p>
                </div>`,
                codigo: "a == b\n" +
                        "a != b\n" +
                        "a > b\n" +
                        "a < b\n" +
                        "a >= b",
                tourSteps: [
                    { text: "¿Es A EXACTAMENTE IGUAL a B? (Doble signo es comparar. Un solo igual (=) guarda valor y dará error en un if).", line: 1 },
                    { text: "¿Es A un rebelde total y DIFERENTE a B?", line: 2 },
                    { text: "¿Es A MAYOR (más inmenso) que B?", line: 3 },
                    { text: "¿Es A MENOR que B?", line: 4 },
                    { text: "¿Es MAYOR o IGUAL al mismo tiempo que B?", line: 5 }
                ]
            },
            {
                title: "Si pasa esto, ataca: if",
                dialogo: `<p>La palabra predeterminada que evalúa es es <code>if</code>. Se traduce como "En caso de que...". Escribes tu sentencia, y necesitas obligatoriamente utilizar <strong>dos puntos</strong> (<code>:</code>) para obligar a Python a preparar motores.</p>`,
                codigo: "lvl = 18\n\n" +
                        "print(\"Verificando acceso a zona vip de juego...\")\n\n" +
                        "if lvl >= 18:\n" +
                        "    print(\"¡Eres nivel suficiente, pasas la muralla!\")\n" +
                        "    print(\"Has desbloqueado las Monturas Magicas.\")",
                tourSteps: [
                    { text: "Tenemos al jugador con nivel exactamente 18.", line: 1 },
                    { text: "La palabra mágica <code>if</code> evalúa nuestra variable. Pregunta: ¿Acaso el nivel de este guerrero es mayor o igual a 18? ¡La respuesta es <code>True</code>! Python avanza y ejecuta lo que sigue adentrándose.", line: 5 },
                    { text: "Gracias a que la condición fue exitosa, esta impresión de la zona VIP correrá normalmente.", line: 6 }
                ]
            },
            {
                title: "Indentación (El abismo de los 4 espacios)",
                dialogo: `<p>Notaste en el ejemplo anterior que las líneas de código que siguen al (<code>:</code>) del <code>if</code>, están "empujadas" a la derecha por 4 espacios? Eso es el alma suprema del lenguaje Python: <strong>la indentación</strong> o Sangría.</p>
                <p>Python no usa llaves <code>{ }</code> ni la palabra <code>end</code> como otros lenguajes. Python sabe que el código pertenece a la rama del IF porque está indentado a la derecha (Tabulador). <strong>Si escribes cosas pegadas totalmente al borde izquierdo, Python sabrá que el ciclo o decisión de ese bloque de código del IF se terminó ahí mismo.</strong></p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">Errores Comunes:</strong>
                    <p class="text-sm">Si tienes 3 espacios arriba y 4 espacios abajo en el siguiente nivel, Python tirará la famosa bala roja del <code>IndentationError</code>.</p>
                </div>`
            },
            {
                title: "Sino, Plan B: else y elif",
                dialogo: `<p>¿Y si tienes 15 años y el if rebotando tu evaluación tira False? El programa no hará nada y bajará aburridamente de largo. Usamos la trampa de rebote: <code>else</code>.</p>`,
                codigo: "clima_actual = \"Nevando\"\n\n" +
                        "if clima_actual == \"Soleado\":\n" +
                        "    print(\"Camiseta.\")\n" +
                        "elif clima_actual == \"Nevando\":\n" +
                        "    print(\"Lleva los mega-abrigos por tu vida.\")\n" +
                        "else:\n" +
                        "    print(\"Solo enciérrate en casa.\")",
                tourSteps: [
                    { text: "Primera evaluación. ¿Hace sol? No. Nos rebota.", line: 3 },
                    { text: "El <code>elif</code> salva el día, nos permite dar una segunda condición condicional si la primera rebotó a falso y se ejecuta en cadena.", line: 5 },
                    { text: "El <code>else</code> corre única y exclusivamente si todas las condiciones anteriores de la cadena fallaron miserablemente y terminaron en <code>False</code>.", line: 7 }
                ]
            }
                ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué devuelve la comparación 5 == 5?", options: ["True", "False", "Error", "5"], answer: "True" },
            { type: "multiple-choice", question: "¿Qué pasa si el if no tiene indentación en el bloque interno?", options: ["Funciona igual", "IndentationError", "Skip automático", "Imprime vacío"], answer: "IndentationError" },
            { type: "multiple-choice", question: "¿Qué significa x != 10?", options: ["x nunca puede ser 10", "Verdadero si x ES diferente a 10", "Asigna x con valor distinto", "Error de sintaxis"], answer: "Verdadero si x ES diferente a 10" },
            { type: "multiple-choice", question: "¿Para qué sirve el else?", options: ["Ejecuta si el if fue True", "Ejecuta si el if fue False", "Compara dos cosas", "Detiene el bucle"], answer: "Ejecuta si el if fue False" },
            { type: "multiple-choice", question: "Dado: color='Azul' / if color=='Azul': print('Mar') / else: print('Tierra'). ¿Qué imprime?", options: ["Tierra", "Mar", "Azul", "Error"], answer: "Mar" },
            { type: "multiple-choice", question: "¿Para qué sirven los dos puntos ':' al final del if?", options: ["Decoración", "Abrir el bloque indentado", "Para restar 2", "Nada en Python"], answer: "Abrir el bloque indentado" },
            { type: "multiple-choice", question: "Encuentra el error: if precio > 100 / print('Caro')", options: ["100 es muy grande", "Indentación incorrecta", "Faltan los ':' al final del if", "precio no es String"], answer: "Faltan los ':' al final del if" },
            { type: "multiple-choice", question: "Dado: x=10 / y=20 / if x>y: print('X') / else: print('Y'). ¿Qué imprime?", options: ["X", "Y", "XY", "Ambos"], answer: "Y" },
            { type: "multiple-choice", question: "¿Para qué sirve elif?", options: ["Igual que else siempre", "Nueva condición si el if fue falso", "Repite el if", "Cierra el programa"], answer: "Nueva condición si el if fue falso" },
            { type: "multiple-choice", question: "Dado: a='Perro' / b='Perro' / if a!=b: print('No') / else: print('Si'). ¿Qué imprime?", options: ["No", "Perro", "True", "Si"], answer: "Si" }
        ]
    },
    { // Nivel 4
        title: "La Era de los Bucles (Ciclo While)",
        lesson: [
            {
                title: "¿Qué es un Bucle y por qué ahorran horas?",
                dialogo: `<p>A las computadoras jamás les da aburrimiento hacer el mismo tedioso proceso matemático un millar de veces continuas. De hecho, los procesadores nacieron para iterar.</p>
                <p>Un <strong>bucle (loop)</strong> es una caja inmensa de comandos que ejecutará, repetirá, iterará y volverá a empezar su código una y otra vez eternamente (hasta que tú logres apagarlo).</p>`
            },
            {
                title: "El bucle infinito y persistente del While",
                dialogo: `<p>El término reservado <code>while</code> significa en español "Mientras que". Su poder consiste en ejecutar el bloque interno que indentes MIENTRAS su condición siga regresando <code>True</code>.</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🔥 ALERTA INMINENTE:</strong>
                    <p class="text-sm">Si dejas un bucle que nunca cambia a falso, tu computadora congelará la pestaña o el software por una eternidad intentando correrlo.</p>
                </div>`,
                codigo: "while True:\n" +
                        "    print(\"¡SOY INFINITO!\")",
                tourSteps: [
                    { text: "<code>while True:</code> es un agujero negro condicional. La prueba será Verdadera por el resto del tiempo cósmico.", line: 1 },
                    { text: "Ya que la indentación indica las acciones a repetir, esta línea inundará la pantalla de puro texto. Tu pestaña se va a morir.", line: 2 }
                ]
            },
            {
                title: "Deteniendo el Mientras - Condición de salida lógica",
                dialogo: `<p>Para evitar un problema de recursos críticos del ciclo, toda tu misión al crear un <code>while</code> consiste en armarle un mecanismo de freno en el bloque indentado, algo que cambie el estado de la condición.</p>`,
                codigo: "balas_clip = 3\n\n" +
                        "while balas_clip > 0:\n" +
                        "    print(\"¡Pang!\")\n" +
                        "    balas_clip = balas_clip - 1",
                tourSteps: [
                    { text: "Cargamos el arma. Tenemos 3 balas limitadas.", line: 1 },
                    { text: "El bucle pregunta: ¿Quedan balas en el cargador mayores a 0? Comienza entonces True.", line: 3 },
                    { text: "Se dispara el arma imprimiendo el mensaje.", line: 4 },
                    { text: "ESTE ES EL FRENO MAGISTRAL. Forzamos a nuestra var destructivamente a disminuir su propio número en -1. Así logrará llegar al vacío 0 causando un final natural a la barrera del Bucle.", line: 5 }
                ]
            },
            {
                title: "Contadores Rápidos (Atajos)",
                dialogo: `<p>Como escribir <code>variable = variable - 1</code> es verborrágico y redundante en longitud, a los magos del código les encantan los atajos: <code>+=</code> o <code>-=</code>.</p>
                <p>Escribir el amado <code>energia -= 1</code> significará la misma monstruosidad a los ojos de Python (a la energía restále/únele en sí la de él lo siguiente sin invocar cajas dobles).</p>`
            },
            {
                title: "Activando el Freno Inmediato de Bloques: break",
                dialogo: `<p>Existen momentos raros donde no querrás esperar a que todo un contador decaiga, o surge un suceso imprevisto (ej. apretaste botón de "abortar"). El comando <code>break</code> frena absolutamente cualquier iteración o ciclo asesino de golpe y rompe las rejas para salir.</p>`,
                codigo: "intentos = 100\n" +
                        "while intentos > 0:\n" +
                        "    clave = input(\"Dame la clave (rinde: Q): \")\n" +
                        "    if clave == \"Q\":\n" +
                        "        print(\"Abordaste.\")\n" +
                        "        break\n" +
                        "    intentos -= 1",
                tourSteps: [
                    { text: "Te dieron increíblemente 100 intentos generosos para adivinar el tesoro.", line: 1 },
                    { text: "Pausa en input como de costumbre. Si damos una pista diferente, fallaremos y restaremos una oportunidad al final.", line: 3 },
                    { text: "Pero si nos cansamos y apretamos 'Q', se corre el if...", line: 4 },
                    { text: "EL BOTON DE EMERGENCIA NUCLEAR. Se invoca <code>break</code> e ignora a los 99 intentos sobrantes y liquida al ciclo de inmediato, fugándonos.", line: 6 }
                ]
            }
                ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué hace while condición:?", options: ["Ejecuta una vez", "Repite mientras la condición sea True", "Cierra el programa", "Espera 5 segundos"], answer: "Repite mientras la condición sea True" },
            { type: "multiple-choice", question: "¿Qué pasa si while siempre es True y no hay break?", options: ["El código se ajusta solo", "Error de sintaxis", "Bucle infinito, congela la PC", "Python lo ignora"], answer: "Bucle infinito, congela la PC" },
            { type: "multiple-choice", question: "Dado: c=0 / while c < 3: / print(c) / c += 1. ¿Qué imprime?", options: ["1 2 3", "0 1 2", "3 2 1", "Solo 0"], answer: "0 1 2" },
            { type: "multiple-choice", question: "¿Qué significa x += 5?", options: ["Reemplaza x por 5", "Le suma 5 a x y lo guarda", "Junta x y 5 como texto", "Error"], answer: "Le suma 5 a x y lo guarda" },
            { type: "multiple-choice", question: "¿Para qué sirve break dentro de un bucle?", options: ["Pausa 1 segundo", "Destruye la variable", "Sale del bucle inmediatamente", "Reinicia el bucle"], answer: "Sale del bucle inmediatamente" },
            { type: "multiple-choice", question: "Encuentra el error: hp = 5 / while hp > 0: / print(hp)", options: ["Faltan :", "No hay indentación", "hp nunca se resta: bucle infinito", "hp es menor que 0"], answer: "hp nunca se resta: bucle infinito" },
            { type: "multiple-choice", question: "Dado: x=5 / while x>4: / print('A') / x-=1. ¿Cuántas veces imprime A?", options: ["2", "5", "1", "Infinitas"], answer: "1" },
            { type: "multiple-choice", question: "¿Las condiciones de un while devuelven un Booleano internamente?", options: ["No, devuelven texto", "Sí, True o False", "Depende del número", "Solo en Python 3"], answer: "Sí, True o False" },
            { type: "multiple-choice", question: "¿Qué hace continue dentro de un while?", options: ["Sale del bucle", "Cierra Python", "Salta ese ciclo y vuelve al inicio", "Error"], answer: "Salta ese ciclo y vuelve al inicio" },
            { type: "multiple-choice", question: "Dado: c=2 / while c>0: / c-=1 / if c==1: break / print(c). ¿Qué imprime?", options: ["1", "0", "Nada", "2"], answer: "1" }
        ]
    },
    { // Nivel 5
        title: "Bucles Exactos (Iterador For)",
        lesson: [
            {
                title: "¿La Diferencia Evolucionada: For vs While?",
                dialogo: `<p>La principal desventaja del <code>while</code> tiene una misión en la vida: Repetir infinitamente "mientras que" se le cumpla la orden y rogar que alguien lo detenga con un <code>break</code>.</p>
                <p>Por otro lado, la estructura predecible del <strong><code>for</code></strong> radica en darle una cantidad TOTALMENTE FIJA y PREDETERMINADA de saltos cíclicos o repeticiones limitadas. Es como pedir de manera perfecta que de "exactamente 5 giros". ¡No tendrás bucles infinitos usando esta obra de arte!</p>`
            },
            {
                title: "Explicación Vital: Desmenuzando textos y listas",
                dialogo: `<p>Mira la sintaxis ultra-poderosa de iteración automática. Usaremos una variable temporal (que llamaremos 'letra') que navega, inspecciona e itera paso por paso:</p>
                <p>Ojo importante: No hace ninguna falta que escribas obligatoriamente var "letra" o la típica i mítica, nombra al viajero como quieras. Llámalo "manzana", se portará idéntico de funcional extrayendo elementos secuencialmente.</p>`,
                codigo: "for letra in \"PYTHON\":\n" +
                        "    print(\"Extrayendo del vacío la variable llamada:\")\n" +
                        "    print(letra)",
                tourSteps: [
                    { text: "<code>for</code> inicia la orden iteradora. <code>letra</code> es nuestro dron explorador, y <code>in</code> dice que navegue dentro de la palabra P-Y-T-H-O-N secuencialmente.", line: 1 },
                    { text: "Este dron hará un ciclo idéntico para extraer la P, luego la Y, luego la T, etc. Al finalizar con la N soltará el control y el For morirá en paz sin necesidad de contadores.", line: 3 }
                ]
            },
            {
                title: "Creación Instantánea de Secuencias y Numeración - Range",
                dialogo: `<p>Si te ordenan repetir algo exactamente 50 veces para matar un boss del juego pero con un For para librarse del bucle muerte infinito, usas <code>range()</code>.</p>
                <p>Esta poderosa bestia fabrica listas imaginarias veloces, creadoras de conteos perfectos puramente numéricos.</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Errores Comunes Mentales Base del Nivel Dios Hacker:</strong>
                    <p class="text-sm">Todo principiante cree matemáticamente o ciegamente que una cuenta de 5 pasará por 1,2,3,4,5. ¡¡Jamás en código Python!! Todos los chips de la tierra y los lenguajes cuentan partiendo la posición inicial desde un absoluto <strong>0</strong>. Y nunca tocarán el techo que le pasaste al Range.</p>
                </div>`,
                codigo: "for index_p in range(5):\n" +
                        "    print(\"El índice ahora es:\")\n" +
                        "    print(index_p)",
                tourSteps: [
                    { text: "Crea automáticamente 5 viajes en el espacio, generando la secuencia [0, 1, 2, 3, 4]. Imprimirá el 0 primero.", line: 1 },
                    { text: "En la última iteración, el index_p valdrá exactamente 4, y luego el ciclo acabará solo.", line: 3 }
                ]
            },
            {
                title: "Manipulación de Motor del Engranaje Range",
                dialogo: `<p>¿Quieres alterar el motor interno base matemático de los creadores de listas y secuencias <code>range()</code> a gran nivel y poderío maestro?</p>
                <p>Le inyectaremos brutalmente hasta un máximo de tres parámetros enteros para moldear de plastilina loca la cuenta del sistema local: <code>range(inicio, tope, saltos)</code>.</p>`,
                codigo: "for num in range(2, 10, 2):\n" +
                        "    print(\"Contador dual mutante:\")\n" +
                        "    print(num)",
                tourSteps: [
                    { text: "Arranca el auto de fuerza en el kilómetro 2. Su tope de gasolina será el Km 10 (sin rozar el 10). ¡Y saltará a velocidad doble marchando de 2 en 2 por ciclo!", line: 1 },
                    { text: "El resultado te desvelará: 2, 4, 6 y 8 limpios.", line: 3 }
                ]
            },
            {
                title: "Reflexión Final del Supremacismo For vs While",
                dialogo: `<p>¡Si sabes previamente desde los genes cuántas repeticiones máximas debe vivir tu bloque de código o qué texto va a cruzar la barra de un lado al fondo... No pienses un milisegundo en while.</p>
                <p>Tira tu carta <code>For</code> sobre la mesa y destruye al adversario ahorrando RAM vital de juego con cero peligro mortal que crashee los procesadores gigantes en bucles infinitos!</p>`
            }
                ],
        quiz: [
            { type: "multiple-choice", question: "¿Cuál es la diferencia principal entre for y while?", options: ["Son iguales", "for itera cantidad exacta, while repite mientras sea True", "for es más rápido", "while no necesita condición"], answer: "for itera cantidad exacta, while repite mientras sea True" },
            { type: "multiple-choice", question: "¿Qué números produce range(3)?", options: ["1, 2, 3", "0, 1, 2", "3, 4, 5", "Solo el 3"], answer: "0, 1, 2" },
            { type: "multiple-choice", question: "Dado: for k in 'SOL': / print(k). ¿Qué imprime?", options: ["SOL en una línea", "S, O, L en líneas separadas", "Solo O", "Error"], answer: "S, O, L en líneas separadas" },
            { type: "multiple-choice", question: "¿Qué es la variable i en: for i in range(5)?", options: ["Un estorbo", "El número de la vuelta actual", "El total de vueltas", "No sirve para nada"], answer: "El número de la vuelta actual" },
            { type: "multiple-choice", question: "Dado: for i in range(1, 4): / print(i). ¿Qué imprime?", options: ["0, 1, 2, 3, 4", "1, 2, 3", "1, 2, 3, 4", "Solo 4"], answer: "1, 2, 3" },
            { type: "multiple-choice", question: "¿Qué hace range(0, 10, 2)?", options: ["Suma 0+10+2", "Cuenta del 0 al 9 de 2 en 2", "Multiplica 10 por 2", "Error"], answer: "Cuenta del 0 al 9 de 2 en 2" },
            { type: "multiple-choice", question: "¿Desde qué número empiezan a contar las computadoras?", options: ["1", "-1", "0", "Depende"], answer: "0" },
            { type: "multiple-choice", question: "Dado: total=0 / for i in range(3): / total+=i / print(total). ¿Qué imprime?", options: ["3", "6", "1", "0"], answer: "3" },
            { type: "multiple-choice", question: "¿Se puede meter un if dentro de un for?", options: ["No, mala práctica", "Sí, con la indentación correcta", "Solo en while", "Solo con strings"], answer: "Sí, con la indentación correcta" },
            { type: "multiple-choice", question: "Dado: for x in 'NO': / if x=='O': break / print(x). ¿Qué imprime?", options: ["NO", "Error", "O", "N"], answer: "N" }
        ]
    },
{ // Nivel 6
        title: "Creando Tus Propios Comandos (Funciones Básicas)",
        lesson: [            {
                title: `¿Para qué sirve una función?`,
                dialogo: `<p>Imagina que en tu videojuego, cada vez que un enemigo muere tienes que escribir: calcular puntos, reproducir sonido, mostrar animación, actualizar marcador... son 20 líneas. Y hay 50 tipos de enemigos. ¿Vas a copiar esas 20 líneas 50 veces?</p>
                <p>Las <strong>funciones</strong> son cajas de código reutilizable. Las escribes una vez y las usas cuantas veces quieras. Es el principio más importante de programación: <strong>No te repitas (DRY - Don't Repeat Yourself)</strong>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># SIN funciones (el horror):
print("Calculando puntos...")
print("Reproduciendo sonido...")
print("Actualizando marcador...")

# 50 líneas después, de nuevo:
print("Calculando puntos...")
print("Reproduciendo sonido...")
print("Actualizando marcador...")</code></pre></div>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># CON función (elegante):
def enemigo_muere():
    print("Calculando puntos...")
    print("Reproduciendo sonido...")
    print("Actualizando marcador...")

# Ahora la usamos cuantas veces queramos:
enemigo_muere()
enemigo_muere()
enemigo_muere()</code></pre></div>`,
                codigo: `# CON función (elegante):
def enemigo_muere():
    print("Calculando puntos...")
    print("Reproduciendo sonido...")
    print("Actualizando marcador...")

# Ahora la usamos cuantas veces queramos:
enemigo_muere()
enemigo_muere()
enemigo_muere()`,
                tourSteps: [
                    { text: `Se define la función <code>enemigo_muere()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 }
                ]
            },
            {
                title: "Creando una función con `def`",
                content: `<p>La palabra mágica es <code>def</code> (de "definir"). La estructura siempre es la misma: <code>def</code>, luego el nombre, luego paréntesis, luego los dos puntos, y el código indentado abajo.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def saludar():
    print("¡Hola!")
    print("Bienvenido al juego.")
    print("¡Que ganes!")</code></pre></div>
                <p>Esto solo define la función. No ejecuta nada. Es como construir una máquina pero no apagarla aún.</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Olvidar los paréntesis <code>()</code> o los dos puntos <code>:</code> después del nombre. Ejemplo roto: <code>def saludar</code> — Python se quejará inmediatamente.</p>
                </div>`
            },            {
                title: `Llamando (ejecutando) la función`,
                dialogo: `<p>Para encender la máquina que construiste, escribes su nombre seguido de paréntesis. A eso le llamamos "llamar" o "invocar" la función.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def mostrar_menu():
    print("1. Nueva Partida")
    print("2. Cargar Partida")
    print("3. Salir")

# La función se define arriba, se llama aquí abajo:
mostrar_menu()  # Imprime las 3 opciones
mostrar_menu()  # Las vuelve a imprimir</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Importante:</strong>
                    <p class="text-sm">Si escribes solo <code>mostrar_menu</code> sin los paréntesis, Python no ejecuta nada, solo te dice que esa función existe. Los paréntesis son la orden de "¡ejecuta ahora!".</p>
                </div>`,
                codigo: `def mostrar_menu():
    print("1. Nueva Partida")
    print("2. Cargar Partida")
    print("3. Salir")

# La función se define arriba, se llama aquí abajo:
mostrar_menu()  # Imprime las 3 opciones
mostrar_menu()  # Las vuelve a imprimir`,
                tourSteps: [
                    { text: `Se define la función <code>mostrar_menu()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 }
                ]
            },            {
                title: `No puedes usar lo que no has definido aún`,
                dialogo: `<p>Python lee tu código de <strong>arriba hacia abajo</strong>, línea por línea. Si intentas llamar a una función antes de haberla definido, te dará un error.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># ESTO FALLA:
saludar()        # Error: Python aún no sabe qué es 'saludar'

def saludar():
    print("Hola")</code></pre></div>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># ESTO FUNCIONA:
def saludar():
    print("Hola")

saludar()        #  Python ya sabe qué es 'saludar'</code></pre></div>`,
                codigo: `# ESTO FUNCIONA:
def saludar():
    print("Hola")

saludar()        #  Python ya sabe qué es 'saludar'`,
                tourSteps: [
                    { text: `Se define la función <code>saludar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 }
                ]
            },            {
                title: `Funciones dentro de un programa real`,
                dialogo: `<p>En un programa real, organizas tu código en funciones con nombres claros. Esto hace que tu código sea fácil de leer y de arreglar cuando tiene bugs.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def mostrar_bienvenida():
    print("=== BATALLA FINAL ===")
    print("¡El último boss te espera!")

def mostrar_instrucciones():
    print("Usa W,A,S,D para moverte")
    print("Presiona ESPACIO para atacar")

# El programa principal:
mostrar_bienvenida()
mostrar_instrucciones()</code></pre></div>`,
                codigo: `def mostrar_bienvenida():
    print("=== BATALLA FINAL ===")
    print("¡El último boss te espera!")

def mostrar_instrucciones():
    print("Usa W,A,S,D para moverte")
    print("Presiona ESPACIO para atacar")

# El programa principal:
mostrar_bienvenida()
mostrar_instrucciones()`,
                tourSteps: [
                    { text: `Se define la función <code>mostrar_bienvenida()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `Se define la función <code>mostrar_instrucciones()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Para qué sirve crear una función?", options: ["Para hacer el código más largo", "Para reutilizar código sin repetirlo", "Para crear variables globales", "Para acelerar el procesador"], answer: "Para reutilizar código sin repetirlo" },
            { type: "multiple-choice", question: "¿Qué hace esta línea: `def atacar():`?", options: ["Ejecuta la función inmediatamente", "Define la función pero no la ejecuta", "Borra la función anterior", "Compara dos valores"], answer: "Define la función pero no la ejecuta" },
            { type: "multiple-choice", question: "¿Cómo se ejecuta una función llamada `cargar`?", options: ["run cargar", "cargar()", "def cargar()", "start(cargar)"], answer: "cargar()" },
            { type: "multiple-choice", question: "Encuentra el error: `def mi_funcion / print(\"Hola\")`", options: ["print está mal", "Faltan los () y : después del nombre", "El nombre es muy largo", "No hay error"], answer: "Faltan los () y : después del nombre" },
            { type: "multiple-choice", question: "Dado: `def test(): / x = 10 / print(x) / test() / test()` ¿Qué imprime?", options: ["10 10", "10", "Error", "x x"], answer: "10 10" },
            { type: "multiple-choice", question: "¿Qué pasa si defines dos funciones con el mismo nombre?", options: ["Ambas coexisten", "La segunda reemplaza a la primera", "Python las fusiona", "Error fatal"], answer: "La segunda reemplaza a la primera" },
            { type: "multiple-choice", question: "¿Por qué falla llamar a una función antes de definirla?", options: ["Python no permite funciones largas", "Python lee de arriba a abajo y aún no la conoce", "Debe estar en un archivo aparte", "Las comillas faltan"], answer: "Python lee de arriba a abajo y aún no la conoce" },
            { type: "multiple-choice", question: "¿Qué pasa si escribes `saludar` sin paréntesis?", options: ["Ejecuta la función", "Python dice que existe pero NO la ejecuta", "Borra la función", "Error inmediato"], answer: "Python dice que existe pero NO la ejecuta" },
            { type: "multiple-choice", question: "¿Puedes llamar una función múltiples veces?", options: ["No, solo una vez", "Sí, cuantas veces quieras", "Solo dos veces máximo", "Solo dentro de un bucle"], answer: "Sí, cuantas veces quieras" },
            { type: "multiple-choice", question: "Dado: `a = 1 / def go(): / print(a) / go()`", options: ["Error, a está fuera", "1", "Nada", "a"], answer: "1" }
        ]
    },
    { // Nivel 7
        title: "Funciones con Ingredientes (Parámetros y Return)",
        lesson: [            {
                title: `Pasándole datos a la función`,
                dialogo: `<p>Las funciones que hicimos antes siempre hacen lo mismo. Pero, ¿y si quiero saludar a personas diferentes cada vez? Para eso existen los <strong>parámetros</strong>: son variables que la función recibe como ingredientes cuando la llamas.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def saludar(nombre):         # 'nombre' es el parámetro
    print("¡Hola,", nombre, "!")

saludar("Steven")    # Imprime: ¡Hola, Steven !
saludar("System")    # Imprime: ¡Hola, System !
saludar("Luigi")     # Imprime: ¡Hola, Luigi !</code></pre></div>
                <p>Al llamar la función, el valor que le pases ("Steven") se copia dentro de la variable parámetro (<code>nombre</code>) por ese instante.</p>`,
                codigo: `def saludar(nombre):         # 'nombre' es el parámetro
    print("¡Hola,", nombre, "!")

saludar("Steven")    # Imprime: ¡Hola, Steven !
saludar("System")    # Imprime: ¡Hola, System !
saludar("Luigi")     # Imprime: ¡Hola, Luigi !`,
                tourSteps: [
                    { text: `Se define la función <code>saludar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 2 }
                ]
            },            {
                title: `Múltiples parámetros`,
                dialogo: `<p>Puedes tener varios parámetros, separados por comas. Se asignan en orden: el primero va al primero, el segundo al segundo.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def calcular_daño(ataque, defensa):
    resultado = ataque - defensa
    print("Daño recibido:", resultado)

calcular_daño(50, 20)   # ataque=50, defensa=20 → Imprime: Daño recibido: 30
calcular_daño(100, 80)  # ataque=100, defensa=80 → Imprime: Daño recibido: 20</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Si defines 2 parámetros y llamas la función con 1 o con 3 valores, Python lanzará un <code>TypeError</code>. El número de valores que pasas debe coincidir exactamente con los parámetros.</p>
                </div>`,
                codigo: `def calcular_daño(ataque, defensa):
    resultado = ataque - defensa
    print("Daño recibido:", resultado)

calcular_daño(50, 20)   # ataque=50, defensa=20 → Imprime: Daño recibido: 30
calcular_daño(100, 80)  # ataque=100, defensa=80 → Imprime: Daño recibido: 20`,
                tourSteps: [
                    { text: `Se define la función <code>calcular_daño()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `Se asigna un valor a <code>resultado</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 }
                ]
            },
            {
                title: "Devolviendo resultados con `return`",
                content: `<p>Hasta ahora las funciones solo imprimían cosas. Pero muchas veces queremos que la función <strong>calcule algo y nos devuelva el resultado</strong> para usarlo después. Para eso existe <code>return</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def doble(numero):
    return numero * 2      # Escupe el resultado hacia afuera

resultado = doble(5)       # resultado ahora vale 10
print(resultado)           # Imprime: 10
print(doble(7) + 1)        # Imprime: 15 (14 + 1)</code></pre></div>
                <p>Piensa en <code>return</code> como la caja de salida de una fábrica: metes materia prima (parámetros), la fábrica trabaja, y al final te entrega el producto terminado.</p>`
            },
            {
                title: "El `return` termina la función al instante",
                content: `<p>En cuanto Python encuentra un <code>return</code>, la función muere en ese punto. Ninguna línea por debajo del return se ejecutará.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def verificar(hp):
    if hp <= 0:
        return "Game Over"     # La función muere aquí si hp es 0
    return "Sigues vivo"       # Solo corre si hp > 0

print(verificar(0))    # Imprime: Game Over
print(verificar(50))   # Imprime: Sigues vivo</code></pre></div>`
            },            {
                title: `Variables locales: lo que pasa dentro, se queda dentro`,
                dialogo: `<p>Las variables que creas <strong>dentro</strong> de una función solo existen mientras esa función está corriendo. Cuando termina, desaparecen. No puedes acceder a ellas desde afuera.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def calcular():
    secreto = 999      # Solo existe mientras calcular() corre
    return secreto

print(calcular())      #  Imprime: 999
print(secreto)         #  Error: 'secreto' no existe aquí afuera</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Intentar acceder a una variable creada dentro de una función desde afuera. Python lanzará <code>NameError</code>. Si necesitas el valor, usa <code>return</code> para sacarlo.</p>
                </div>`,
                codigo: `def calcular():
    secreto = 999      # Solo existe mientras calcular() corre
    return secreto

print(calcular())      #  Imprime: 999
print(secreto)         #  Error: 'secreto' no existe aquí afuera`,
                tourSteps: [
                    { text: `Se define la función <code>calcular()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `Se asigna un valor a <code>secreto</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué es un parámetro de función?", options: ["El nombre de la función", "Una variable que recibe datos al llamarla", "El resultado que devuelve", "Un tipo de bucle"], answer: "Una variable que recibe datos al llamarla" },
            { type: "multiple-choice", question: "Dado: `def mult(a, b): / print(a*b) / mult(2, 3)` ¿Qué imprime?", options: ["6", "5", "Error", "a*b"], answer: "6" },
            { type: "multiple-choice", question: "¿Para qué sirve `return` en una función?", options: ["Para imprimir el resultado", "Para devolver un valor que puedes guardar o usar", "Para cerrar Python", "Para crear una nueva función"], answer: "Para devolver un valor que puedes guardar o usar" },
            { type: "multiple-choice", question: "Dado: `def f(): / return 10 / print('A') / print(f())` ¿Qué imprime?", options: ["A y luego 10", "Error", "10", "A"], answer: "10" },
            { type: "multiple-choice", question: "¿Por qué la 'A' del ejercicio anterior no se imprimió?", options: ["print('A') está mal escrito", "El return termina la función inmediatamente", "Falta indentación", "Es de tipo string"], answer: "El return termina la función inmediatamente" },
            { type: "multiple-choice", question: "Encuentra el error: `def sumar(a, b): / return a + c`", options: ["Faltan dos puntos", "'c' no existe como parámetro, dará NameError", "a y b no pueden sumarse", "No hay error"], answer: "'c' no existe como parámetro, dará NameError" },
            { type: "multiple-choice", question: "Dado: `def es_par(n): / if n % 2 == 0: return True / return False / print(es_par(4))`", options: ["True", "False", "Nada", "4"], answer: "True" },
            { type: "multiple-choice", question: "¿Qué pasa si haces `print(x)` afuera de la función donde se creó `x`?", options: ["Imprime el último valor de x", "NameError: x no existe afuera", "Imprime 0", "Funciona igual"], answer: "NameError: x no existe afuera" },
            { type: "multiple-choice", question: "Dado: `x = 5 / def get(): / return x / print(get())`", options: ["5", "Error", "Nada", "None"], answer: "5" },
            { type: "multiple-choice", question: "¿Una función puede devolver un texto (String)?", options: ["No, solo números", "Sí, puede devolver cualquier tipo de dato", "Solo si hay un print antes", "Solo True o False"], answer: "Sí, puede devolver cualquier tipo de dato" }
        ]
    },
    { // Nivel 8
        title: "El Inventario del Juego (Listas)",
        lesson: [            {
                title: `¿Por qué necesitamos las Listas?`,
                dialogo: `<p>Imagina que tienes un juego con 100 jugadores y necesitas guardar su puntuación. Con variables normales sería un desastre:</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Sin Listas: el horror
jugador1 = "Ana"
jugador2 = "Luis"
jugador3 = "Sara"
# ... x100</code></pre></div>
                <p>Las <strong>Listas</strong> son vagones de tren: una sola variable que guarda muchos datos en orden. Puedes agregar vagones, quitar vagones, y acceder a cualquiera por su número de posición.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Con Lista: elegante
jugadores = ["Ana", "Luis", "Sara", "Pedro", "María"]</code></pre></div>`,
                codigo: `# Con Lista: elegante
jugadores = ["Ana", "Luis", "Sara", "Pedro", "María"]`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>jugadores</code>. Esto queda guardado en memoria para usarse después.`, line: 2 }
                ]
            },            {
                title: `Creando listas y accediendo a sus elementos`,
                dialogo: `<p>Las listas usan corchetes <code>[]</code> y sus elementos se separan con comas. Para acceder a un elemento, usas su número de posición (índice) — y recuerda: <strong>las computadoras cuentan desde 0</strong>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">armas = ["Espada", "Hacha", "Arco", "Bastón"]
#          índice:    0       1       2        3

print(armas[0])   # Espada   (la primera)
print(armas[2])   # Arco     (la tercera)
print(armas[-1])  # Bastón   (la ÚLTIMA, truco con -1)</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Si tienes 4 elementos (índices 0-3) y pides <code>armas[4]</code>, Python lanzará <code>IndexError: list index out of range</code>. El índice 4 no existe.</p>
                </div>`,
                codigo: `armas = ["Espada", "Hacha", "Arco", "Bastón"]
#          índice:    0       1       2        3

print(armas[0])   # Espada   (la primera)
print(armas[2])   # Arco     (la tercera)
print(armas[-1])  # Bastón   (la ÚLTIMA, truco con -1)`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>armas</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 }
                ]
            },            {
                title: `Modificando la lista`,
                dialogo: `<p>Las listas son mutables: puedes cambiar, agregar y eliminar elementos libremente.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">inventario = ["Poción", "Espada", "Escudo"]

# Cambiar un elemento:
inventario[0] = "Mega Poción"

# Agregar al final:
inventario.append("Llave Dorada")

# Eliminar el último y obtenerlo:
item_perdido = inventario.pop()
print(item_perdido)  # Llave Dorada

# Ver la lista completa:
print(inventario)  # ['Mega Poción', 'Espada', 'Escudo']</code></pre></div>`,
                codigo: `inventario = ["Poción", "Espada", "Escudo"]

# Cambiar un elemento:
inventario[0] = "Mega Poción"

# Agregar al final:
inventario.append("Llave Dorada")

# Eliminar el último y obtenerlo:
item_perdido = inventario.pop()
print(item_perdido)  # Llave Dorada

# Ver la lista completa:
print(inventario)  # ['Mega Poción', 'Espada', 'Escudo']`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>inventario</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>inventario[0]</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se asigna un valor a <code>item_perdido</code>. Esto queda guardado en memoria para usarse después.`, line: 10 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 11 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 14 }
                ]
            },            {
                title: `Saber el tamaño de la lista con len()`,
                dialogo: `<p>La función <code>len()</code> te dice cuántos elementos tiene una lista. Es muy útil para no intentar acceder a posiciones que no existen.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">equipo = ["Mario", "Luigi", "Peach"]
print(len(equipo))   # 3

# Uso práctico: imprimir cuántos miembros hay
print("El equipo tiene", len(equipo), "miembros.")</code></pre></div>
                <p>Recuerda: si <code>len()</code> devuelve 3, los índices válidos son 0, 1 y 2. El índice 3 NO existe.</p>`,
                codigo: `equipo = ["Mario", "Luigi", "Peach"]
print(len(equipo))   # 3

# Uso práctico: imprimir cuántos miembros hay
print("El equipo tiene", len(equipo), "miembros.")`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>equipo</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 }
                ]
            },            {
                title: `Listas pueden mezclar tipos de datos`,
                dialogo: `<p>Python es flexible: una misma lista puede tener strings, números, booleanos... todo junto. Pero en la práctica, es mejor mantener listas con el mismo tipo de dato para no confundirte.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Lista mixta (válida en Python):
perfil = ["Steven", 16, True, 9.5]
print(perfil[0])   # Steven
print(perfil[1])   # 16
print(perfil[3])   # 9.5

# Lista vacía (puedes empezar vacía y llenarla después):
bolsa = []
bolsa.append("Moneda de Oro")
print(bolsa)  # ['Moneda de Oro']</code></pre></div>`,
                codigo: `# Lista mixta (válida en Python):
perfil = ["Steven", 16, True, 9.5]
print(perfil[0])   # Steven
print(perfil[1])   # 16
print(perfil[3])   # 9.5

# Lista vacía (puedes empezar vacía y llenarla después):
bolsa = []
bolsa.append("Moneda de Oro")
print(bolsa)  # ['Moneda de Oro']`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>perfil</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `Se asigna un valor a <code>bolsa</code>. Esto queda guardado en memoria para usarse después.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué símbolo se usa para crear una lista?", options: ["()", "{}", "<>", "[]"], answer: "[]" },
            { type: "multiple-choice", question: "Dado: `z = [10, 20, 30] / print(z[1])` ¿Qué imprime?", options: ["10", "20", "30", "1"], answer: "20" },
            { type: "multiple-choice", question: "¿Cómo obtienes el ÚLTIMO elemento de cualquier lista sin saber su tamaño?", options: ["lista[último]", "lista[fin]", "lista[-1]", "lista.end()"], answer: "lista[-1]" },
            { type: "multiple-choice", question: "Dado: `letras = ['A', 'B'] / print(letras[2])` ¿Qué error lanza?", options: ["TypeError", "NameError", "IndexError: list index out of range", "SyntaxError"], answer: "IndexError: list index out of range" },
            { type: "multiple-choice", question: "¿Qué hace `.append(dato)` en una lista?", options: ["Borra ese dato", "Lo agrega al final de la lista", "Lo pone al inicio", "Lo reemplaza todo"], answer: "Lo agrega al final de la lista" },
            { type: "multiple-choice", question: "Dado: `g = [] / g.append(1) / g.append(2) / print(g[0])`", options: ["2", "1", "1, 2", "0"], answer: "1" },
            { type: "multiple-choice", question: "Dado: `l = [7, 7, 7] / l[0] = 8 / print(l)`", options: ["[8, 7, 7]", "[8, 8, 8]", "Error", "[7, 7, 7, 8]"], answer: "[8, 7, 7]" },
            { type: "multiple-choice", question: "Dado: `l = ['Sol', 'Luna'] / e = l.pop() / print(e)`, ¿Qué imprime?", options: ["Sol", "Luna", "None", "Error"], answer: "Luna" },
            { type: "multiple-choice", question: "¿Qué devuelve `len(['A', 'B', 'C'])`?", options: ["0", "2", "3", "4"], answer: "3" },
            { type: "multiple-choice", question: "Si una lista tiene `len()` igual a 5, ¿cuál es el índice del último elemento?", options: ["5", "4", "-1 siempre", "depende"], answer: "4" }
        ]
    },
    { // Nivel 9
        title: "Recorriendo Listas (For + Listas)",
        lesson: [            {
                title: `El For fue hecho para las listas`,
                dialogo: `<p>¿Recuerdas el bucle <code>for</code>? Fue diseñado exactamente para esto: <strong>recorrer cada elemento de una lista, uno por uno</strong>, sin que tengas que saber cuántos elementos hay.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">enemigos = ["Orco", "Goblin", "Slime", "Dragón"]

for monstruo in enemigos:
    print("¡Aparece un", monstruo, "!")

# Imprime:
# ¡Aparece un Orco !
# ¡Aparece un Goblin !
# ¡Aparece un Slime !
# ¡Aparece un Dragón !</code></pre></div>
                <p>En cada vuelta del bucle, <code>monstruo</code> toma el valor del siguiente elemento. Python hace eso automáticamente.</p>`,
                codigo: `enemigos = ["Orco", "Goblin", "Slime", "Dragón"]

for monstruo in enemigos:
    print("¡Aparece un", monstruo, "!")

# Imprime:
# ¡Aparece un Orco !
# ¡Aparece un Goblin !
# ¡Aparece un Slime !
# ¡Aparece un Dragón !`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>enemigos</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Bucle <code>for</code>: la variable <code>monstruo</code> tomará cada valor de la colección, uno por vuelta.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 }
                ]
            },            {
                title: `Acumulando resultados (el patrón acumulador)`,
                dialogo: `<p>Uno de los usos más comunes: sumar todos los valores de una lista. El truco es una variable que empieza en 0 y acumula.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">notas = [85, 90, 78, 92, 88]
total = 0

for nota in notas:
    total += nota

promedio = total / len(notas)
print("Promedio:", promedio)   # Promedio: 86.6</code></pre></div>`,
                codigo: `notas = [85, 90, 78, 92, 88]
total = 0

for nota in notas:
    total += nota

promedio = total / len(notas)
print("Promedio:", promedio)   # Promedio: 86.6`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>notas</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>total</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Bucle <code>for</code>: la variable <code>nota</code> tomará cada valor de la colección, uno por vuelta.`, line: 4 },
                    { text: `Se asigna un valor a <code>promedio</code>. Esto queda guardado en memoria para usarse después.`, line: 7 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 }
                ]
            },            {
                title: `Modificar la lista real con índices`,
                dialogo: `<p>Ojo importante: cuando haces <code>for x in lista</code>, la variable <code>x</code> es una <strong>copia</strong> del elemento. Si cambias <code>x</code>, la lista original NO cambia.</p>
                <p>Para modificar la lista de verdad, necesitas acceder por índice usando <code>range(len())</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">precios = [10, 20, 30]

#  Esto NO modifica la lista:
for p in precios:
    p = p * 2    # Solo cambia la copia 'p'

print(precios)   # [10, 20, 30] — sin cambios

#  Esto SÍ modifica la lista:
for i in range(len(precios)):
    precios[i] = precios[i] * 2

print(precios)   # [20, 40, 60]</code></pre></div>`,
                codigo: `precios = [10, 20, 30]

#  Esto NO modifica la lista:
for p in precios:
    p = p * 2    # Solo cambia la copia 'p'

print(precios)   # [10, 20, 30] — sin cambios

#  Esto SÍ modifica la lista:
for i in range(len(precios)):
    precios[i] = precios[i] * 2

print(precios)   # [20, 40, 60]`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>precios</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Bucle <code>for</code>: la variable <code>p</code> tomará cada valor de la colección, uno por vuelta.`, line: 4 },
                    { text: `Se asigna un valor a <code>p</code>. Esto queda guardado en memoria para usarse después.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 },
                    { text: `Bucle <code>for</code>: la variable <code>i</code> tomará cada valor de la colección, uno por vuelta.`, line: 10 },
                    { text: `Se asigna un valor a <code>precios[i]</code>. Esto queda guardado en memoria para usarse después.`, line: 11 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 13 }
                ]
            },
            {
                title: "Buscar elementos con `in`",
                content: `<p>Para saber si algo está en una lista, no necesitas recorrerla manualmente. Python tiene la palabra <code>in</code> que lo hace en una línea.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">mochila = ["Espada", "Poción", "Llave", "Mapa"]

if "Llave" in mochila:
    print("¡Puedes abrir la puerta!")
else:
    print("Necesitas encontrar una llave.")

# También puedes usar 'not in':
if "Escudo" not in mochila:
    print("Vas desprotegido, cuidado.")</code></pre></div>`
            },            {
                title: `Construir listas nuevas con un For`,
                dialogo: `<p>Puedes empezar con una lista vacía y construirla dentro de un bucle, filtrando o transformando datos.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">puntuaciones = [45, 80, 30, 95, 60, 15]
aprobados = []

for punto in puntuaciones:
    if punto >= 60:
        aprobados.append(punto)

print("Aprobaron:", aprobados)  # [80, 95, 60]</code></pre></div>`,
                codigo: `puntuaciones = [45, 80, 30, 95, 60, 15]
aprobados = []

for punto in puntuaciones:
    if punto >= 60:
        aprobados.append(punto)

print("Aprobaron:", aprobados)  # [80, 95, 60]`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>puntuaciones</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>aprobados</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Bucle <code>for</code>: la variable <code>punto</code> tomará cada valor de la colección, uno por vuelta.`, line: 4 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "Dado: `n = [1, 2] / for k in n: print(k)` ¿Qué imprime?", options: ["1 2 en una línea", "1 y 2 en líneas separadas", "Error", "[1, 2]"], answer: "1 y 2 en líneas separadas" },
            { type: "multiple-choice", question: "¿Qué devuelve `len(['A', 'B'])`?", options: ["Borra A y B", "2", "Un rango", "0"], answer: "2" },
            { type: "multiple-choice", question: "Si cambias la variable del `for` dentro del bucle, ¿cambia la lista original?", options: ["Sí siempre", "No, es solo una copia temporal", "Depende del tipo", "Provoca loop infinito"], answer: "No, es solo una copia temporal" },
            { type: "multiple-choice", question: "¿Cómo modificas de verdad el elemento en posición `i` de una lista?", options: ["lista[i] = nuevo_valor", "modificar(lista, i)", "lista = i", "lista.change(i)"], answer: "lista[i] = nuevo_valor" },
            { type: "multiple-choice", question: "¿Qué devuelve `'Pan' in ['Agua', 'Sal']`?", options: ["'Pan' se agrega", "True", "Error", "False"], answer: "False" },
            { type: "multiple-choice", question: "Dado: `s = 0 / nums = [5, 5] / for n in nums: s += n / print(s)` ¿Qué imprime?", options: ["0", "5", "10", "20"], answer: "10" },
            { type: "multiple-choice", question: "Dado: `b = [] / for i in range(2): b.append(i) / print(b)`", options: ["[1, 2]", "[0, 1]", "Error", "[0]"], answer: "[0, 1]" },
            { type: "multiple-choice", question: "¿Qué genera `range(len(mi_lista))`?", options: ["Las palabras de la lista", "Los índices posibles: 0, 1, 2...", "Error si la lista está vacía", "El último elemento"], answer: "Los índices posibles: 0, 1, 2..." },
            { type: "multiple-choice", question: "Dado: `x = ['O','O','O'] / c = 0 / for t in x: c += 1 / print(c)` ¿Qué imprime?", options: ["1", "3", "0", "None"], answer: "3" },
            { type: "multiple-choice", question: "¿Qué método cuenta cuántas veces aparece un elemento en la lista?", options: [".count(elemento)", ".sum()", ".find()", ".total()"], answer: ".count(elemento)" }
        ]
    },
    { // Nivel 10
        title: "Datos con Nombre (Diccionarios)",
        lesson: [            {
                title: `El problema de las listas sin nombre`,
                dialogo: `<p>Las listas guardan datos por posición (0, 1, 2...). Si tienes <code>jugador = ["Steven", 16, True]</code>, tienes que recordar que el 0 es el nombre, el 1 la edad, el 2 si está activo. Eso se olvida fácil.</p>
                <p>Los <strong>Diccionarios</strong> resuelven esto: en vez de números como índice, usas <strong>nombres descriptivos</strong> (llaves). Es como un formulario con campos etiquetados.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Lista: confusa
jugador = ["Steven", 16, True]

# Diccionario: claro y legible
jugador = {
    "nombre": "Steven",
    "edad": 16,
    "activo": True
}</code></pre></div>`,
                codigo: `# Lista: confusa
jugador = ["Steven", 16, True]

# Diccionario: claro y legible
jugador = {
    "nombre": "Steven",
    "edad": 16,
    "activo": True
}`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>jugador</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>jugador</code>. Esto queda guardado en memoria para usarse después.`, line: 5 }
                ]
            },            {
                title: `Accediendo y modificando valores`,
                dialogo: `<p>Para leer un valor, usas la llave entre corchetes. Para modificar o agregar, usas la misma sintaxis pero asignando con <code>=</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">personaje = {
    "nombre": "Aragorn",
    "nivel": 20,
    "hp": 450
}

# Leer:
print(personaje["nombre"])   # Aragorn

# Modificar:
personaje["hp"] = 500

# Agregar una llave nueva:
personaje["arma"] = "Andúril"

print(personaje)
# {'nombre': 'Aragorn', 'nivel': 20, 'hp': 500, 'arma': 'Andúril'}</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Intentar acceder con un número: <code>personaje[0]</code> en un diccionario lanzará <code>KeyError</code>. Los diccionarios se acceden siempre por su llave de texto, no por posición numérica.</p>
                </div>`,
                codigo: `personaje = {
    "nombre": "Aragorn",
    "nivel": 20,
    "hp": 450
}

# Leer:
print(personaje["nombre"])   # Aragorn

# Modificar:
personaje["hp"] = 500

# Agregar una llave nueva:
personaje["arma"] = "Andúril"

print(personaje)
# {'nombre': 'Aragorn', 'nivel': 20, 'hp': 500, 'arma': 'Andúril'}`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>personaje</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 },
                    { text: `Se asigna un valor a <code>personaje["hp"]</code>. Esto queda guardado en memoria para usarse después.`, line: 11 },
                    { text: `Se asigna un valor a <code>personaje["arma"]</code>. Esto queda guardado en memoria para usarse después.`, line: 14 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 16 }
                ]
            },            {
                title: `Recorrer un diccionario`,
                dialogo: `<p>Si usas un <code>for</code> directamente sobre un diccionario, obtienes las <strong>llaves</strong> (los nombres, no los valores). Para obtener los valores o ambos, tienes métodos especiales.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">stats = {"fuerza": 80, "velocidad": 65, "magia": 95}

# Solo las llaves:
for llave in stats:
    print(llave)    # fuerza, velocidad, magia

# Llave y valor juntos:
for llave, valor in stats.items():
    print(llave, "→", valor)
# fuerza → 80
# velocidad → 65
# magia → 95</code></pre></div>`,
                codigo: `stats = {"fuerza": 80, "velocidad": 65, "magia": 95}

# Solo las llaves:
for llave in stats:
    print(llave)    # fuerza, velocidad, magia

# Llave y valor juntos:
for llave, valor in stats.items():
    print(llave, "→", valor)
# fuerza → 80
# velocidad → 65
# magia → 95`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>stats</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Bucle <code>for</code>: la variable <code>llave</code> tomará cada valor de la colección, uno por vuelta.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `Bucle <code>for</code>: la variable <code>elemento</code> tomará cada valor de la colección, uno por vuelta.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 }
                ]
            },            {
                title: `Verificar si una llave existe`,
                dialogo: `<p>Antes de acceder a una llave, puedes verificar si existe. Intentar acceder a una llave que no existe da <code>KeyError</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">item = {"nombre": "Espada", "daño": 45}

if "daño" in item:
    print("Daño:", item["daño"])      # Daño: 45

if "magia" not in item:
    print("Este item no tiene magia")</code></pre></div>`,
                codigo: `item = {"nombre": "Espada", "daño": 45}

if "daño" in item:
    print("Daño:", item["daño"])      # Daño: 45

if "magia" not in item:
    print("Este item no tiene magia")`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>item</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            },            {
                title: `Listas de diccionarios: la base de toda app real`,
                dialogo: `<p>En casi toda aplicación real (videojuegos, redes sociales, apps), los datos son <strong>listas de diccionarios</strong>. Cada diccionario representa un objeto (usuario, producto, personaje), y la lista los agrupa.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">equipo = [
    {"nombre": "Ana",  "clase": "Maga",    "nivel": 15},
    {"nombre": "Luis", "clase": "Guerrero","nivel": 20},
    {"nombre": "Sara", "clase": "Arquera", "nivel": 18}
]

for miembro in equipo:
    print(miembro["nombre"], "es", miembro["clase"], "nivel", miembro["nivel"])</code></pre></div>`,
                codigo: `equipo = [
    {"nombre": "Ana",  "clase": "Maga",    "nivel": 15},
    {"nombre": "Luis", "clase": "Guerrero","nivel": 20},
    {"nombre": "Sara", "clase": "Arquera", "nivel": 18}
]

for miembro in equipo:
    print(miembro["nombre"], "es", miembro["clase"], "nivel", miembro["nivel"])`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>equipo</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Bucle <code>for</code>: la variable <code>miembro</code> tomará cada valor de la colección, uno por vuelta.`, line: 7 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué símbolo define un diccionario?", options: ["[]", "()", "{}", "<>"], answer: "{}" },
            { type: "multiple-choice", question: "Dado: `g = {'color': 'Rojo'} / print(g['color'])` ¿Qué imprime?", options: ["color", "Rojo", "False", "Error"], answer: "Rojo" },
            { type: "multiple-choice", question: "Dado: `d = {'hp': 10} / d['hp'] = 20` ¿Qué tiene `d['hp']` ahora?", options: ["10", "30", "20", "Error"], answer: "20" },
            { type: "multiple-choice", question: "¿Qué error lanza `p = {'mp': 25} / print(p[0])`?", options: ["TypeError", "IndexError", "KeyError: 0 no existe en el diccionario", "NameError"], answer: "KeyError: 0 no existe en el diccionario" },
            { type: "multiple-choice", question: "¿Cómo agregas una llave nueva 'poder' con valor 100 al dict D?", options: ["D.add('poder', 100)", "D['poder'] = 100", "D.append(100)", "D.poder = 100"], answer: "D['poder'] = 100" },
            { type: "multiple-choice", question: "Dado: `d = {} / d['ok'] = True / print(d['ok'])`", options: ["None", "Error", "True", "ok"], answer: "True" },
            { type: "multiple-choice", question: "¿Qué obtienes al hacer `for i in mi_diccionario:`?", options: ["Los valores", "Las llaves (nombres)", "Los pares llave-valor", "Los índices"], answer: "Las llaves (nombres)" },
            { type: "multiple-choice", question: "¿Qué método recorre llave y valor juntos?", options: [".keys()", ".values()", ".items()", ".pairs()"], answer: ".items()" },
            { type: "multiple-choice", question: "Dado: `d = {'a': 1} / print('b' in d)`", options: ["True", "False", "Error", "None"], answer: "False" },
            { type: "multiple-choice", question: "¿Para qué sirve una 'lista de diccionarios'?", options: ["No tiene uso práctico", "Para guardar múltiples objetos del mismo tipo", "Solo para juegos de cartas", "Para reemplazar las Listas normales"], answer: "Para guardar múltiples objetos del mismo tipo" }
        ]
    },
{ // Nivel 11
        title: "Textos con Superpoderes (Strings Avanzados)",
        lesson: [            {
                title: `Los strings son listas de letras`,
                dialogo: `<p>Un string no es solo texto: internamente Python lo trata casi igual que una lista de caracteres. Puedes acceder a cada letra por su posición, igual que en las listas.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">nombre = "Python"
print(nombre[0])    # P
print(nombre[3])    # h
print(nombre[-1])   # n  (último carácter)
print(len(nombre))  # 6</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Importante: los strings son INMUTABLES</strong>
                    <p class="text-sm">A diferencia de las listas, NO puedes cambiar una letra individual. <code>nombre[0] = "X"</code> dará un <code>TypeError</code>. Para modificar un string, debes crear uno nuevo.</p>
                </div>`,
                codigo: `nombre = "Python"
print(nombre[0])    # P
print(nombre[3])    # h
print(nombre[-1])   # n  (último carácter)
print(len(nombre))  # 6`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 }
                ]
            },            {
                title: `Cortando strings: Slicing`,
                dialogo: `<p>El <strong>slicing</strong> te permite cortar un pedazo del string (o de una lista). La sintaxis es <code>[inicio:fin]</code>, donde el inicio se incluye pero el fin NO.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">texto = "Verdadera Academia"
print(texto[0:9])    # Verdadera  (del 0 al 8)
print(texto[10:])    # Academia   (del 10 hasta el final)
print(texto[:9])     # Verdadera  (desde el inicio hasta el 8)
print(texto[-8:])    # Academia   (últimos 8 caracteres)</code></pre></div>`,
                codigo: `texto = "Verdadera Academia"
print(texto[0:9])    # Verdadera  (del 0 al 8)
print(texto[10:])    # Academia   (del 10 hasta el final)
print(texto[:9])     # Verdadera  (desde el inicio hasta el 8)
print(texto[-8:])    # Academia   (últimos 8 caracteres)`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>texto</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 }
                ]
            },            {
                title: `f-strings: la forma moderna de combinar texto y variables`,
                dialogo: `<p>Antes unir texto con variables era tedioso: <code>"Hola " + nombre + ", tienes " + str(edad) + " años"</code>. Las <strong>f-strings</strong> hacen lo mismo en una línea limpia:</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">nombre = "Steven"
nivel = 42
hp = 350.5

# Pon una 'f' antes de las comillas, y las variables van en {}
print(f"Jugador: {nombre} | Nivel: {nivel} | HP: {hp}")
# Jugador: Steven | Nivel: 42 | HP: 350.5

# Incluso puedes hacer operaciones dentro:
print(f"El doble de tu nivel es {nivel * 2}")</code></pre></div>`,
                codigo: `nombre = "Steven"
nivel = 42
hp = 350.5

# Pon una 'f' antes de las comillas, y las variables van en {}
print(f"Jugador: {nombre} | Nivel: {nivel} | HP: {hp}")
# Jugador: Steven | Nivel: 42 | HP: 350.5

# Incluso puedes hacer operaciones dentro:
print(f"El doble de tu nivel es {nivel * 2}")`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>nivel</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>hp</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            },            {
                title: `Métodos útiles de strings`,
                dialogo: `<p>Los strings vienen con herramientas integradas (métodos) para transformarlos fácilmente:</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">frase = "  hola mundo  "

print(frase.upper())      # "  HOLA MUNDO  "
print(frase.lower())      # "  hola mundo  "
print(frase.strip())      # "hola mundo"  (elimina espacios del borde)
print(frase.strip().capitalize())  # "Hola mundo"

# Reemplazar partes:
texto = "Me gusta Python"
print(texto.replace("Python", "programar"))  # Me gusta programar</code></pre></div>`,
                codigo: `frase = "  hola mundo  "

print(frase.upper())      # "  HOLA MUNDO  "
print(frase.lower())      # "  hola mundo  "
print(frase.strip())      # "hola mundo"  (elimina espacios del borde)
print(frase.strip().capitalize())  # "Hola mundo"

# Reemplazar partes:
texto = "Me gusta Python"
print(texto.replace("Python", "programar"))  # Me gusta programar`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>frase</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 },
                    { text: `Se asigna un valor a <code>texto</code>. Esto queda guardado en memoria para usarse después.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            },            {
                title: `Dividir y unir strings`,
                dialogo: `<p><code>.split()</code> convierte un string en una lista, dividiéndolo por el carácter que le indiques. Y <code>.join()</code> hace lo contrario: une una lista en un string.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Dividir:
equipos = "Mario,Luigi,Peach,Toad"
lista = equipos.split(",")
print(lista)   # ['Mario', 'Luigi', 'Peach', 'Toad']
print(lista[2])  # Peach

# Unir de vuelta:
unido = " - ".join(lista)
print(unido)   # Mario - Luigi - Peach - Toad</code></pre></div>`,
                codigo: `# Dividir:
equipos = "Mario,Luigi,Peach,Toad"
lista = equipos.split(",")
print(lista)   # ['Mario', 'Luigi', 'Peach', 'Toad']
print(lista[2])  # Peach

# Unir de vuelta:
unido = " - ".join(lista)
print(unido)   # Mario - Luigi - Peach - Toad`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>equipos</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>lista</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `Se asigna un valor a <code>unido</code>. Esto queda guardado en memoria para usarse después.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "Dado: `t = 'Gato' / print(t[-1])` ¿Qué imprime?", options: ["G", "a", "t", "o"], answer: "o" },
            { type: "multiple-choice", question: "¿Por qué falla `texto[0] = 'M'` en un string?", options: ["Por las comillas", "Los strings son inmutables, no se pueden cambiar letra por letra", "Falta índice", "TypeError de tipo"], answer: "Los strings son inmutables, no se pueden cambiar letra por letra" },
            { type: "multiple-choice", question: "Dado: `w = 'ABCDE' / print(w[1:4])` ¿Qué imprime?", options: ["ABCD", "BCD", "ABC", "BCDE"], answer: "BCD" },
            { type: "multiple-choice", question: "¿Qué hace la 'f' en `f'Hola {nombre}'`?", options: ["Indica función", "Permite inyectar variables dentro del texto con {}", "Da error", "Formatea como float"], answer: "Permite inyectar variables dentro del texto con {}" },
            { type: "multiple-choice", question: "¿Qué método convierte todo a minúsculas?", options: [".lower()", ".upper()", ".strip()", ".small()"], answer: ".lower()" },
            { type: "multiple-choice", question: "Dado: `j = 'H,O,L,A' / k = j.split(',') / print(k[0])`", options: ["H", "H,O", "L", "A"], answer: "H" },
            { type: "multiple-choice", question: "¿Para qué sirve `.split(',')`?", options: ["Divide el string en una lista usando la coma como separador", "Suma strings", "Elimina comas del texto", "Convierte a número"], answer: "Divide el string en una lista usando la coma como separador" },
            { type: "multiple-choice", question: "Dado: `f = f'1 + 1 = {1+1}' / print(f)`", options: ["1 + 1 = {1+1}", "1 + 1 = 2", "Error", "11=11"], answer: "1 + 1 = 2" },
            { type: "multiple-choice", question: "En slicing `[1:4]` ¿el índice 4 está incluido?", options: ["Sí siempre", "No, se corta justo antes del índice final", "Solo en listas", "Depende"], answer: "No, se corta justo antes del índice final" },
            { type: "multiple-choice", question: "Dado: `x = 'Luz' * 2` ¿Qué es x?", options: ["Error", "LuzLuz", "Luz2", "Luz Luz"], answer: "LuzLuz" }
        ]
    },
    { // Nivel 12
        title: "Más Colecciones (Tuplas y Sets)",
        lesson: [            {
                title: `¿Cuándo NO quieres que los datos cambien? Tuplas`,
                dialogo: `<p>Las listas son modificables: puedes agregar, quitar o cambiar elementos. Pero a veces tienes datos que <strong>nunca deben cambiar</strong> (coordenadas GPS, los días de la semana, los colores de un semáforo). Para eso están las <strong>Tuplas</strong>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Las tuplas usan paréntesis
dias = ("Lunes", "Martes", "Miércoles", "Jueves", "Viernes")
coordenadas = (14.5, -90.2)

# Puedes leerlas igual que listas:
print(dias[0])      # Lunes
print(dias[-1])     # Viernes

# Pero NO puedes modificarlas:
# dias[0] = "Domingo"  ← TypeError: no se puede</code></pre></div>
                <p>Las tuplas son más rápidas que las listas y protegen tus datos de cambios accidentales.</p>`,
                codigo: `# Las tuplas usan paréntesis
dias = ("Lunes", "Martes", "Miércoles", "Jueves", "Viernes")
coordenadas = (14.5, -90.2)

# Puedes leerlas igual que listas:
print(dias[0])      # Lunes
print(dias[-1])     # Viernes

# Pero NO puedes modificarlas:
# dias[0] = "Domingo"  ← TypeError: no se puede`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>dias</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>coordenadas</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            },            {
                title: `Sets: la colección sin duplicados`,
                dialogo: `<p>Un <strong>Set</strong> es una colección que tiene un superpoder: <strong>automáticamente elimina duplicados</strong>. Si agregas el mismo valor dos veces, solo lo guarda una.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Limpiar duplicados de una lista:
votos = [1, 2, 1, 3, 2, 2, 4, 1]
votos_unicos = set(votos)
print(votos_unicos)   # {1, 2, 3, 4} — sin repetidos

# Crear un set directamente con { }:
frutas = {"Manzana", "Pera", "Manzana", "Uva"}
print(frutas)   # {'Manzana', 'Pera', 'Uva'}</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Cuidado:</strong>
                    <p class="text-sm">Los Sets NO tienen orden fijo ni índices. No puedes hacer <code>mi_set[0]</code>. Sin embargo, puedes verificar si algo está dentro con <code>in</code>.</p>
                </div>`,
                codigo: `# Limpiar duplicados de una lista:
votos = [1, 2, 1, 3, 2, 2, 4, 1]
votos_unicos = set(votos)
print(votos_unicos)   # {1, 2, 3, 4} — sin repetidos

# Crear un set directamente con { }:
frutas = {"Manzana", "Pera", "Manzana", "Uva"}
print(frutas)   # {'Manzana', 'Pera', 'Uva'}`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>votos</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>votos_unicos</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Se asigna un valor a <code>frutas</code>. Esto queda guardado en memoria para usarse después.`, line: 7 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 }
                ]
            },            {
                title: `Operaciones de Sets (Matemática de Conjuntos)`,
                dialogo: `<p>Los Sets permiten operaciones matemáticas de conjuntos, muy útiles para comparar grupos de datos.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">grupo_a = {1, 2, 3, 4}
grupo_b = {3, 4, 5, 6}

# Unión (todos los elementos de ambos):
print(grupo_a.union(grupo_b))         # {1, 2, 3, 4, 5, 6}

# Intersección (solo los que están en AMBOS):
print(grupo_a.intersection(grupo_b))  # {3, 4}

# Diferencia (los de A que NO están en B):
print(grupo_a.difference(grupo_b))    # {1, 2}</code></pre></div>`,
                codigo: `grupo_a = {1, 2, 3, 4}
grupo_b = {3, 4, 5, 6}

# Unión (todos los elementos de ambos):
print(grupo_a.union(grupo_b))         # {1, 2, 3, 4, 5, 6}

# Intersección (solo los que están en AMBOS):
print(grupo_a.intersection(grupo_b))  # {3, 4}

# Diferencia (los de A que NO están en B):
print(grupo_a.difference(grupo_b))    # {1, 2}`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>grupo_a</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>grupo_b</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 11 }
                ]
            },            {
                title: `Comparando las 4 colecciones`,
                dialogo: `<p>Python tiene 4 tipos de colecciones. Cada una tiene su función:</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">lista =       [1, 2, 2, 3]    # Ordenada, mutable, permite duplicados
tupla =       (1, 2, 2, 3)    # Ordenada, INMUTABLE, permite duplicados
set_col =     {1, 2, 3}       # Sin orden, mutable, SIN duplicados
diccionario = {"a": 1, "b": 2} # Sin orden (en orden de inserción), mutable, llaves únicas</code></pre></div>
                <p>La regla práctica:</p>
                <ul class="ml-5 mt-2 space-y-2 list-disc">
                    <li>¿Datos que cambian? → <strong>Lista</strong></li>
                    <li>¿Datos fijos que no cambiarán? → <strong>Tupla</strong></li>
                    <li>¿Necesitas eliminar duplicados? → <strong>Set</strong></li>
                    <li>¿Datos con nombre clave-valor? → <strong>Diccionario</strong></li>
                </ul>`,
                codigo: `lista =       [1, 2, 2, 3]    # Ordenada, mutable, permite duplicados
tupla =       (1, 2, 2, 3)    # Ordenada, INMUTABLE, permite duplicados
set_col =     {1, 2, 3}       # Sin orden, mutable, SIN duplicados
diccionario = {"a": 1, "b": 2} # Sin orden (en orden de inserción), mutable, llaves únicas`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>lista</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>tupla</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>set_col</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>diccionario</code>. Esto queda guardado en memoria para usarse después.`, line: 4 }
                ]
            },            {
                title: `Convirtiendo entre colecciones`,
                dialogo: `<p>Puedes convertir entre tipos de colecciones fácilmente con funciones de conversión. Esto es muy útil en la práctica.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Lista con duplicados → Set para limpiar → Lista de nuevo
numeros = [1, 2, 2, 3, 3, 3, 4]
sin_duplicados = list(set(numeros))
print(sin_duplicados)   # [1, 2, 3, 4]

# Lista → Tupla (para protegerla):
colores = ["Rojo", "Verde", "Azul"]
colores_fijos = tuple(colores)
print(colores_fijos)    # ('Rojo', 'Verde', 'Azul')</code></pre></div>`,
                codigo: `# Lista con duplicados → Set para limpiar → Lista de nuevo
numeros = [1, 2, 2, 3, 3, 3, 4]
sin_duplicados = list(set(numeros))
print(sin_duplicados)   # [1, 2, 3, 4]

# Lista → Tupla (para protegerla):
colores = ["Rojo", "Verde", "Azul"]
colores_fijos = tuple(colores)
print(colores_fijos)    # ('Rojo', 'Verde', 'Azul')`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>numeros</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>sin_duplicados</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Se asigna un valor a <code>colores</code>. Esto queda guardado en memoria para usarse después.`, line: 7 },
                    { text: `Se asigna un valor a <code>colores_fijos</code>. Esto queda guardado en memoria para usarse después.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué símbolo define una Tupla?", options: ["[]", "{}", "()", "//"], answer: "()" },
            { type: "multiple-choice", question: "¿Cuál es la diferencia clave entre Lista y Tupla?", options: ["La Tupla no permite cambiar sus datos", "Las Listas son más lentas", "La Tupla solo guarda números", "Son iguales"], answer: "La Tupla no permite cambiar sus datos" },
            { type: "multiple-choice", question: "Dado: `c = (5, 10) / c.append(15)` ¿Qué pasa?", options: ["Agrega 15", "Error: las Tuplas no tienen .append()", "Se convierte en lista", "(5, 10, 15)"], answer: "Error: las Tuplas no tienen .append()" },
            { type: "multiple-choice", question: "¿Qué hace `set([1, 2, 2, 3])` automáticamente?", options: ["Ordena la lista", "Elimina los duplicados, quedando {1, 2, 3}", "Suma los elementos", "Crea un diccionario"], answer: "Elimina los duplicados, quedando {1, 2, 3}" },
            { type: "multiple-choice", question: "Dado: `s = {5, 0, 1}` sin dos puntos. ¿Qué es esto?", options: ["Diccionario mal hecho", "Un Set", "Error de sintaxis", "Una Tupla"], answer: "Un Set" },
            { type: "multiple-choice", question: "Dado: `nums = {1, 1, 2} / print(len(nums))`", options: ["3", "2", "1", "Error"], answer: "2" },
            { type: "multiple-choice", question: "¿Puedes hacer `mi_set[0]` en un Set?", options: ["Sí, es el primer elemento", "No, los Sets no tienen índices", "Solo con números", "Solo en Python 3"], answer: "No, los Sets no tienen índices" },
            { type: "multiple-choice", question: "¿Cuál usarías para los días de la semana que nunca cambiarán?", options: ["Lista", "Diccionario", "Set", "Tupla"], answer: "Tupla" },
            { type: "multiple-choice", question: "¿`{1, 2} union {2, 3}` nos da...?", options: ["{1, 2, 3, 4}", "{2}", "{1, 2, 3}", "Error"], answer: "{1, 2, 3}" },
            { type: "multiple-choice", question: "Dado: `x = set([1,2,2]) / y = list(x) / print(y)`", options: ["[1,2,2]", "[1, 2]", "Error", "122"], answer: "[1, 2]" }
        ]
    },
    { // Nivel 13
        title: "Cacería de Errores (try / except)",
        lesson: [            {
                title: `Cuando el usuario hace cosas inesperadas`,
                dialogo: `<p>Tu código puede estar perfecto, pero el usuario siempre puede hacer algo que no esperabas. Si le pides un número y escribe "hamburgesa", tu programa se cae con letras rojas.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Sin protección: el programa muere si el usuario escribe texto
edad = int(input("¿Cuántos años tienes? "))
# Si el usuario escribe "veinte" → ValueError y el programa se apaga</code></pre></div>
                <p>Los programas profesionales nunca deben cerrarse bruscamente por el error de un usuario. Para eso existe el manejo de errores.</p>`,
                codigo: `# Sin protección: el programa muere si el usuario escribe texto
edad = int(input("¿Cuántos años tienes? "))
# Si el usuario escribe "veinte" → ValueError y el programa se apaga`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>edad</code>. Esto queda guardado en memoria para usarse después.`, line: 2 }
                ]
            },            {
                title: `El escudo protector: try / except`,
                dialogo: `<p>Envuelves el código peligroso en un bloque <code>try</code> (intentar), y en el bloque <code>except</code> defines qué hacer si algo falla. Es como una red de seguridad bajo un trapecista.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">try:
    edad = int(input("¿Cuántos años tienes? "))
    print("Tienes", edad, "años.")
except:
    print("Eso no es un número válido.")</code></pre></div>
                <p>Si el código dentro del <code>try</code> falla en cualquier punto, Python salta directamente al <code>except</code> sin cerrar el programa.</p>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Importante:</strong>
                    <p class="text-sm">Un <code>try</code> sin <code>except</code> dará error de sintaxis. Siempre van en pareja.</p>
                </div>`,
                codigo: `try:
    edad = int(input("¿Cuántos años tienes? "))
    print("Tienes", edad, "años.")
except:
    print("Eso no es un número válido.")`,
                tourSteps: [
                    { text: `<code>try</code>: Python intentará ejecutar lo que está dentro. Si ocurre un error, saltará al bloque <code>except</code>.`, line: 1 },
                    { text: `Se asigna un valor a <code>edad</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `Bloque <code>except</code>: captura el error y ejecuta este código como respuesta controlada.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 5 }
                ]
            },            {
                title: `Tipos de errores específicos`,
                dialogo: `<p>Puedes atrapar tipos específicos de error para dar mensajes más útiles. Algunos de los más comunes:</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">try:
    numero = int(input("Dame un número: "))
    resultado = 100 / numero
    print("100 /", numero, "=", resultado)

except ValueError:
    print("Error: debes escribir un número, no texto.")

except ZeroDivisionError:
    print("Error: no puedes dividir entre cero.")</code></pre></div>
                <p>Si el usuario escribe "abc", cae en <code>ValueError</code>. Si escribe 0, cae en <code>ZeroDivisionError</code>. Cada error tiene su mensaje personalizado.</p>`,
                codigo: `try:
    numero = int(input("Dame un número: "))
    resultado = 100 / numero
    print("100 /", numero, "=", resultado)

except ValueError:
    print("Error: debes escribir un número, no texto.")

except ZeroDivisionError:
    print("Error: no puedes dividir entre cero.")`,
                tourSteps: [
                    { text: `<code>try</code>: Python intentará ejecutar lo que está dentro. Si ocurre un error, saltará al bloque <code>except</code>.`, line: 1 },
                    { text: `Se asigna un valor a <code>numero</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>resultado</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Bloque <code>except</code>: captura el error y ejecuta este código como respuesta controlada.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 },
                    { text: `Bloque <code>except</code>: captura el error y ejecuta este código como respuesta controlada.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            },
            {
                title: "El bloque `finally`: siempre se ejecuta",
                content: `<p>Existe un tercer bloque opcional: <code>finally</code>. El código ahí siempre se ejecuta, sin importar si hubo error o no. Útil para limpiar recursos o mostrar mensajes de cierre.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">try:
    x = int(input("Número: "))
    print(x * 2)
except ValueError:
    print("No era un número.")
finally:
    print("Gracias por usar el programa.")  # Siempre corre</code></pre></div>`
            },            {
                title: `El truco: While + try para forzar entrada correcta`,
                dialogo: `<p>Un patrón muy útil en aplicaciones reales: repetir el input hasta que el usuario escriba algo válido.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">while True:
    try:
        edad = int(input("Ingresa tu edad: "))
        break  # Si llegó aquí sin error, salimos del bucle
    except ValueError:
        print("Eso no es válido. Intenta de nuevo.")</code></pre></div>
                <p>El programa seguirá preguntando hasta que el usuario escriba un número real. Una vez que lo haga, el <code>break</code> termina el bucle.</p>`,
                codigo: `while True:
    try:
        edad = int(input("Ingresa tu edad: "))
        break  # Si llegó aquí sin error, salimos del bucle
    except ValueError:
        print("Eso no es válido. Intenta de nuevo.")`,
                tourSteps: [
                    { text: `Bucle <code>while</code>: repetirá el bloque indentado mientras la condición sea <code>True</code>.`, line: 1 },
                    { text: `<code>try</code>: Python intentará ejecutar lo que está dentro. Si ocurre un error, saltará al bloque <code>except</code>.`, line: 2 },
                    { text: `Se asigna un valor a <code>edad</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Bloque <code>except</code>: captura el error y ejecuta este código como respuesta controlada.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué pasa si el usuario escribe texto donde se espera `int(input())`?", options: ["Python convierte automáticamente", "ValueError y el programa se cierra", "Se guarda como 0", "Se ignora"], answer: "ValueError y el programa se cierra" },
            { type: "multiple-choice", question: "¿Para qué sirve el bloque `try`?", options: ["Para probar código peligroso sin que el programa se cierre en error", "Para encriptar el código", "Para reintentar para siempre", "Para definir funciones"], answer: "Para probar código peligroso sin que el programa se cierre en error" },
            { type: "multiple-choice", question: "Dado: `try: print(10/0) / except: print('E')` ¿Qué imprime?", options: ["10", "0", "E", "Error rojo"], answer: "E" },
            { type: "multiple-choice", question: "¿Qué hace el bloque `except:` básico (sin tipo)?", options: ["Solo captura ValueError", "Captura CUALQUIER tipo de error", "Captura solo ZeroDivisionError", "No funciona solo"], answer: "Captura CUALQUIER tipo de error" },
            { type: "multiple-choice", question: "¿Qué error ocurre al dividir 10 entre 0?", options: ["ValueError", "NameError", "ZeroDivisionError", "IndexError"], answer: "ZeroDivisionError" },
            { type: "multiple-choice", question: "¿Puedes poner varios `except` para diferentes tipos de error?", options: ["No, solo uno", "Sí, uno por cada tipo de error", "Solo dos máximo", "Solo con ValueError"], answer: "Sí, uno por cada tipo de error" },
            { type: "multiple-choice", question: "Dado: `try: x=10 / except: print('F') / print('V')` ¿Qué imprime?", options: ["F", "V", "F y V", "Nada"], answer: "V" },
            { type: "multiple-choice", question: "¿Puede existir un `try` sin su `except` correspondiente?", options: ["Sí, es opcional", "No, es obligatorio tener un except", "Solo en Python 3.10+", "Solo con finally"], answer: "No, es obligatorio tener un except" },
            { type: "multiple-choice", question: "¿Qué hace el bloque `finally`?", options: ["Solo corre si hubo error", "Solo corre si no hubo error", "Siempre corre, haya error o no", "Reinicia el try"], answer: "Siempre corre, haya error o no" },
            { type: "multiple-choice", question: "`except ValueError:` ¿atrapa también un ZeroDivisionError?", options: ["Sí, atrapa todo", "No, cada except solo atrapa su tipo específico", "Solo si están en el mismo try", "Depende de Python"], answer: "No, cada except solo atrapa su tipo específico" }
        ]
    },
    { // Nivel 14
        title: "Construyendo Moldes (Clases - POO Básica)",
        lesson: [            {
                title: `¿Por qué necesitamos Clases?`,
                dialogo: `<p>Imagina que tienes que crear 100 personajes para tu juego, cada uno con nombre, vida, nivel y arma. Con lo que sabemos, necesitarías 4 diccionarios o 4 listas por personaje. Las <strong>Clases</strong> son moldes de galleta: defines la forma una vez y puedes crear mil galletas (objetos) con esa misma forma.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Sin Clases: repetitivo y propenso a errores
personaje1 = {"nombre": "Ana", "vida": 100, "nivel": 1}
personaje2 = {"nombre": "Luis", "vida": 100, "nivel": 1}
# x100...

# Con Clases: definir una vez, usar muchas
class Personaje:
    pass  # (lo completaremos en la siguiente lección)</code></pre></div>`,
                codigo: `# Sin Clases: repetitivo y propenso a errores
personaje1 = {"nombre": "Ana", "vida": 100, "nivel": 1}
personaje2 = {"nombre": "Luis", "vida": 100, "nivel": 1}
# x100...

# Con Clases: definir una vez, usar muchas
class Personaje:
    pass  # (lo completaremos en la siguiente lección)`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>personaje1</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>personaje2</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se define la clase <code>Personaje</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 7 }
                ]
            },            {
                title: `Creando una Clase básica y sus instancias`,
                dialogo: `<p>La palabra <code>class</code> seguida del nombre (por convención con <strong>Mayúscula inicial</strong>) crea el molde. Para crear un objeto (instancia) a partir de ese molde, lo llamas como si fuera una función.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Personaje:
    vida = 100
    nivel = 1

# Creando objetos (instancias) del molde:
jugador1 = Personaje()
jugador2 = Personaje()

print(jugador1.vida)   # 100
print(jugador2.nivel)  # 1</code></pre></div>
                <p>El punto (<code>.</code>) es el operador de acceso. <code>jugador1.vida</code> significa "la propiedad 'vida' que pertenece a jugador1".</p>`,
                codigo: `class Personaje:
    vida = 100
    nivel = 1

# Creando objetos (instancias) del molde:
jugador1 = Personaje()
jugador2 = Personaje()

print(jugador1.vida)   # 100
print(jugador2.nivel)  # 1`,
                tourSteps: [
                    { text: `Se define la clase <code>Personaje</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se asigna un valor a <code>vida</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Se asigna un valor a <code>nivel</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>jugador1</code>. Esto queda guardado en memoria para usarse después.`, line: 6 },
                    { text: `Se asigna un valor a <code>jugador2</code>. Esto queda guardado en memoria para usarse después.`, line: 7 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            },            {
                title: `El constructor __init__: personalizar al nacer`,
                dialogo: `<p>Con el código anterior, todos los personajes nacen igual (vida=100, nivel=1). El <code>__init__</code> es una función especial que se ejecuta automáticamente cuando creas un objeto, y te permite darle valores únicos a cada uno.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Guerrero:
    def __init__(self, nombre, vida):
        self.nombre = nombre   # Guarda el nombre en ESTE objeto
        self.vida = vida       # Guarda la vida en ESTE objeto

guerrero1 = Guerrero("Ana", 150)
guerrero2 = Guerrero("Luis", 80)

print(guerrero1.nombre, guerrero1.vida)  # Ana 150
print(guerrero2.nombre, guerrero2.vida)  # Luis 80</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Escribir <code>def init(self)</code> sin los dobles guiones bajos es un error silencioso: Python no lo tomará como el constructor especial. Debe ser <code>def __init__(self)</code>.</p>
                </div>`,
                codigo: `class Guerrero:
    def __init__(self, nombre, vida):
        self.nombre = nombre   # Guarda el nombre en ESTE objeto
        self.vida = vida       # Guarda la vida en ESTE objeto

guerrero1 = Guerrero("Ana", 150)
guerrero2 = Guerrero("Luis", 80)

print(guerrero1.nombre, guerrero1.vida)  # Ana 150
print(guerrero2.nombre, guerrero2.vida)  # Luis 80`,
                tourSteps: [
                    { text: `Se define la clase <code>Guerrero</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `Se asigna un valor a <code>self.nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>self.vida</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se asigna un valor a <code>guerrero1</code>. Esto queda guardado en memoria para usarse después.`, line: 6 },
                    { text: `Se asigna un valor a <code>guerrero2</code>. Esto queda guardado en memoria para usarse después.`, line: 7 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            },
            {
                title: "¿Qué es `self`?",
                content: `<p><code>self</code> se refiere al objeto actual. Cuando creas <code>guerrero1 = Guerrero("Ana", 150)</code>, dentro del <code>__init__</code>, <code>self</code> ES <code>guerrero1</code>. Por eso <code>self.nombre = nombre</code> guarda el nombre dentro de ese objeto específico.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Mago:
    def __init__(self, nombre, mana):
        self.nombre = nombre
        self.mana = mana

mago1 = Mago("Merlin", 500)
mago2 = Mago("Gandalf", 900)

# Cada objeto tiene SU PROPIA copia de los atributos:
mago1.mana = 0   # Solo afecta a mago1
print(mago2.mana)  # 900 — mago2 no cambió</code></pre></div>`
            },            {
                title: `Objetos independientes: modificar uno no afecta al otro`,
                dialogo: `<p>Cada objeto creado con una clase tiene su <strong>propia memoria</strong>. Cambiar un atributo de <code>jugador1</code> no afecta a <code>jugador2</code>, aunque vengan del mismo molde.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Enemigo:
    def __init__(self, hp):
        self.hp = hp

slime1 = Enemigo(50)
slime2 = Enemigo(50)

slime1.hp -= 30   # El jugador golpeó a slime1
print(slime1.hp)  # 20
print(slime2.hp)  # 50 — ¡intacto!</code></pre></div>`,
                codigo: `class Enemigo:
    def __init__(self, hp):
        self.hp = hp

slime1 = Enemigo(50)
slime2 = Enemigo(50)

slime1.hp -= 30   # El jugador golpeó a slime1
print(slime1.hp)  # 20
print(slime2.hp)  # 50 — ¡intacto!`,
                tourSteps: [
                    { text: `Se define la clase <code>Enemigo</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `Se asigna un valor a <code>self.hp</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>slime1</code>. Esto queda guardado en memoria para usarse después.`, line: 5 },
                    { text: `Se asigna un valor a <code>slime2</code>. Esto queda guardado en memoria para usarse después.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Para qué sirven las Clases en POO?", options: ["Para hacer variables globales", "Como moldes para crear múltiples objetos con la misma estructura", "Para hacer bucles más rápidos", "Para guardar text en disco"], answer: "Como moldes para crear múltiples objetos con la misma estructura" },
            { type: "multiple-choice", question: "¿Cómo se diferencia una Clase de una variable por convención?", options: ["Las Clases usan comillas", "Las Clases inician con MAYÚSCULA: `class Jugador:`", "Las Clases tienen dos puntos al final", "No hay diferencia visual"], answer: "Las Clases inician con MAYÚSCULA: `class Jugador:`" },
            { type: "multiple-choice", question: "Dado: `class G: / hp=5 / g = G() / print(g.hp)` ¿Qué imprime?", options: ["G", "5", "hp", "Error"], answer: "5" },
            { type: "multiple-choice", question: "¿Son `obj1 = Enemigo()` y `obj2 = Enemigo()` el mismo objeto?", options: ["Sí, son el mismo", "No, son objetos independientes del mismo molde", "obj2 reemplaza a obj1", "Depende del nombre"], answer: "No, son objetos independientes del mismo molde" },
            { type: "multiple-choice", question: "¿Qué representa `self` dentro de una Clase?", options: ["Un string especial", "El objeto actual sobre el que se opera", "El nombre de la clase", "Un parámetro opcional"], answer: "El objeto actual sobre el que se opera" },
            { type: "multiple-choice", question: "Encuentra el problema: `class Carro: / def init(self, color): / self.c = color`", options: ["color no puede ser string", "Debe ser `__init__` con dobles guiones bajos", "self no se puede usar", "No hay error"], answer: "Debe ser `__init__` con dobles guiones bajos" },
            { type: "multiple-choice", question: "¿Para qué sirve `__init__`?", options: ["Para borrar el objeto", "Para ejecutarse automáticamente al crear el objeto y asignar valores iniciales", "Para imprimir el objeto", "Para comparar objetos"], answer: "Para ejecutarse automáticamente al crear el objeto y asignar valores iniciales" },
            { type: "multiple-choice", question: "Dado: `class X: / def __init__(self, i): / self.j = i / t = X(20) / print(t.j)` ¿Qué imprime?", options: ["i", "j", "20", "X"], answer: "20" },
            { type: "multiple-choice", question: "¿Qué hace `jugador1.vida = 0`?", options: ["Borra el objeto", "Modifica el atributo 'vida' solo de jugador1", "Afecta a todos los objetos", "Error de sintaxis"], answer: "Modifica el atributo 'vida' solo de jugador1" },
            { type: "multiple-choice", question: "Si `mago1.mana = 0` y luego haces `print(mago2.mana)` (mago2 tenía 900) ¿Qué imprime?", options: ["0", "None", "900", "Error"], answer: "900" }
        ]
    },
    { // Nivel 15
        title: "Objetos en Acción (Métodos de Clase)",
        lesson: [            {
                title: `Clases con acciones: los Métodos`,
                dialogo: `<p>En el nivel anterior, las Clases solo guardaban datos (atributos). Ahora les añadiremos <strong>acciones</strong>: funciones que viven dentro de la clase y que operan sobre sus propios datos. A estas funciones se les llama <strong>métodos</strong>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Guerrero:
    def __init__(self, nombre, vida):
        self.nombre = nombre
        self.vida = vida
    
    def gritar(self):          # Este es un método
        print(f"{self.nombre}: ¡POR LA GLORIA!")</code></pre></div>
                <p>Los métodos son funciones normales con una diferencia: el primer parámetro siempre debe ser <code>self</code>.</p>`,
                codigo: `class Guerrero:
    def __init__(self, nombre, vida):
        self.nombre = nombre
        self.vida = vida
    
    def gritar(self):          # Este es un método
        print(f"{self.nombre}: ¡POR LA GLORIA!")`,
                tourSteps: [
                    { text: `Se define la clase <code>Guerrero</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `Se asigna un valor a <code>self.nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>self.vida</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se define la función <code>gritar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            },            {
                title: `Métodos que modifican los atributos`,
                dialogo: `<p>Los métodos más poderosos son los que cambian los datos internos del objeto usando <code>self</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Jefe:
    def __init__(self, nombre):
        self.nombre = nombre
        self.hp = 1000
    
    def recibir_golpe(self, daño):
        self.hp -= daño
        if self.hp <= 0:
            print(f"{self.nombre} fue derrotado!")
        else:
            print(f"{self.nombre} tiene {self.hp} HP restantes.")

boss = Jefe("Dragón Oscuro")
boss.recibir_golpe(300)   # Dragón Oscuro tiene 700 HP restantes.
boss.recibir_golpe(800)   # Dragón Oscuro fue derrotado!</code></pre></div>`,
                codigo: `class Jefe:
    def __init__(self, nombre):
        self.nombre = nombre
        self.hp = 1000
    
    def recibir_golpe(self, daño):
        self.hp -= daño
        if self.hp <= 0:
            print(f"{self.nombre} fue derrotado!")
        else:
            print(f"{self.nombre} tiene {self.hp} HP restantes.")

boss = Jefe("Dragón Oscuro")
boss.recibir_golpe(300)   # Dragón Oscuro tiene 700 HP restantes.
boss.recibir_golpe(800)   # Dragón Oscuro fue derrotado!`,
                tourSteps: [
                    { text: `Se define la clase <code>Jefe</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `Se asigna un valor a <code>self.nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>self.hp</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se define la función <code>recibir_golpe()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 6 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 },
                    { text: `Bloque <code>else</code>: se ejecuta si ninguna condición anterior fue verdadera.`, line: 10 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 11 },
                    { text: `Se asigna un valor a <code>boss</code>. Esto queda guardado en memoria para usarse después.`, line: 13 }
                ]
            },            {
                title: `Métodos que devuelven datos`,
                dialogo: `<p>Los métodos también pueden usar <code>return</code> para devolver resultados calculados.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Jugador:
    def __init__(self, nombre, nivel):
        self.nombre = nombre
        self.nivel = nivel
    
    def esta_vivo(self):
        return self.nivel > 0
    
    def descripcion(self):
        return f"Jugador {self.nombre} en nivel {self.nivel}"

p = Jugador("Steven", 15)
print(p.esta_vivo())      # True
print(p.descripcion())    # Jugador Steven en nivel 15</code></pre></div>`,
                codigo: `class Jugador:
    def __init__(self, nombre, nivel):
        self.nombre = nombre
        self.nivel = nivel
    
    def esta_vivo(self):
        return self.nivel > 0
    
    def descripcion(self):
        return f"Jugador {self.nombre} en nivel {self.nivel}"

p = Jugador("Steven", 15)
print(p.esta_vivo())      # True
print(p.descripcion())    # Jugador Steven en nivel 15`,
                tourSteps: [
                    { text: `Se define la clase <code>Jugador</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `Se asigna un valor a <code>self.nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>self.nivel</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se define la función <code>esta_vivo()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 6 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 7 },
                    { text: `Se define la función <code>descripcion()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 9 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 10 },
                    { text: `Se asigna un valor a <code>p</code>. Esto queda guardado en memoria para usarse después.`, line: 12 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 13 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 14 }
                ]
            },
            {
                title: "Siempre: el primer parámetro es `self`",
                content: `<p>Cualquier función dentro de una Clase debe tener <code>self</code> como primer parámetro. Python lo pasará automáticamente cuando llames al método. Tú no lo escribes al llamarlo.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Robot:
    def __init__(self, modelo):
        self.modelo = modelo
    
    #  Definición mal: falta self
    # def hablar(texto):
    #     print(texto)
    
    #  Correcto: self primero, luego los parámetros extra
    def hablar(self, texto):
        print(f"Robot {self.modelo} dice: {texto}")

r = Robot("R2D2")
r.hablar("Beep boop!")   # Robot R2D2 dice: Beep boop!</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Olvidar <code>self</code> en el método dará <code>TypeError</code> al llamarlo. Python pasa el objeto automáticamente como primer argumento, y si no hay <code>self</code> para recibirlo, se confunde con los demás parámetros.</p>
                </div>`
            },            {
                title: `Ya usabas POO sin saberlo`,
                dialogo: `<p>¿Recuerdas <code>mi_lista.append("dato")</code>, o <code>texto.upper()</code>? El punto (<code>.</code>) antes del método significa que estás llamando una función que pertenece a ese objeto. <code>mi_lista</code> es un objeto de tipo List. <code>texto</code> es un objeto de tipo String. <strong>Todo en Python es un objeto.</strong></p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Esto que ya conoces... ES POO:
lista = [3, 1, 2]
lista.sort()          # Llamando el método .sort() del objeto lista
print(lista)          # [1, 2, 3]

texto = "hola"
print(texto.upper())  # Llamando el método .upper() del objeto texto</code></pre></div>`,
                codigo: `# Esto que ya conoces... ES POO:
lista = [3, 1, 2]
lista.sort()          # Llamando el método .sort() del objeto lista
print(lista)          # [1, 2, 3]

texto = "hola"
print(texto.upper())  # Llamando el método .upper() del objeto texto`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>lista</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Se asigna un valor a <code>texto</code>. Esto queda guardado en memoria para usarse después.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué diferencia un método de un atributo en una Clase?", options: ["El método es una variable, el atributo es una función", "El atributo guarda datos, el método es una acción/función", "Son lo mismo", "Los métodos no usan self"], answer: "El atributo guarda datos, el método es una acción/función" },
            { type: "multiple-choice", question: "Encuentra el error: `class T: / def test(x): print('hola')`", options: ["print falla", "Falta la indentación", "El primer parámetro debe ser `self`, no `x`", "No hay error"], answer: "El primer parámetro debe ser `self`, no `x`" },
            { type: "multiple-choice", question: "Dado: `class A: / def run(self): print('corro') / x = A() / x.run()`", options: ["Error grave", "Nada", "corro", "self"], answer: "corro" },
            { type: "multiple-choice", question: "¿Por qué `mi_lista.append()` es un ejemplo de POO?", options: ["No lo es", "append() es un método del objeto lista", "Crea una clase nueva", "Modifica Python internamente"], answer: "append() es un método del objeto lista" },
            { type: "multiple-choice", question: "Encuentra el error: `class P: / def _(self): self.n = 10 / def s(): print(n)`", options: ["s() no tiene self y usa n en vez de self.n", "El nombre _  es inválido", "self.n no existe", "No hay error"], answer: "s() no tiene self y usa n en vez de self.n" },
            { type: "multiple-choice", question: "Dado: `class Bot: / def p(self, dmg): print(dmg * 2) / z = Bot() / z.p(5)` ¿Qué imprime?", options: ["5", "10", "dmg", "Error"], answer: "10" },
            { type: "multiple-choice", question: "¿Puede un método llamar a otro método de la misma clase?", options: ["No, daría recursión infinita", "Sí, usando self.otro_metodo()", "Solo si son estáticos", "Solo fuera de la clase"], answer: "Sí, usando self.otro_metodo()" },
            { type: "multiple-choice", question: "Dado: `class Dog: / def bark(self): return 'Guau' / def do(self): return self.bark() / p = Dog() / print(p.do())`", options: ["None", "Guau", "do()", "Error: bark no es función"], answer: "Guau" },
            { type: "multiple-choice", question: "¿Es obligatorio el `__init__` en toda Clase?", options: ["Sí siempre", "No, Python pone uno vacío si falta", "Solo en Python 2", "Solo si hay parámetros"], answer: "No, Python pone uno vacío si falta" },
            { type: "multiple-choice", question: "¿Qué tipo de objeto es una Lista en Python internamente?", options: ["Una variable especial", "Un objeto de la clase `list` con sus métodos", "Un archivo binario", "Un módulo importado"], answer: "Un objeto de la clase `list` con sus métodos" }
        ]
    },
{ // Nivel 16
        title: "Heredando Superpoderes (Herencia POO)",
        lesson: [            {
                title: `El problema de repetir código en Clases`,
                dialogo: `<p>Tienes una clase <code>Guerrero</code> y quieres crear <code>Mago</code> y <code>Arquero</code>. Los tres tienen nombre, vida y nivel. ¿Vas a copiar esas propiedades en los tres? Si luego cambias algo común, tendrás que actualizarlo en 3 lugares.</p>
                <p>La <strong>Herencia</strong> permite que una clase "Hija" tome todo lo que tiene su clase "Padre", y solo aggregrás lo que sea único de esa clase hija.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># El Padre: contiene lo COMÚN a todos los personajes
class Personaje:
    def __init__(self, nombre, vida):
        self.nombre = nombre
        self.vida = vida
    
    def presentarse(self):
        print(f"Soy {self.nombre} con {self.vida} HP.")</code></pre></div>`,
                codigo: `# El Padre: contiene lo COMÚN a todos los personajes
class Personaje:
    def __init__(self, nombre, vida):
        self.nombre = nombre
        self.vida = vida
    
    def presentarse(self):
        print(f"Soy {self.nombre} con {self.vida} HP.")`,
                tourSteps: [
                    { text: `Se define la clase <code>Personaje</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 2 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 3 },
                    { text: `Se asigna un valor a <code>self.nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se asigna un valor a <code>self.vida</code>. Esto queda guardado en memoria para usarse después.`, line: 5 },
                    { text: `Se define la función <code>presentarse()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 7 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 }
                ]
            },            {
                title: `Creando Hijos con herencia`,
                dialogo: `<p>Para heredar, pones el nombre del Padre entre paréntesis al definir la clase Hija. La clase Hija automáticamente tendrá todos los métodos y atributos del Padre.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Guerrero(Personaje):    # Hereda de Personaje
    def atacar(self):
        print(f"{self.nombre} ataca con espada!")

class Mago(Personaje):        # Hereda de Personaje
    def lanzar_hechizo(self):
        print(f"{self.nombre} lanza ¡BOLA DE FUEGO!")

# Ambos usan el __init__ y presentarse() del Padre:
g = Guerrero("Ana", 200)
g.presentarse()    # Soy Ana con 200 HP.
g.atacar()         # Ana ataca con espada!

m = Mago("Luis", 120)
m.lanzar_hechizo() # Luis lanza ¡BOLA DE FUEGO!</code></pre></div>`,
                codigo: `class Guerrero(Personaje):    # Hereda de Personaje
    def atacar(self):
        print(f"{self.nombre} ataca con espada!")

class Mago(Personaje):        # Hereda de Personaje
    def lanzar_hechizo(self):
        print(f"{self.nombre} lanza ¡BOLA DE FUEGO!")

# Ambos usan el __init__ y presentarse() del Padre:
g = Guerrero("Ana", 200)
g.presentarse()    # Soy Ana con 200 HP.
g.atacar()         # Ana ataca con espada!

m = Mago("Luis", 120)
m.lanzar_hechizo() # Luis lanza ¡BOLA DE FUEGO!`,
                tourSteps: [
                    { text: `Se define la clase <code>Guerrero</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>atacar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `Se define la clase <code>Mago</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 5 },
                    { text: `Se define la función <code>lanzar_hechizo()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 },
                    { text: `Se asigna un valor a <code>g</code>. Esto queda guardado en memoria para usarse después.`, line: 10 },
                    { text: `Se asigna un valor a <code>m</code>. Esto queda guardado en memoria para usarse después.`, line: 14 }
                ]
            },            {
                title: `Sobrescribir métodos del Padre`,
                dialogo: `<p>Si la clase Hija define un método con el mismo nombre que el Padre, el método del Hijo <strong>gana</strong> y reemplaza al del padre para esa clase.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Animal:
    def hablar(self):
        print("...")

class Perro(Animal):
    def hablar(self):         # Sobrescribe al padre
        print("¡Guau!")

class Gato(Animal):
    def hablar(self):         # Sobrescribe al padre
        print("¡Miau!")

perro = Perro()
gato  = Gato()
perro.hablar()  # ¡Guau!
gato.hablar()   # ¡Miau!</code></pre></div>`,
                codigo: `class Animal:
    def hablar(self):
        print("...")

class Perro(Animal):
    def hablar(self):         # Sobrescribe al padre
        print("¡Guau!")

class Gato(Animal):
    def hablar(self):         # Sobrescribe al padre
        print("¡Miau!")

perro = Perro()
gato  = Gato()
perro.hablar()  # ¡Guau!
gato.hablar()   # ¡Miau!`,
                tourSteps: [
                    { text: `Se define la clase <code>Animal</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>hablar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `Se define la clase <code>Perro</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 5 },
                    { text: `Se define la función <code>hablar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 },
                    { text: `Se define la clase <code>Gato</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 9 },
                    { text: `Se define la función <code>hablar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 10 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 11 },
                    { text: `Se asigna un valor a <code>perro</code>. Esto queda guardado en memoria para usarse después.`, line: 13 },
                    { text: `Se asigna un valor a <code>gato</code>. Esto queda guardado en memoria para usarse después.`, line: 14 }
                ]
            },            {
                title: `super(): llamar al Padre desde el Hijo`,
                dialogo: `<p>A veces el Hijo quiere <strong>agregar</strong> funcionalidad al constructor del Padre sin reemplazarlo todo. <code>super()</code> te deja llamar al <code>__init__</code> del Padre desde el Hijo.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Personaje:
    def __init__(self, nombre, vida):
        self.nombre = nombre
        self.vida = vida

class Paladin(Personaje):
    def __init__(self, nombre, vida, fe):
        super().__init__(nombre, vida)   # Llama al Padre
        self.fe = fe                      # Agrega lo suyo

p = Paladin("Sara", 300, 100)
print(p.nombre, p.vida, p.fe)  # Sara 300 100</code></pre></div>`,
                codigo: `class Personaje:
    def __init__(self, nombre, vida):
        self.nombre = nombre
        self.vida = vida

class Paladin(Personaje):
    def __init__(self, nombre, vida, fe):
        super().__init__(nombre, vida)   # Llama al Padre
        self.fe = fe                      # Agrega lo suyo

p = Paladin("Sara", 300, 100)
print(p.nombre, p.vida, p.fe)  # Sara 300 100`,
                tourSteps: [
                    { text: `Se define la clase <code>Personaje</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `Se asigna un valor a <code>self.nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `Se asigna un valor a <code>self.vida</code>. Esto queda guardado en memoria para usarse después.`, line: 4 },
                    { text: `Se define la clase <code>Paladin</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 6 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 7 },
                    { text: `Se asigna un valor a <code>self.fe</code>. Esto queda guardado en memoria para usarse después.`, line: 9 },
                    { text: `Se asigna un valor a <code>p</code>. Esto queda guardado en memoria para usarse después.`, line: 11 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 12 }
                ]
            },            {
                title: `La ventaja real de la herencia`,
                dialogo: `<p>Si tienes 10 tipos de enemigos y todos heredan de <code>Enemigo</code>, y encuentras un bug en el método <code>morir()</code>, lo arreglas en un solo lugar y todos los 10 tipos lo heredan corregido automáticamente.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">class Enemigo:
    def morir(self):
        print(f"{self.nombre} fue derrotado. +{self.xp} XP!")

class Goblin(Enemigo):
    def __init__(self):   self.nombre = "Goblin"; self.xp = 10

class Orco(Enemigo):
    def __init__(self):   self.nombre = "Orco";   self.xp = 25

class Dragón(Enemigo):
    def __init__(self):   self.nombre = "Dragón"; self.xp = 500

# Los 3 heredan morir() sin repetir código:
Goblin().morir()   # Goblin fue derrotado. +10 XP!
Orco().morir()     # Orco fue derrotado. +25 XP!
Dragón().morir()   # Dragón fue derrotado. +500 XP!</code></pre></div>`,
                codigo: `class Enemigo:
    def morir(self):
        print(f"{self.nombre} fue derrotado. +{self.xp} XP!")

class Goblin(Enemigo):
    def __init__(self):   self.nombre = "Goblin"; self.xp = 10

class Orco(Enemigo):
    def __init__(self):   self.nombre = "Orco";   self.xp = 25

class Dragón(Enemigo):
    def __init__(self):   self.nombre = "Dragón"; self.xp = 500

# Los 3 heredan morir() sin repetir código:
Goblin().morir()   # Goblin fue derrotado. +10 XP!
Orco().morir()     # Orco fue derrotado. +25 XP!
Dragón().morir()   # Dragón fue derrotado. +500 XP!`,
                tourSteps: [
                    { text: `Se define la clase <code>Enemigo</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 1 },
                    { text: `Se define la función <code>morir()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 3 },
                    { text: `Se define la clase <code>Goblin</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 5 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 6 },
                    { text: `Se define la clase <code>Orco</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 8 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 9 },
                    { text: `Se define la clase <code>Dragón</code>. Es la plantilla o molde que usaremos para crear objetos.`, line: 11 },
                    { text: `Se define la función <code>__init__()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 12 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Para qué sirve la Herencia en POO?", options: ["Para duplicar clases", "Para que una clase Hija tome el código del Padre sin reescribirlo", "Para hacer variables globales", "Para crear tuplas"], answer: "Para que una clase Hija tome el código del Padre sin reescribirlo" },
            { type: "multiple-choice", question: "¿Cómo hace la clase H que herede de la clase P?", options: ["class H => P:", "class H(P):", "def H(P):", "H.padre = P"], answer: "class H(P):" },
            { type: "multiple-choice", question: "Dado: `class A: hp=5 / class B(A): def do(self): return self.hp / z = B() / print(z.do())`", options: ["Error", "B", "A", "5"], answer: "5" },
            { type: "multiple-choice", question: "Si Gato(Animal) define `hablar()` igual que Animal, ¿cuál se ejecuta al llamar `gato.hablar()`?", options: ["El del Animal", "El del Gato (sobrescribe al padre)", "Ambos", "Error"], answer: "El del Gato (sobrescribe al padre)" },
            { type: "multiple-choice", question: "Encontrar el error: `class Jefe(Enemigo): pass / e = Jefe() / e.moot()` donde moot() no existe en ninguna clase", options: ["Funciona si Enemigo tiene moot", "AttributeError: moot no existe en ninguna clase", "pass genera error", "Jefe() no puede instanciarse"], answer: "AttributeError: moot no existe en ninguna clase" },
            { type: "multiple-choice", question: "¿Para qué sirve `super().__init__()`?", options: ["Destruye el objeto padre", "Llama al constructor del Padre desde el Hijo", "Crea una nueva clase", "Sobrescribe todos los métodos"], answer: "Llama al constructor del Padre desde el Hijo" },
            { type: "multiple-choice", question: "Dado: `class J1(Player): hp = 10 / f = J1() / print(f.hp)`", options: ["10", "Error", "None", "Player"], answer: "10" },
            { type: "multiple-choice", question: "Si arreglas un bug en el método `correr()` de la clase Padre `Monstruo`, ¿qué clases se benefician?", options: ["Solo Monstruo", "Todas las clases que hereden de Monstruo", "Solo la última clase creada", "Ninguna, primero debes actualizar cada Hijo"], answer: "Todas las clases que hereden de Monstruo" },
            { type: "multiple-choice", question: "¿Una Clase Hija con solo `pass` en su cuerpo es válida?", options: ["No, debe tener código propio", "Sí, heredará todo del Padre sin agregar nada", "Solo si el Padre también tiene pass", "Da error de indentación"], answer: "Sí, heredará todo del Padre sin agregar nada" },
            { type: "multiple-choice", question: "Dado: `class V: llantas=4 / class Moto(V): llantas=2 / x = Moto() / print(x.llantas)`", options: ["4", "6", "2", "Error"], answer: "2" }
        ]
    },
    { // Nivel 17
        title: "Usando Superpoderes Ajenos (Módulos)",
        lesson: [            {
                title: `¿Para qué reinventar la rueda?`,
                dialogo: `<p>Miles de programadores antes que tú ya resolvieron problemas comunes: generar números aleatorios, acceder a archivos del sistema, calcular raíces cuadradas, conectarse a internet. Ellos empaquetaron ese código en <strong>módulos</strong> que puedes importar gratis.</p>
                <p>Un módulo es simplemente un archivo Python con funciones y clases listas para usar. Python viene con docenas incluidos, y hay miles más que puedes instalar.</p>`
            },
            {
                title: "Importando con `import`",
                content: `<p>La palabra <code>import</code> trae todo el módulo a tu archivo. Para usar algo del módulo, escribes <code>nombre_modulo.funcion()</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">import random
import math

# Usando el módulo con el punto:
dado = random.randint(1, 6)   # Número aleatorio entre 1 y 6
print("Sacaste un:", dado)

raiz = math.sqrt(16)
print("Raíz de 16:", raiz)    # 4.0</code></pre></div>`
            },
            {
                title: "Importar solo lo que necesitas: `from`",
                content: `<p>Si solo necesitas una función específica, puedes importarla directamente con <code>from ... import ...</code>. Así no tienes que escribir el nombre del módulo cada vez.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">from math import sqrt, pi
from time import sleep

# Ahora puedes usarlas directamente:
print(sqrt(25))    # 5.0
print(pi)          # 3.14159...

print("Cargando...")
sleep(2)           # Pausa 2 segundos
print("¡Listo!")</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Error Común:</strong>
                    <p class="text-sm">Si haces <code>import time</code> y luego llamas <code>sleep(2)</code> directamente, Python dirá que <code>sleep</code> no existe. Tienes que usar <code>time.sleep(2)</code> o cambiar a <code>from time import sleep</code>.</p>
                </div>`
            },
            {
                title: "Apodos con `as`",
                content: `<p>Si el nombre del módulo es largo o quieres abreviarlo para escribir menos, usa <code>as</code> para darle un apodo.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">import random as rng
import math   as m

# Ahora usas el apodo:
print(rng.randint(1, 100))
print(m.sqrt(9))              # 3.0</code></pre></div>`
            },            {
                title: `Tus propios módulos: conectar archivos`,
                dialogo: `<p>Si tienes un archivo <code>utils.py</code> con funciones que creaste, puedes importarlo en otro archivo, exactamente igual que con los módulos de Python. Así organizas proyectos grandes separando el código en archivos.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># utils.py (tu archivo de funciones)
def calcular_nivel(xp):
    return xp // 100

# juego.py (el archivo principal)
import utils

xp_jugador = 550
nivel = utils.calcular_nivel(xp_jugador)
print("Nivel:", nivel)   # Nivel: 5</code></pre></div>`,
                codigo: `# utils.py (tu archivo de funciones)
def calcular_nivel(xp):
    return xp // 100

# juego.py (el archivo principal)
import utils

xp_jugador = 550
nivel = utils.calcular_nivel(xp_jugador)
print("Nivel:", nivel)   # Nivel: 5`,
                tourSteps: [
                    { text: `Se define la función <code>calcular_nivel()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 2 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 3 },
                    { text: `Importa el módulo o función para usarla en este archivo.`, line: 6 },
                    { text: `Se asigna un valor a <code>xp_jugador</code>. Esto queda guardado en memoria para usarse después.`, line: 8 },
                    { text: `Se asigna un valor a <code>nivel</code>. Esto queda guardado en memoria para usarse después.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 10 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué hace `import random` al inicio del archivo?", options: ["Crea números aleatorios automáticamente", "Trae el módulo random para usar sus funciones", "Borra los datos anteriores", "Instala Python"], answer: "Trae el módulo random para usar sus funciones" },
            { type: "multiple-choice", question: "Dado: `import math / x = math.sqrt(9) / print(x)` ¿Qué imprime?", options: ["9", "3", "3.0", "sqrt(9)"], answer: "3.0" },
            { type: "multiple-choice", question: "¿Cómo importas solo `sqrt` del módulo `math`?", options: ["import math.sqrt", "from math import sqrt", "use math.sqrt", "math import sqrt"], answer: "from math import sqrt" },
            { type: "multiple-choice", question: "Dado: `import time / sleep(1)` ¿Qué error aparece?", options: ["time no existe", "NameError: sleep no definido, debería ser time.sleep(1)", "sleep no es función", "No hay error"], answer: "NameError: sleep no definido, debería ser time.sleep(1)" },
            { type: "multiple-choice", question: "¿Para qué sirve `import random as rng`?", options: ["Instala un alias permanente", "Le da el apodo 'rng' al módulo para escribir menos", "Crea una copia del módulo", "Exporta el módulo"], answer: "Le da el apodo 'rng' al módulo para escribir menos" },
            { type: "multiple-choice", question: "Dado: `from time import time / print(type(time()))` ¿Qué tipo devuelve `time()`?", options: ["String", "Integer", "Float (segundos desde 1970)", "None"], answer: "Float (segundos desde 1970)" },
            { type: "multiple-choice", question: "¿Puedes importar un archivo .py propio como módulo?", options: ["No, solo módulos oficiales", "Sí, igual que cualquier módulo si está en la misma carpeta", "Solo si lo instalas con pip", "Solo funciones, no clases"], answer: "Sí, igual que cualquier módulo si está en la misma carpeta" },
            { type: "multiple-choice", question: "¿Puedes importar múltiples cosas en una sola línea?", options: ["No, una por línea", "Sí: `from math import sqrt, pi, floor`", "Solo con `import *`", "Máximo dos"], answer: "Sí: `from math import sqrt, pi, floor`" },
            { type: "multiple-choice", question: "Dado: `import random / a=1 / while a>0: num=random.randint(1,2) / if num==1: break` ¿Qué hace este código?", options: ["Bucle infinito siempre", "Repite hasta que salga un 1 aleatorio, luego para", "Error de sintaxis", "Imprime 1 y 2 alternado"], answer: "Repite hasta que salga un 1 aleatorio, luego para" },
            { type: "multiple-choice", question: "¿Cuál de estos es un módulo built-in (incluido en Python)?", options: ["numpy", "pygame", "os", "flask"], answer: "os" }
        ]
    },
    { // Nivel 18
        title: "Guardando Datos Permanentemente (Archivos)",
        lesson: [            {
                title: `El problema de la memoria volátil`,
                dialogo: `<p>Todo lo que guardas en variables vive en la RAM (memoria del computador). Cuando el programa termina, la RAM se limpia y todo desaparece. Cada vez que reinicias el programa, comienzas desde cero.</p>
                <p>Para guardar datos permanentemente entre ejecuciones (puntajes, configuraciones, usuarios), necesitas escribirlos en un <strong>archivo en el disco duro</strong>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">puntaje = 1500    # Si el programa termina, este dato muere
# La próxima vez que corras el programa... vuelve a 0</code></pre></div>`,
                codigo: `puntaje = 1500    # Si el programa termina, este dato muere
# La próxima vez que corras el programa... vuelve a 0`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>puntaje</code>. Esto queda guardado en memoria para usarse después.`, line: 1 }
                ]
            },            {
                title: `Escribir en un archivo`,
                dialogo: `<p>Usamos <code>open()</code> con el modo <code>"w"</code> (write) para crear o sobreescribir un archivo. La forma segura es con <code>with</code>, que cierra el archivo automáticamente al terminar.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">puntaje = 1500
nombre  = "Steven"

with open("datos.txt", "w") as f:
    f.write(f"Jugador: {nombre}\n")
    f.write(f"Puntaje: {puntaje}\n")

print("Datos guardados!")</code></pre></div>
                <div class="mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg">
                    <strong class="text-red-400">🚧 Cuidado con "w":</strong>
                    <p class="text-sm">El modo <code>"w"</code> borra todo el contenido anterior del archivo y empieza desde cero. Si quieres agregar sin borrar, usa el modo <code>"a"</code> (append).</p>
                </div>`,
                codigo: `puntaje = 1500
nombre  = "Steven"

with open("datos.txt", "w") as f:
    f.write(f"Jugador: {nombre}\n")
    f.write(f"Puntaje: {puntaje}\n")

print("Datos guardados!")`,
                tourSteps: [
                    { text: `Se asigna un valor a <code>puntaje</code>. Esto queda guardado en memoria para usarse después.`, line: 1 },
                    { text: `Se asigna un valor a <code>nombre</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Abre el archivo de forma segura. Al salir del bloque <code>with</code>, el archivo se cierra automáticamente.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 8 }
                ]
            },            {
                title: `Leer un archivo`,
                dialogo: `<p>Para leer el contenido de un archivo, usas el modo <code>"r"</code> (read). Si el archivo no existe, Python lanzará <code>FileNotFoundError</code>.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># Leer todo el archivo de una vez:
with open("datos.txt", "r") as f:
    contenido = f.read()
    print(contenido)

# O línea por línea:
with open("datos.txt", "r") as f:
    for linea in f:
        print(linea.strip())  # .strip() elimina el salto de línea extra</code></pre></div>`,
                codigo: `# Leer todo el archivo de una vez:
with open("datos.txt", "r") as f:
    contenido = f.read()
    print(contenido)

# O línea por línea:
with open("datos.txt", "r") as f:
    for linea in f:
        print(linea.strip())  # .strip() elimina el salto de línea extra`,
                tourSteps: [
                    { text: `Abre el archivo de forma segura. Al salir del bloque <code>with</code>, el archivo se cierra automáticamente.`, line: 2 },
                    { text: `Se asigna un valor a <code>contenido</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Abre el archivo de forma segura. Al salir del bloque <code>with</code>, el archivo se cierra automáticamente.`, line: 7 },
                    { text: `Bucle <code>for</code>: la variable <code>linea</code> tomará cada valor de la colección, uno por vuelta.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 }
                ]
            },            {
                title: `Los modos de apertura`,
                dialogo: `<p>La tabla de modos es sencilla:</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python"># "r"  → Leer  (el archivo debe existir)
# "w"  → Escribir (crea el archivo o borra el existente)
# "a"  → Append: agrega al final sin borrar nada
# "x"  → Crear  (falla si el archivo ya existe)

# Modo append - útil para registros/logs:
with open("registro.txt", "a") as f:
    f.write("Jugador conectado a las 22:00\n")
    f.write("Puntuación: 4500\n")</code></pre></div>`,
                codigo: `# "r"  → Leer  (el archivo debe existir)
# "w"  → Escribir (crea el archivo o borra el existente)
# "a"  → Append: agrega al final sin borrar nada
# "x"  → Crear  (falla si el archivo ya existe)

# Modo append - útil para registros/logs:
with open("registro.txt", "a") as f:
    f.write("Jugador conectado a las 22:00\n")
    f.write("Puntuación: 4500\n")`,
                tourSteps: [
                    { text: `Abre el archivo de forma segura. Al salir del bloque <code>with</code>, el archivo se cierra automáticamente.`, line: 7 }
                ]
            },            {
                title: `Protegerlo con try/except`,
                dialogo: `<p>Lo profesional es combinar archivos con manejo de errores. Un archivo podría no existir, estar corrupto, o no tener permisos.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">try:
    with open("puntaje.txt", "r") as f:
        datos = f.read()
        print("Puntaje guardado:", datos)
except FileNotFoundError:
    print("No hay puntaje guardado aún.")
    print("Empezando desde cero.")</code></pre></div>`,
                codigo: `try:
    with open("puntaje.txt", "r") as f:
        datos = f.read()
        print("Puntaje guardado:", datos)
except FileNotFoundError:
    print("No hay puntaje guardado aún.")
    print("Empezando desde cero.")`,
                tourSteps: [
                    { text: `<code>try</code>: Python intentará ejecutar lo que está dentro. Si ocurre un error, saltará al bloque <code>except</code>.`, line: 1 },
                    { text: `Abre el archivo de forma segura. Al salir del bloque <code>with</code>, el archivo se cierra automáticamente.`, line: 2 },
                    { text: `Se asigna un valor a <code>datos</code>. Esto queda guardado en memoria para usarse después.`, line: 3 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 4 },
                    { text: `Bloque <code>except</code>: captura el error y ejecuta este código como respuesta controlada.`, line: 5 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Por qué las variables desaparecen al cerrar el programa?", options: ["Porque Python las borra", "Viven en RAM que se limpia al cerrar", "Es un bug de Python", "Por la indentación"], answer: "Viven en RAM que se limpia al cerrar" },
            { type: "multiple-choice", question: "¿Cuál es la ventaja de usar `with open()` versus `f = open()`?", options: ["Es más rápido", "Cierra el archivo automáticamente al terminar el bloque", "Permite escribir y leer al mismo tiempo", "Crea el archivo más grande"], answer: "Cierra el archivo automáticamente al terminar el bloque" },
            { type: "multiple-choice", question: "¿Qué modo usar para LEER un archivo?", options: ["'w'", "'a'", "'r'", "'x'"], answer: "'r'" },
            { type: "multiple-choice", question: "Si el archivo tenía '123' y lo abres con modo 'w' y escribes 'H', ¿qué queda en el archivo?", options: ["123", "H", "123H", "H123"], answer: "H" },
            { type: "multiple-choice", question: "¿Qué modo agrega contenido al FINAL sin borrar lo anterior?", options: ["'r'", "'w'", "'a'", "'x'"], answer: "'a'" },
            { type: "multiple-choice", question: "Dado: `with open('x.txt', 'r') as doc: s = doc.read() / print(s)` ¿Qué hace?", options: ["Escribe en el archivo", "Lee todo el archivo y lo imprime", "Borra el archivo", "Error siempre"], answer: "Lee todo el archivo y lo imprime" },
            { type: "multiple-choice", question: "¿Qué hace `for linea in f:` cuando f es un archivo abierto?", options: ["Lee el archivo en binario", "Itera línea por línea del archivo", "Busca el texto 'linea'", "Crea una nueva línea"], answer: "Itera línea por línea del archivo" },
            { type: "multiple-choice", question: "Encuentra el error: `with open('p.txt', 'r') as a: / a.write('OK')`", options: ["No puedes escribir en modo 'r'", "write() necesita dos argumentos", "p.txt no puede existir", "No hay error"], answer: "No puedes escribir en modo 'r'" },
            { type: "multiple-choice", question: "¿Qué pasa si abres con modo 'w' un archivo que NO existe?", options: ["FileNotFoundError", "Python lo crea automáticamente", "No hace nada", "Requiere permisos de admin"], answer: "Python lo crea automáticamente" },
            { type: "multiple-choice", question: "¿Qué error lanza abrir con 'r' un archivo que no existe?", options: ["ValueError", "TypeError", "FileNotFoundError", "IOError siempre"], answer: "FileNotFoundError" }
        ]
    },
    { // Nivel 19
        title: "Pensando como Programador (Algoritmos)",
        lesson: [            {
                title: `¿Qué es un Algoritmo?`,
                dialogo: `<p>Un algoritmo no es código ni magia de Hollywood. Es simplemente: <strong>una serie de pasos lógicos ordenados para resolver un problema</strong>. Una receta de cocina es un algoritmo. El GPS que calcula la ruta más corta usa algoritmos. Los videojuegos, las redes sociales, todo funciona con algoritmos.</p>
                <p>La habilidad más importante de un programador no es saber Python: es poder descomponer un problema grande en pasos pequeños y lógicos.</p>`
            },            {
                title: `Búsqueda Lineal: el método simple`,
                dialogo: `<p>Si tienes una lista de 1000 elementos y buscas el número 500, la búsqueda más simple es revisar uno por uno de principio a fin. Esto es la <strong>Búsqueda Lineal</strong>. Funciona, pero es lenta con listas enormes.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def buscar(lista, objetivo):
    for i in range(len(lista)):
        if lista[i] == objetivo:
            return i    # Devuelve la posición donde lo encontró
    return -1           # -1 si no está

numeros = [34, 7, 23, 32, 5, 62]
pos = buscar(numeros, 23)
print("Encontrado en posición:", pos)  # 2</code></pre></div>`,
                codigo: `def buscar(lista, objetivo):
    for i in range(len(lista)):
        if lista[i] == objetivo:
            return i    # Devuelve la posición donde lo encontró
    return -1           # -1 si no está

numeros = [34, 7, 23, 32, 5, 62]
pos = buscar(numeros, 23)
print("Encontrado en posición:", pos)  # 2`,
                tourSteps: [
                    { text: `Se define la función <code>buscar()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `Bucle <code>for</code>: la variable <code>i</code> tomará cada valor de la colección, uno por vuelta.`, line: 2 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 3 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 4 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 5 },
                    { text: `Se asigna un valor a <code>numeros</code>. Esto queda guardado en memoria para usarse después.`, line: 7 },
                    { text: `Se asigna un valor a <code>pos</code>. Esto queda guardado en memoria para usarse después.`, line: 8 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 9 }
                ]
            },            {
                title: `Ordenamiento Burbuja: un algoritmo clásico`,
                dialogo: `<p>El algoritmo de burbuja ordena una lista comparando pares de elementos adyacentes e intercambiándolos si están en el orden equivocado, repetidamente hasta que la lista quede ordenada.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def burbuja(lista):
    n = len(lista)
    for i in range(n):
        for j in range(0, n-i-1):
            if lista[j] > lista[j+1]:
                # Intercambiar
                lista[j], lista[j+1] = lista[j+1], lista[j]

nums = [64, 34, 25, 12, 22, 11, 90]
burbuja(nums)
print(nums)   # [11, 12, 22, 25, 34, 64, 90]</code></pre></div>
                <p>Python tiene <code>lista.sort()</code> que hace esto más rápido, pero entender el algoritmo detrás te hace mejor programador.</p>`,
                codigo: `def burbuja(lista):
    n = len(lista)
    for i in range(n):
        for j in range(0, n-i-1):
            if lista[j] > lista[j+1]:
                # Intercambiar
                lista[j], lista[j+1] = lista[j+1], lista[j]

nums = [64, 34, 25, 12, 22, 11, 90]
burbuja(nums)
print(nums)   # [11, 12, 22, 25, 34, 64, 90]`,
                tourSteps: [
                    { text: `Se define la función <code>burbuja()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `Se asigna un valor a <code>n</code>. Esto queda guardado en memoria para usarse después.`, line: 2 },
                    { text: `Bucle <code>for</code>: la variable <code>i</code> tomará cada valor de la colección, uno por vuelta.`, line: 3 },
                    { text: `Bucle <code>for</code>: la variable <code>j</code> tomará cada valor de la colección, uno por vuelta.`, line: 4 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 5 },
                    { text: `Se asigna un valor a <code>nums</code>. Esto queda guardado en memoria para usarse después.`, line: 9 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 11 }
                ]
            },            {
                title: `Recursividad: funciones que se llaman a sí mismas`,
                dialogo: `<p>Una función recursiva es la que se llama a sí misma. Es otra forma de hacer bucles, pero muy elegante para ciertos problemas. El truco es el <strong>caso base</strong>: la condición que para la recursión. Sin él, es un bucle infinito.</p>
                <div class="code-block rounded-lg overflow-hidden mt-4"><div class="code-block-header px-4 py-2 flex items-center gap-2"><span class="w-3 h-3 bg-red-500 rounded-full"></span><span class="w-3 h-3 bg-yellow-500 rounded-full"></span><span class="w-3 h-3 bg-green-500 rounded-full"></span></div><pre class="p-4"><code class="language-python">def factorial(n):
    if n == 0:          # CASO BASE: para la recursión
        return 1
    return n * factorial(n - 1)  # Se llama a sí misma

print(factorial(5))    # 5 × 4 × 3 × 2 × 1 = 120
print(factorial(0))    # 1</code></pre></div>`,
                codigo: `def factorial(n):
    if n == 0:          # CASO BASE: para la recursión
        return 1
    return n * factorial(n - 1)  # Se llama a sí misma

print(factorial(5))    # 5 × 4 × 3 × 2 × 1 = 120
print(factorial(0))    # 1`,
                tourSteps: [
                    { text: `Se define la función <code>factorial()</code>. El bloque indentado que sigue no se ejecuta aún, solo se guarda en memoria.`, line: 1 },
                    { text: `Condición <code>if</code>: evalúa si la expresión es verdadera. Si lo es, ejecuta el bloque indentado.`, line: 2 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 3 },
                    { text: `<code>return</code> devuelve el resultado al lugar que llamó la función y finaliza su ejecución.`, line: 4 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 6 },
                    { text: `<code>print()</code> muestra el resultado en la terminal.`, line: 7 }
                ]
            },            {
                title: `La mentalidad del programador`,
                dialogo: `<p>La diferencia entre un principiante y un programador no es que uno sabe más comandos. Es que el programador <strong>piensa el algoritmo en papel antes de escribir una sola línea</strong>.</p>
                <p>Cuando te den un problema, pregúntate:</p>
                <ul class="ml-5 mt-2 space-y-2 list-disc">
                    <li>¿Cuál es la entrada? ¿Cuál es la salida esperada?</li>
                    <li>¿Qué pasos necesito para transformar la entrada en la salida?</li>
                    <li>¿Hay casos borde? (lista vacía, número negativo, usuario que no escribe nada)</li>
                    <li>¿Cómo pruebo que funciona?</li>
                </ul>`
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "¿Qué es un algoritmo?", options: ["Un lenguaje de programación", "Pasos lógicos ordenados para resolver un problema", "Una función en Python", "Un error de código"], answer: "Pasos lógicos ordenados para resolver un problema" },
            { type: "multiple-choice", question: "¿Qué hace la Búsqueda Lineal?", options: ["Busca solo en listas ordenadas", "Revisa cada elemento uno por uno hasta encontrarlo", "Divide la lista a la mitad", "Ordena la lista"], answer: "Revisa cada elemento uno por uno hasta encontrarlo" },
            { type: "multiple-choice", question: "Dado: `l = [1,4,2,3] / l.sort() / print(l)`", options: ["[1,4,2,3]", "[4,3,2,1]", "[1, 2, 3, 4]", "Error"], answer: "[1, 2, 3, 4]" },
            { type: "multiple-choice", question: "¿Qué es una función recursiva?", options: ["Una función con muchos parámetros", "Una función que se llama a sí misma", "Una función que no tiene return", "Una función importada"], answer: "Una función que se llama a sí misma" },
            { type: "multiple-choice", question: "Dado: `def c(x): print(x) / if x>0: c(x-1) / c(2)` ¿Qué imprime?", options: ["2", "2 1 0", "2 1", "Error"], answer: "2 1 0" },
            { type: "multiple-choice", question: "¿Qué pasa si una función recursiva no tiene caso base?", options: ["Funciona igual", "Stack Overflow: la PC agota la memoria de llamadas", "Termina en 100 llamadas", "Python lo detecta y para"], answer: "Stack Overflow: la PC agota la memoria de llamadas" },
            { type: "multiple-choice", question: "En el algoritmo de burbuja, ¿qué se hace cuando dos elementos adyacentes están en orden incorrecto?", options: ["Se borran", "Se intercambian de posición", "Se suma el menor al mayor", "Se ignoran"], answer: "Se intercambian de posición" },
            { type: "multiple-choice", question: "¿Cuál es el punto más importante para la recursión?", options: ["Que haya mucha RAM", "El caso base que para la recursión", "Usar variables globales", "Que la función tenga más de 5 líneas"], answer: "El caso base que para la recursión" },
            { type: "multiple-choice", question: "`factorial(5)` = 5 × 4 × 3 × 2 × 1. ¿Cuánto da?", options: ["25", "15", "100", "120"], answer: "120" },
            { type: "multiple-choice", question: "¿La habilidad más importante de un programador es...?", options: ["Memorizar todos los comandos", "Escribir código sin errores", "Descomponer problemas en pasos lógicos antes de escribir código", "Programar muy rápido"], answer: "Descomponer problemas en pasos lógicos antes de escribir código" }
        ]
    },
    { // Nivel 20
        title: "¡Examen Final de Lógica! (Nivel Boss)",
        lesson: [            {
                title: `Has llegado al final`,
                dialogo: `<p>En 19 niveles recorriste todo el camino: desde crear tu primera variable, hasta construir clases con herencia, manejar errores, trabajar con archivos y entender algoritmos. Eso no es poco.</p>
                <p>Este nivel final no tiene nueva teoría. Es un <strong>Examen de Boss</strong>: 10 preguntas que mezclan todo lo que aprendiste. Lee con calma, no hay prisa.</p>`
            },            {
                title: `Lo que dominas ahora`,
                dialogo: `<p>Repasa mentalmente todo lo que ya sabes:</p>
                <ul class="ml-5 mt-2 space-y-2 list-disc">
                    <li><strong>Nivel 1-2:</strong> Variables, tipos de datos, operadores matemáticos, input/output</li>
                    <li><strong>Nivel 3-5:</strong> Condicionales (if/elif/else), bucles while y for, range</li>
                    <li><strong>Nivel 6-7:</strong> Funciones, parámetros, return, variables locales</li>
                    <li><strong>Nivel 8-10:</strong> Listas, acceso por índice, diccionarios, recorridos</li>
                    <li><strong>Nivel 11-12:</strong> Strings avanzados, slicing, f-strings, Sets y Tuplas</li>
                    <li><strong>Nivel 13:</strong> Manejo de errores, try/except/finally</li>
                    <li><strong>Nivel 14-16:</strong> Clases, objetos, __init__, métodos, herencia, super()</li>
                    <li><strong>Nivel 17-19:</strong> Módulos, archivos, algoritmos, recursividad</li>
                </ul>`
            },            {
                title: `Consejo para el Quiz Final`,
                dialogo: `<p>Las preguntas finales son de <strong>deducción de lógica</strong>: te muestran código y tienes que predecir qué hace sin ejecutarlo. El truco es:</p>
                <ol class="ml-5 mt-2 space-y-2 list-decimal">
                    <li>Lee de arriba hacia abajo, línea por línea</li>
                    <li>Simula las variables mentalmente (¿qué valor tiene X en cada paso?)</li>
                    <li>Identifica si hay bucles (¿cuántas vueltas da?), funciones (¿devuelve qué?), o errores (¿puede explotar?)</li>
                </ol>`
            },            {
                title: `¿Y ahora qué sigue?`,
                dialogo: `<p>Terminar este curso no es el final, es el comienzo. Con esta base puedes explorar:</p>
                <ul class="ml-5 mt-2 space-y-2 list-disc">
                    <li><strong>Pygame:</strong> Crear videojuegos 2D con Python</li>
                    <li><strong>Flask/Django:</strong> Crear aplicaciones web</li>
                    <li><strong>Pandas + Matplotlib:</strong> Análisis de datos</li>
                    <li><strong>Requests + APIs:</strong> Conectarse a servicios de internet</li>
                </ul>
                <p>El lenguaje es solo una herramienta. La lógica que desarrollaste aquí te seguirá a cualquier lenguaje que aprendas después.</p>`
            },            {
                title: `¡Adelante, programador!`,
                dialogo: `<p>Has invertido tu tiempo y energía en aprender algo real. La mayoría de personas no llega hasta aquí. El hecho de que estés en el Nivel 20 ya dice mucho de ti.</p>
                <p>Cuando el quiz aparezca, recuerda: no estás adivinando, estás <em>razonando</em>. Confía en lo que aprendiste. </p>`
            }
        ],
        quiz: [
            { type: "multiple-choice", question: "Dado: `z=0 / try: z+=5 / x=10/0 / z+=10 / except: z-=1 / print(z)` ¿Qué imprime?", options: ["15", "5", "4", "14"], answer: "4" },
            { type: "multiple-choice", question: "Dado: `r=['A','B'] / for v in range(len(r)): r[v]='C' / print(r[1])` ¿Qué imprime?", options: ["A", "B", "C", "Error"], answer: "C" },
            { type: "multiple-choice", question: "Dado: `class H: / def do(self): self.k=10 / hi = H() / print(hi.k)` ¿Qué pasa?", options: ["10", "None", "AttributeError: do() nunca fue llamado, entonces k no existe", "0"], answer: "AttributeError: do() nunca fue llamado, entonces k no existe" },
            { type: "multiple-choice", question: "Dado: `d = {'w': [1,2,3]} / print(d['w'][-1])` ¿Qué imprime?", options: ["1", "2", "3", "Error"], answer: "3" },
            { type: "multiple-choice", question: "Dado: `h = 'VerdaderaAcademia' / g = h[:7] / print(g.upper())` ¿Qué imprime?", options: ["VERDADER", "VERDADE", "ACADEMIA", "ERROR"], answer: "VERDADE" },
            { type: "multiple-choice", question: "Dado: `a=0 / while True: a+=1 / if a==3: break / for k in range(a): print(k)` ¿Qué imprime el for?", options: ["0 1 2 3", "0 1 2", "1 2 3", "0 1"], answer: "0 1 2" },
            { type: "multiple-choice", question: "Dado: `def c(x): return x*2 / def m(h): return c(h)+1 / print(m(2))` ¿Qué imprime?", options: ["4", "5", "6", "Error"], answer: "5" },
            { type: "multiple-choice", question: "Dado: `x=(1,2) / y=list(x) / y.append(3) / x=tuple(y) / print(x)` ¿Qué imprime?", options: ["(1, 2)", "(1, 2, 3)", "[1, 2, 3]", "Error: Tupla inmutable"], answer: "(1, 2, 3)" },
            { type: "multiple-choice", question: "Dado: `s='' / for i in ['A','B']: s+=i*2 / print(s)` ¿Qué imprime?", options: ["AB", "AABB", "ABAB", "Error"], answer: "AABB" },
            { type: "multiple-choice", question: "Dado: `a={1,2} / b={2,3} / c=a.union(b) / print(c)` ¿Qué imprime?", options: ["{1,2,2,3}", "{2}", "{1,2,3}", "Error"], answer: "{1,2,3}" }
        ]
    }
];

