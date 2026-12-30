import { T, M, E, R, A, Q } from './formato.js';

export default {
  0: [
    M('`puts` muestra y **salta de línea**; `print` muestra y se queda ahí.', 'print "Hola "\nprint "mundo"\nputs "!"\nputs "Adiós"', 'Cambia el primer `print` por `puts` y mira dónde se parte.', ['print "Hola "', 'puts "Hola "']),
    M('En Ruby **todo es un objeto**: hasta un número sabe hacer cosas con un punto.', 'numero = -5\nputs numero.abs\nputs numero.class', 'Cambia `-5` por `"hola"` y `abs` por `upcase`. Mira qué clase dice.', [['-5', '"hola"'], ['abs', 'upcase']]),
    M('`#{ }` mete un valor dentro de un texto. (`gets` pide el dato al usuario; aquí lo ponemos a mano.)', 'nombre = "Ana"\nputs "Tu nombre es: #{nombre}"', 'Pon tu nombre. Por ejemplo, `nombre = "Leo"`.', ['Ana', 'Leo'])
  ],
  1: [
    M('Entre enteros, `/` **tira los decimales**. Si uno es decimal, los conserva.', 'puts 10 / 3\nputs 10 % 3', 'Cambia el primer `10` por `10.0` y compara.', ['10 / 3', '10.0 / 3']),
    A('`.to_i` convierte texto en entero y `.to_s` número en texto. No se suman solos.', 'texto = "25"\nputs texto + 5', 'Falla porque `texto` es texto. Conviértelo antes de sumar.', ['texto + 5', 'texto.to_i + 5']),
    M('Lo que llega del teclado es texto. `chomp` quita el salto y `to_i` lo hace número.', 'escrito = "15\\n"\nedad = escrito.chomp.to_i\nputs "El próximo año: #{edad + 1}"', 'Cambia el `15` por tu edad.', ['15', '17'])
  ],
  2: [
    M('`if` … `end` ejecuta solo si es verdad. Ojo: `==` compara, `=` guarda.', 'edad = 15\nif edad >= 18\n  puts "Eres mayor"\nend\nputs "Fin"', 'Sube la edad hasta que aparezca el mensaje.', ['15', '20']),
    M('`elsif` es «si no, pero si…». Solo entra en **una** rama.', 'puntos = 75\nif puntos >= 90\n  puts "Excelente"\nelsif puntos >= 70\n  puts "Bien hecho"\nelse\n  puts "A practicar"\nend', 'Cambia los puntos para que salga `Excelente`.', ['75', '95'], { prueba: '+Excelente' }),
    M('`unless` es «a menos que»: corre cuando la condición es **falsa**.', 'lluvia = false\nunless lluvia\n  puts "¡A la playa!"\nend\nputs "Fin"', 'Pon `lluvia = true` y mira qué desaparece.', ['false', 'true'])
  ],
  3: [
    M('`times` repite. `i` cuenta las vueltas **desde 0**.', '3.times do |i|\n  puts "Vuelta #{i}"\nend', 'Cambia `3` por `5`.', ['3', '5']),
    M('`while` repite mientras sea verdad. `+= 1` es lo que evita el bucle infinito.', 'contador = 0\nwhile contador < 3\n  puts "Contador: #{contador}"\n  contador += 1\nend', 'Haz que llegue hasta 4. Cambia la condición.', ['< 3', '<= 4'], { prueba: '+Contador: 4' }),
    M('`loop` no para solo: sales con `break`.', 'i = 0\nloop do\n  puts i\n  i += 1\n  break if i >= 3\nend', 'Haz que pare después de cinco números.', ['>= 3', '>= 5'])
  ],
  4: [
    E('`each` recorre la colección y te entrega cada cosa entre `| |`.', 'colores = ["Rojo", "Verde"]\ncolores.each do |color|\n  puts "Me gusta el #{color}"\nend', 'Añade `"Azul"` a la lista. No toques el bucle.', ['"Verde"]', '"Verde", "Azul"]']),
    M('`upto` cuenta subiendo y `downto` bajando.', '1.upto(3) { |n| puts n }', 'Haz una cuenta atrás: `5.downto(1)`.', ['1.upto(3)', '5.downto(1)']),
    M('`(1..5)` es un rango que incluye el 5. Con tres puntos, no lo incluye.', '(1..5).each { |n| puts n }', 'Pon un punto más: `(1...5)`. ¿Quién falta?', ['1..5', '1...5'])
  ],
  5: [
    M('Un array empieza en `0`. El `-1` es el último.', 'armas = ["Espada", "Arco", "Escudo"]\nputs armas[0]', 'Pide el último sin contar: usa `-1`.', ['[0]', '[-1]']),
    E('`push` o `<<` añaden al final; `pop` quita el último.', 'armas = ["Espada", "Arco"]\n\nputs armas', 'En la línea vacía, añade: `armas << "Varita"`.', ['"Arco"]\n\n', '"Arco"]\narmas << "Varita"\n']),
    M('Los métodos con `?` responden sí o no.', 'numeros = [1, 2, 3, 4, 5]\nputs numeros.include?(9)\nputs numeros.length', 'Pregunta por un número que sí esté.', ['include?(9)', 'include?(3)'])
  ],
  6: [
    M('Un hash guarda pares **clave ⇒ valor**. Pides por la clave, no por la posición.', 'jugador = { "nombre" => "Carlos", "nivel" => 10 }\nputs jugador["nombre"]', 'Pide el nivel en vez del nombre.', ['jugador["nombre"]', 'jugador["nivel"]']),
    A('`nombre:` crea la clave como símbolo (`:nombre`). Hay que pedirla igual.', 'datos = { nombre: "Ana", edad: 30 }\nputs datos["nombre"].inspect', 'Sale `nil` porque pediste un texto. Pide el símbolo `:nombre`.', ['datos["nombre"]', 'datos[:nombre]']),
    M('`keys`, `values` y `fetch`. `fetch` acepta un plan B si la clave no está.', 'datos = { nombre: "Ana" }\nputs datos.fetch(:edad, 0)', 'Añade `edad: 30` al hash y mira qué sale ahora.', ['"Ana" }', '"Ana", edad: 30 }'])
  ],
  7: [
    M('Un **bloque** es código que le entregas a un método, entre `{ }` o `do … end`.', '3.times { puts "Hola" }', 'Cambia lo que hace el bloque. Por ejemplo, `puts "Chao"`.', ['Hola', 'Chao']),
    M('Lo que va entre `| |` es lo que el método le pasa al bloque.', '[1, 2, 3].each do |num|\n  puts num * 2\nend', 'En vez de duplicar, súmale 10.', ['num * 2', 'num + 10']),
    E('`yield` significa «aquí corre el bloque que me pasaron».', 'def repetir\n  yield\n  yield\nend\n\nrepetir { puts "Bloque" }', 'Haz que corra tres veces: añade otro `yield`.', ['yield\nend', 'yield\n  yield\nend'])
  ],
  8: [
    E('`def` crea el método, pero no corre hasta que lo llamas.', 'def saludar\n  puts "¡Hola!"\nend', 'No sale nada. Llámalo escribiendo `saludar` abajo.', '+saludar'),
    E('El parámetro es el dato que recibe.', 'def saludar(nombre)\n  puts "¡Hola #{nombre}!"\nend\nsaludar("Carlos")', 'Saluda también a otra persona con una línea nueva.', '+saludar("Ana")', { prueba: '/saludar\\("Carlos"\\).*saludar\\(/s' }),
    M('Ruby devuelve **la última línea** sin escribir `return`.', 'def suma(a, b)\n  a + b\nend\nputs suma(2, 3)', 'Añade una línea `"listo"` después de `a + b` y mira qué devuelve ahora.', ['a + b\nend', 'a + b\n  "listo"\nend'])
  ],
  9: [
    M('Un valor por defecto se usa cuando no pasas nada.', 'def saludo(nombre = "Amigo")\n  "Hola #{nombre}"\nend\nputs saludo', 'Llámalo con un nombre: `saludo("Carlos")`.', ['puts saludo', 'puts saludo("Carlos")']),
    M('`*numeros` recibe todos los que mandes, juntos en un array.', 'def suma(*numeros)\n  numeros.sum\nend\nputs suma(1, 2, 3)', 'Pásale más números, los que quieras.', ['suma(1, 2, 3)', 'suma(1, 2, 3, 4, 5)']),
    A('Puedes pasar opciones como un hash al final.', 'def crear(nombre, opciones = {})\n  puts nombre\n  puts opciones[:edad]\nend\ncrear("Ana")', 'Falta la edad: llama con `crear("Ana", edad: 25)`.', ['crear("Ana")', 'crear("Ana", edad: 25)'])
  ],
  10: [
    M('`split` corta un texto en trozos; `join` los une.', 'texto = "hola,mundo,ruby"\npartes = texto.split(",")\nputs partes.join("-")', 'Únelos con un espacio en vez de `-`.', ['join("-")', 'join(" ")']),
    M('`gsub` reemplaza **todas** las apariciones.', 'puts "Hola Mundo".gsub("o", "0")', 'Reemplaza `Mundo` por `Ruby`.', ['gsub("o", "0")', 'gsub("Mundo", "Ruby")']),
    E('`strip` quita espacios de los lados; `upcase`, mayúsculas. Se encadenan.', 'texto = "  hola ruby  "\nputs texto', 'Déjalo limpio y en mayúsculas: `texto.strip.upcase`.', ['puts texto', 'puts texto.strip.upcase'])
  ],
  11: [
    M('`/ /` es un patrón: «¿aparece esto en el texto?».', 'texto = "mi correo es test@email.com"\nif texto =~ /@/\n  puts "Parece un correo"\nelse\n  puts "No es correo"\nend', 'Quita la `@` del texto.', ['test@email.com', 'test.email.com']),
    M('Los paréntesis **capturan**: lo que coincida queda en `$1`. `\\d+` son dígitos.', 'texto = "Mi edad es 25 años"\nif texto =~ /(\\d+) años/\n  puts "La edad es #{$1}"\nend', 'Cambia la edad del texto.', ['25', '17']),
    M('`\\d` es un dígito; `\\d+`, varios seguidos.', 'puts "123-456".gsub(/\\d/, "X")', 'Añade el `+`: `\\d+`. Cambia cuántas X salen.', ['\\d/', '\\d+/'])
  ],
  12: [
    M('Lo que puede fallar va entre `begin` y `rescue`. Si falla, el programa sigue.', 'begin\n  puts 10 / 0\nrescue\n  puts "No se puede dividir por cero"\nend', 'Cambia `0` por `2`: ya no pasa por `rescue`.', ['/ 0', '/ 2']),
    A('Puedes atrapar **un tipo** de error concreto.', 'begin\n  num = Integer("hola")\n  puts num\nrescue ZeroDivisionError\n  puts "No es un número"\nend', 'Atrapas el error equivocado. Este es un `ArgumentError`.', ['ZeroDivisionError', 'ArgumentError']),
    E('`ensure` corre **siempre**, falle o no.', 'begin\n  puts "Trabajando"\n  raise "Mi error"\nrescue => e\n  puts e.message\nend', 'Antes del `end`, escribe `ensure` y debajo `puts "Siempre corro"`.', ['puts e.message\n', 'puts e.message\nensure\n  puts "Siempre corro"\n'])
  ],
  13: [
    M('Una clase es el molde; `.new` fabrica un objeto.', 'class Persona\nend\np1 = Persona.new\nputs p1.class', 'Cámbiale el nombre a la clase (en los dos sitios). Por ejemplo, `Robot`.', [['class Persona', 'class Robot'], ['Persona.new', 'Robot.new']]),
    E('`initialize` corre al hacer `.new`. `@nombre` se queda guardado en el objeto.', 'class Persona\n  def initialize(nombre)\n    @nombre = nombre\n  end\n\n  def presentarse\n    puts "Soy #{@nombre}"\n  end\nend\n\np1 = Persona.new("Carlos")', 'Haz que hable: escribe `p1.presentarse` abajo.', '+p1.presentarse'),
    A('`attr_accessor` te deja leer y cambiar un dato del objeto.', 'class Persona\n  attr_accessor :nombre\nend\np1 = Persona.new\np1.nombre = "Ana"\np1.edad = 25\nputs p1.nombre\nputs p1.edad', '`edad` no está declarada. Añádela al `attr_accessor`.', [':nombre\n', ':nombre, :edad\n'])
  ],
  14: [
    E('Un método dentro de la clase lo usan sus objetos.', 'class Calculadora\n  def suma(a, b)\n    a + b\n  end\nend\nc = Calculadora.new\nputs c.suma(2, 3)', 'Añade un método `resta(a, b)` dentro de la clase y muéstralo con `puts c.resta(9, 4)`.', [['  def suma', '  def resta(a, b)\n    a - b\n  end\n  def suma'], ['c.suma(2, 3)', 'c.suma(2, 3)\nputs c.resta(9, 4)']]),
    M('`self` es «este objeto».', 'class String\n  def exclamar\n    self + "!"\n  end\nend\nputs "Hola".exclamar', 'Haz que grite: `self.upcase + "!"`.', ['self + "!"', 'self.upcase + "!"']),
    M('Por costumbre, los que responden sí o no terminan en `?`.', 'class Integer\n  def doble_digito?\n    self >= 10\n  end\nend\nputs 4.doble_digito?', 'Pregúntale a un número que dé `true`.', ['puts 4', 'puts 42'])
  ],
  15: [
    M('`Perro < Animal` significa que Perro **hereda** todo lo de Animal.', 'class Animal\n  def hablar\n    "Sonido"\n  end\nend\nclass Perro < Animal\n  def ladrar\n    "Guau"\n  end\nend\nputs Perro.new.hablar', 'Ahora pídele que ladre.', ['Perro.new.hablar', 'Perro.new.ladrar']),
    E('`super` llama a la versión del padre.', 'class Animal\n  def hablar\n    "sonido"\n  end\nend\nclass Gato < Animal\n  def hablar\n    "Miau "\n  end\nend\nputs Gato.new.hablar', 'Junta los dos: deja `"Miau " + super`.', ['    "Miau "', '    "Miau " + super']),
    E('Un módulo presta métodos: `include` los mete en la clase.', 'module Volador\n  def volar\n    "¡Estoy volando!"\n  end\nend\nclass Ave\n\nend\nputs Ave.new.volar', 'Falla porque Ave no sabe volar. Dentro de la clase escribe `include Volador`.', ['class Ave\n\n', 'class Ave\n  include Volador\n'])
  ],
  16: [
    A('`def self.algo` es de la **clase**: se llama sin crear objetos.', 'class Contador\n  def self.contar\n    puts "Método de clase"\n  end\nend\nContador.new.contar', 'Sobra el `.new`. Llámalo desde la clase.', ['Contador.new.contar', 'Contador.contar']),
    E('`@@cuenta` la comparten **todos** los objetos de la clase.', 'class Persona\n  @@cuenta = 0\n  def initialize\n    @@cuenta += 1\n  end\n  def self.cuantos\n    @@cuenta\n  end\nend\nPersona.new\nputs Persona.cuantos', 'Crea otra persona antes del `puts`.', ['Persona.new\nputs', 'Persona.new\nPersona.new\nputs']),
    E('`class << self` es otra forma de escribir métodos de clase.', 'class Foo\n  class << self\n    def uno\n      "Primero"\n    end\n  end\nend\nputs Foo.uno', 'Añade `def dos` con `"Segundo"` junto a `uno`, y muéstralo.', [['    def uno', '    def dos\n      "Segundo"\n    end\n    def uno'], ['puts Foo.uno', 'puts Foo.uno\nputs Foo.dos']])
  ],
  17: [
    M('`File.read` trae el archivo entero; `readlines`, línea por línea. Aquí el texto hace de archivo.', 'contenido = "pan\\nleche\\nhuevos"\ncontenido.each_line do |linea|\n  puts "- #{linea.strip}"\nend', 'Añade una línea al «archivo» con `\\ncafé`.', ['huevos', 'huevos\\ncafé']),
    Q('`File.write` **borra** lo que había. Con `"a"` añade al final.', 'Quieres sumar un registro sin perder los anteriores. ¿Cuál usas?', ['`File.write("log.txt", "nuevo")`', '`File.open("log.txt", "a") { |f| f.puts "nuevo" }`', 'Cualquiera'], 1, 'La `"a"` es de *append*: escribe al final.'),
    Q('Antes de leer o crear, pregunta si ya existe.', '¿Qué hace `Dir.mkdir("fotos") unless Dir.exist?("fotos")`?', ['Borra la carpeta y la crea', 'La crea solo si no existe', 'Falla siempre'], 1, '`unless` evita el error de crear algo que ya está.')
  ],
  18: [
    M('Una lambda es un bloque guardado en una variable. Corre con `call`.', 'suma = ->(a, b) { a + b }\nputs suma.call(2, 3)', 'Haz que multiplique.', ['a + b', 'a * b']),
    M('Un Proc es parecido, pero perdona los argumentos que falten.', 'doble = Proc.new { |x| x * 2 }\nputs doble.call(5)', 'Cambia el número o la cuenta. Por ejemplo, `x * 10`.', ['x * 2', 'x * 10']),
    R('La lambda **exige** los argumentos exactos. El Proc ignora los que sobran.', 'con_proc = Proc.new { |a, b| a + b }\nputs con_proc.call(1, 2, 3, 4)', 'Cambia `Proc.new` por `lambda` y ejecútalo.', ['Proc.new', 'lambda'], { prueba: '!ArgumentError' })
  ],
  19: [
    Q('Simula el código en tu cabeza, línea por línea, antes de responder.', '¿Qué muestra?', ['`3`', '`6`', '`123`'], 1, 'Acumula 1, 2 y 3: seis.', 'total = 0\n[1, 2, 3].each { |n| total += n }\nputs total'),
    E('Mezcla lo que sabes: array, bloque y texto.', 'notas = [7, 9, 4]\naprobadas = notas.select { |n| n >= 7 }\n', 'Muestra cuántas aprobaste: `puts aprobadas.length`.', '+puts aprobadas.length'),
    M('Última: cambia algo y predice la salida **antes** de ejecutar.', 'def filtro(lista)\n  lista.map { |n| n * n }.select { |n| n.even? }\nend\nputs filtro([1, 2, 3, 4]).inspect', 'Cambia `even?` por `odd?`. ¿Qué números quedan?', ['even?', 'odd?'])
  ]
};
