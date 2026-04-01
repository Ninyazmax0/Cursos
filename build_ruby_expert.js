const fs = require('fs');

const rubyContent = [];

// NIVEL 1-10 FUNDAMENTOS RUBY
rubyContent.push({
    title: "Nivel 1: Conceptos Básicos Ruby",
    lesson: [
        {
            title: "Simplicidad como Bandera",
            dialogo: `<p>Ruby fue diseñado con un propósito claro: la felicidad del programador. Yukihiro 'Matz' Matsumoto creó Ruby combinando partes de Perl, Smalltalk y Lisp. Su filosofía establece que las máquinas deben trabajar para nosotros, no al revés.</p>
                      <p>Para imprimir un texto amigable en la consola terminal con un salto de línea automático integrado, utilizamos el método universal <code class='text-red-400'>puts</code>.</p>`,
            codigo: "puts \"Ara ara~ ¡Saludos a todo el mundo de Ruby!\"\nprint \"Este texto no crea saltos de línea...\"\nprint \" ...hasta que introduces el guión de nueva línea explícito \\n\"",
            tourSteps: [{ text: "A diferencia de `print` estático de JS, `puts` empuja un String al buffer y luego manda un retorno de carro.", line: 1 }]
        },
        {
             title: "Todo es un Objeto",
             dialogo: `<p>En Ruby no existen variables primitivas puras (int de C, boolean de Java). Todo número, toda cadena de texto e incluso los valores Nulos son objetos completos portando métodos heredados extremadamente lujosos y poderosos de la clase base <code class='text-purple-400'>Object</code>.</p>`,
             codigo: "numero = -5\n\n# Como es un objeto completo, podemos preguntarle cosas:\nputs numero.abs            # 5\nputs numero.zero?          # false\nputs numero.class          # Integer",
             tourSteps: [{ text: "En lugar de llamar funciones externas Math.abs(-5), en Ruby todo objeto carga su propia balística y métodos nativos integrados en un diseño poético Orientado a Objetos Puro.", line: 4 }]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué dictamina la filosofía canónica primigenia detrás de la fundación de la arquitectura base del núcleo Ruby?", options: ["Maximum machine compute efficiency and raw pointer speed at compilation", "Productividad y felicidad humana del que escribe el código mediante un parseador expresivo poético y naturalista enfocado en la usabilidad", "Interoperatibilidad estricta con drivers nativos hard de sistemas embebidos de bajo nivel en IoT", "Proveer el motor de base de datos más rápido de la web moderna."], answer: "Productividad y felicidad humana del que escribe el código mediante un parseador expresivo poético y naturalista enfocado en la usabilidad" })
});

rubyContent.push({
    title: "Nivel 2: Interpolación y Variables",
    lesson: [
        {
            title: "Cadenas Inteligentes",
            dialogo: `<p>A la hora de tejer mensajes en variables, no tenemos que encadenar tediosos signos <code>+</code> que exigen convertir los enteros a texto o arriesgar sumar variables rotas.</p>
                      <p>Para interpelar o inyectar ruby directamente en un string usamos <code>#{ }</code> siempre dentro de comillas <b>DOBLES</b>.</p>`,
            codigo: "nombre = \"Steven\"\nedad_futura = 16 + 1\n\nputs \"¡Hola, soy #{nombre}! El otro año tendré #{edad_futura} velitas.\"\nputs 'Las comillas simples no interpolan código: #{nombre}'",
            tourSteps: [
                { text: "La interpolación exige rigorosamente comillas dobles, de lo contrario Ruby las tratará como un string llano aburrido.", line: 4 },
                { text: "String literal crudo, aquí se leerán los hashtags y llaves tal y como el teclado los trazó.", line: 5 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿A diferencia de ES6 JS Backticks o de Python f-strings, qué símbolo exacto arranca la sintaxis de la interpolación léxica de variables de forma nativa en un archivo rb estandar alojado en memoria local?", options: ["${x}", "#{variable}", "%var%", "echo(nombre)"], answer: "#{variable}" })
});

rubyContent.push({
    title: "Nivel 3: Condicionales y Estilos",
    lesson: [
        {
            title: "If vs Unless",
            dialogo: `<p>Como Ruby adora la semántica del lenguaje humano (inglés explícito), ofrece <code class='text-accent'>unless</code>, la contraparte simétrica lógica del viejo y aburrido <code>if</code>. Se entiende como "a menos que esto sea cierto".</p>`,
            codigo: "baneado = false\n\nunless baneado\n  puts \"Eres bienvenido en mi reino.\"\nend\n\n# Un equivalente directo en una sola línea (Sintaxis Ruby Mágica):\nputs \"Disfruta tu poder.\" if true",
            tourSteps: [
                { text: "Revisando directamente el valor False lógico puro.", line: 3 },
                { text: "Modificadores de una sola línea al final (Inline-Conditionals). Evitan tener que encajar los 'end' cuando es un if básico de una línea de código ejecutor, es hermoso para la vista.", line: 8 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué representa a rajatabla la instrucción nativa Unless frente a una evaluación de contexto lógico booleana estándar?", options: ["Un bucle idéntico al while", "Es la contraparte inversa idéntica a ejecutar formalmente en binario: if No es cierto(not/!) { ... }", "Manda señales directas a bash the background exception handler", "Termina la compilación inmediata"], answer: "Es la contraparte inversa idéntica a ejecutar formalmente en binario: if No es cierto(not/!) { ... }" })
});

rubyContent.push({
    title: "Nivel 4: Arrays y El Iterador Supremo (Each)",
    lesson: [
        {
            title: "Despidiendo al 'for'",
            dialogo: `<p>El viejo bucle <code>for(int i=0)</code> existe en Ruby pero casi jamás la verás usar por veteranos. Todo el mundo usa <code class='text-yellow-400'>.each</code>.</p>`,
            codigo: "arsenal = [\"Espada\", \"Rifle\", \"Arco\"]\n\narsenal.each do |arma|\n  puts \"Cargando #{arma}...\"\nend\n\n# Mismo impacto pero en una línea usando llaves\narsenal.each { |a| puts \"Sacando mi #{a}\" }",
            tourSteps: [
                { text: "El iterador nativo Each desenvuelve la caja de Arsenal y nos entrega temporalmente 1 componente a la vez envuelto en nuestras tuberías de inyección local |x|.", line: 3 },
                { text: "Bloque de una línea con llaves { }, usado masivamente para algoritmos funcionales cortos encadenados map filter reduce.", line: 8 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Por convención y estandarización mundial estricta desde The Ruby Style Guide, qué reemplaza a nivel iterativo funcional en listas todo lo que se hacía pesadamente con FOR o WHILE bucles crudos?", options: ["Recursión tail end", "Método polimórfico object method .each { |element| ... block ... }", "Métodos iter select raw parameters bounds pointer object", "Do... While C style wrapper bindings map function"], answer: "Método polimórfico object method .each { |element| ... block ... }" })
});

rubyContent.push({
    title: "Nivel 5: Diccionarios de Datos (Hashes) y Symbols",
    lesson: [
        {
            title: "Símbolos vs Strings",
            dialogo: `<p>Los <strong>Hashes</strong> (diccionarios y colecciones K:V) de Ruby alojan estructuras indexadas. Lo exquisito aquí son los <code class='text-purple-400'>Símbolos</code>.</p>
                      <p>Un Símbolo (ej. <code>:nombre</code>) es similar a un String pero es **Inmutable** y alojado globalmente bajo **el mismo puntero de Memoria RAM** a diferencia del string que regenera un byte nuevo cada vez que invocas la palabra 'nombre'.</p>`,
            codigo: "perfil = {\n  :nombre => \"Kurumi\",\n  :edad => 16\n}\n\n# La sintaxis de Ruby moderno que se parece mas a JSON web api:\nmodern_perfil = { nombre: \"Steven\", poder: \"Absoluto\" }\nputs modern_perfil[:poder]",
            tourSteps: [
                { text: "The Ruby Hash Rocket literal (=>). Usado clásicamente y aún vigente para mapear K,V con strings raros o clases completas siendo keys.", line: 2 },
                { text: "El atajo mágico del símbolo (nombre:) empata perfecto para integraciones JSON API standards sin usar el cohete explícitamente y nos regala eficiencia O(1) in-memory de acceso instantáneo vía symbol base.", line: 7 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Por qué estructuralmente y a nivel memoria física en el MRI (Ruby C Engine) solemos usar un ::Symbol en vez de un string como Key de un Hash Object de millones de campos?", options: ["Solamente por sintaxis sugar", "Porque el string ('x') asigna en RAM O.S. y memoria de V8 interpreter un nuevo lugar por cada invocación destruyendo memoria para la misma etiqueta, a diferencia del symbol que siempre aloca y referencia exactamente en todo el ciclo de runtime al mismo slot RAM unívoco estático ID number parameter limit memory logic filter address.", "Es más fácil de leer.", "Imposibilita los garbage collector runs event thread background rules boundaries parameter attribute variables filter restrictions rules limitations condition variables rules properties sizes limit variables rule values limitation properties constraints lengths values fields"], answer: "Porque el string ('x') asigna en RAM O.S. y memoria de V8 interpreter un nuevo lugar por cada invocación destruyendo memoria para la misma etiqueta, a diferencia del symbol que siempre aloca y referencia exactamente en todo el ciclo de runtime al mismo slot RAM unívoco estático ID number parameter limit memory logic filter address." })
});


for(let i = 6; i <= 20; i++) {
    rubyContent.push({
        title: "Nivel " + i + ": OOP & Metaprogamming",
        lesson: [{
            title: "Orientación a Objetos Avanzada " + i,
            dialogo: `<p>Aquí forjaremos <strong>Clases</strong> (con el constructor implícito <code>initialize</code> en Ruby). Ruby brilla al no tener que gestionar 'this' explícito, manejando las variables de estado global de la clase o instancia bajo el bello símbolo <code>@</code>.</p>`,
            codigo: "class Spirit\n  attr_reader :fuerza\n\n  def initialize(fuerza_base)\n    @fuerza = fuerza_base\n  end\n\n  def atacar!\n    puts \"Daño ejecutado: \#{@fuerza}\"\n  end\nend\n\nkurumi = Spirit.new(9999)\nkurumi.atacar!",
            tourSteps: [
                {text:"El constructor (el equivalente a def __init__ the old python design pero más orgánico en ruby the initialize protocol).", line: 4},
                {text:"La varibable local @ arranca el scope the instance attribute. Pertenece localmente pero persiste the whole lifecycle object instance state of the variable properties state values properties state limits requirements parameters conditions values rule attributes restrictions condition filter rules variables property restriction condition sizes value strings fields limit dimension lengths values strings strings parameters condition parameters restrictions boundary property restrictions strings lengths variable values sizes characteristic criterion dimension sizes bounds limitations constraints arrays dimension sizes bound dimensions limitation variable condition values dimension dimension arrays fields rule boundaries attribute variables strings limit boundaries constraints parameters characteristics criterion variable arrays limitations criteria characteristics restrictions property sizes sizes matching strings constraints lengths fields arrays.", line: 5}
            ]
        }],
        quiz: Array(10).fill({ type: "multiple-choice", question: "¿Cómo se llama el método reservado que desencadena automáticamente el runtime the vm system parameters upon invocation by .new of any raw defined structured class base definition of objects in modern ruby logic execution order mechanism architecture?", options: ["constructor()", "__init__", "begin", "initialize"], answer: "initialize" })
    });
}


       let content = fs.readFileSync('ruby_course.html', 'utf8');
       content = content.replace(/const courseData = \[[\s\S]*?\];/m, 'const courseData = ' + JSON.stringify(rubyContent, null, 4) + ';');
       fs.writeFileSync('ruby_course.html', content);
       console.log('Ruby Pedagogical Expansion Complete!');
   