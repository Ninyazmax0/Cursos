import { T, M, E, R, A, Q } from './formato.js';

export default {
  0: [
    T('Programar es dar **instrucciones exactas**. La computadora las hace de arriba abajo.', 'print("Primero esto")\nprint("Después esto")', 'Pulsa **Ejecutar**. Por ejemplo, si cambias el orden de las líneas, cambia el orden en que sale.'),
    M('Una **variable** es un nombre que guarda algo. `print` lo muestra.', 'nivel = 1\nnombre = "Steven"\nprint(nombre)', 'Cambia `print(nombre)` para que muestre el nivel. Sin comillas.', ['print(nombre)', 'print(nivel)']),
    E('Si vuelves a asignar, **gana la última**.', 'poder = 1\n\nprint(poder)', 'En la línea vacía, escribe `poder = 5000`. Antes de ejecutar, adivina qué sale.', ['1\n\n', '1\npoder = 5000\n']),
    M('Un programa puede saludar a quien sea si el dato está en una variable.', 'usuario = "Ana"\nprint("Bienvenida,", usuario)', 'Pon otro nombre. Por ejemplo, `usuario = "Leo"`.', ['Ana', 'Leo']),
    M('`input()` pregunta y espera. Aquí la respuesta va escrita a mano para que pruebes.', 'victima = "Sol"   # esto lo haría input("¿Tu nombre? ")\nprint("¡Has caído, " + victima + "!")', 'Cambia la «respuesta» del usuario.', ['"Sol"', '"Max"']),
    A('Lo que entra por `input()` es **siempre texto**, aunque sean números.', 'edad = "15"   # así llega desde input()\nprint(edad + 1)', 'Falla: no se suma texto con número. Conviértelo con `int(edad)`.', ['edad + 1', 'int(edad) + 1']),
    E('Ya sabes guardar y mostrar. Ahora sin ayuda.', '\n', 'Crea una variable `juego` con un nombre entre comillas y muéstrala.', 'juego = "Ajedrez"\nprint(juego)', { prueba: '/juego\\s*=\\s*["\'].+["\'][\\s\\S]*print\\(\\s*juego\\s*\\)/' })
  ],
  1: [
    M('`+ - * /` hacen cuentas. `/` siempre da decimal.', 'a = 10\nb = 5\nprint(a + b)\nprint(a / b)', 'Cambia `+` por `*` y mira.', ['a + b', 'a * b']),
    M('Se opera con los **nombres**; Python usa lo que guardan.', 'balas_pistola = 12\nbalas_escopeta = 8\ntotal = balas_pistola + balas_escopeta\nprint("Munición:", total)', 'Recoge más balas: sube uno de los dos números.', ['escopeta = 8', 'escopeta = 30']),
    M('`//` divide sin decimales; `%` es **lo que sobra**.', 'print(10 // 3)\nprint(10 % 3)', 'Reparte 17 entre 5. Cambia los dos números de ambas líneas.', [['10 // 3', '17 // 5'], ['10 % 3', '17 % 5']]),
    A('Con texto, `+` **pega**: `"10" + "5"` es `105`.', 'a = "10"\nb = "5"\nprint(a + b)', 'Quita las comillas para que sume 15.', [['"10"', '10'], ['"5"', '5']]),
    E('`int()` convierte texto en número.', 'dinero = "20"   # llegó de input()\n\nprint(dinero + 5)', 'En la línea vacía escribe `dinero = int(dinero)`.', ['input()\n\n', 'input()\ndinero = int(dinero)\n'])
  ],
  2: [
    M('Un programa decide: según un dato, hace una cosa u otra.', 'vidas = 3\nif vidas == 0:\n    print("Game Over")\nelse:\n    print("Sigues jugando")', 'Haz que termine la partida.', ['vidas = 3', 'vidas = 0']),
    M('Comparar da `True` o `False`: `== != > < >=`.', 'a = 5\nb = 8\nprint(a > b)\nprint(a != b)', 'Cambia `a` hasta que `a > b` sea `True`.', ['a = 5', 'a = 10']),
    M('`if` ejecuta lo de dentro **solo si** se cumple.', 'lvl = 12\nprint("Verificando…")\nif lvl >= 18:\n    print("¡Pasas!")', 'Con 12 no pasa. Súbele el nivel.', ['lvl = 12', 'lvl = 20']),
    R('Lo que pertenece al `if` va con **4 espacios**. Python los exige.', 'lvl = 18\nif lvl >= 18:\n    print("¡Pasas!")', 'Borra los espacios antes de `print`.', ['    print', 'print'], { prueba: '!IndentationError' }),
    M('`elif` prueba otra condición; `else` es el plan final.', 'clima = "Nevando"\nif clima == "Soleado":\n    print("Camiseta")\nelif clima == "Nevando":\n    print("Abrigo")\nelse:\n    print("Paraguas")', 'Haz que salga `Paraguas`.', ['clima = "Nevando"', 'clima = "Lluvia"'], { prueba: '+Paraguas' })
  ],
  3: [
    M('Un **bucle** repite para que no escribas lo mismo mil veces.', 'n = 0\nwhile n < 3:\n    print("Otra vez")\n    n = n + 1', 'Haz que salga diez veces cambiando un número.', ['< 3', '< 10']),
    R('`while True` no termina nunca. La app lo corta por ti.', 'n = 0\nwhile n < 3:\n    n = n + 1\nprint("fin")', 'Cambia la condición por `True` y ejecuta. Verás cómo se corta un bucle infinito.', ['n < 3', 'True'], { prueba: '!TimeoutError' }),
    A('Dentro del `while` algo tiene que **acercarlo al final**.', 'balas = 3\nwhile balas > 0:\n    print("¡Pang!")\nprint("Sin balas")', 'No termina: falta restar. Añade `balas = balas - 1` dentro.', ['¡Pang!")\n', '¡Pang!")\n    balas = balas - 1\n']),
    M('`x -= 1` es `x = x - 1`, más corto.', 'vida = 100\nwhile vida > 0:\n    print(vida)\n    vida -= 25', 'Haz que cada golpe quite 50.', ['-= 25', '-= 50']),
    E('`break` sale del bucle **ahora mismo**.', 'intento = 1\nwhile intento <= 10:\n    print("Intento", intento)\n\n    intento += 1', 'Que pare en el 3: en la línea vacía escribe `if intento == 3:` y debajo `break`.', ['intento)\n\n', 'intento)\n    if intento == 3:\n        break\n'])
  ],
  4: [
    Q('`while` repite **mientras** algo sea verdad; `for`, **una vez por cada cosa**.', 'Tienes 5 amigos y quieres saludar a cada uno. ¿Cuál usas?', ['`for`', '`while True`'], 0, 'Sabes cuántos son: uno por cada uno.'),
    M('`for` recorre letra por letra o elemento por elemento.', 'for letra in "SOL":\n    print(letra)', 'Pon tu nombre en lugar de `"SOL"`.', ['SOL', 'LEO']),
    M('`range(5)` da 0, 1, 2, 3, 4. **El 5 no entra**.', 'for i in range(5):\n    print(i)', 'Cambia el número y mira dónde para.', ['range(5)', 'range(3)']),
    M('`range(inicio, fin, salto)`.', 'for n in range(2, 10, 2):\n    print(n)', 'Haz que cuente de 5 en 5 hasta 50.', ['range(2, 10, 2)', 'range(5, 51, 5)'], { prueba: '+50' }),
    Q('Si sabes cuántas veces, `for`. Si depende de algo que pasa, `while`.', '«Pide la clave hasta que acierte»:', ['`for`', '`while`'], 1, 'No sabes cuántos intentos serán.')
  ],
  5: [
    M('Una **función** junta pasos bajo un nombre. Se escribe una vez y se usa muchas.', 'def enemigo_muere():\n    print("+100 puntos")\n    print("¡Boom!")\n\nenemigo_muere()', 'Mata a dos enemigos: llámala otra vez.', ['\n\nenemigo_muere()', '\n\nenemigo_muere()\nenemigo_muere()']),
    E('`def nombre():` y debajo, con sangría, lo que hace. `pass` es «nada todavía».', 'def saludar():\n    pass\n\nsaludar()', 'Cambia `pass` por un `print` con lo que quieras.', ['    pass', '    print("¡Qué tal!")'], { prueba: '/def saludar\\(\\):\\s*\\n\\s+print\\(/' }),
    A('Definir **no ejecuta**. Para correrla, se llama con `()`.', 'def mostrar_menu():\n    print("1. Jugar")\n    print("2. Salir")\n', 'No sale nada. Llámala abajo.', '+mostrar_menu()'),
    A('Python lee de arriba abajo: no puedes usar lo que aún no existe.', 'saludar()\n\ndef saludar():\n    print("Hola")', 'Falla. Mueve la llamada **debajo** de la función.', 'def saludar():\n    print("Hola")\n\nsaludar()'),
    M('Un programa real se arma con funciones de nombres claros.', 'def bienvenida():\n    print("=== BATALLA ===")\n\ndef instrucciones():\n    print("Sobrevive")\n\nbienvenida()\ninstrucciones()', 'Cambia el orden de las dos llamadas.', ['bienvenida()\ninstrucciones()', 'instrucciones()\nbienvenida()'])
  ],
  6: [
    M('Un **parámetro** es el dato que la función recibe.', 'def saludar(nombre):\n    print("¡Hola,", nombre)\n\nsaludar("Steven")', 'Saluda a alguien más.', ['"Steven"', '"Ana"']),
    M('Varios parámetros se llenan **en orden**.', 'def daño(ataque, defensa):\n    print("Daño:", ataque - defensa)\n\ndaño(50, 20)', 'Dale la vuelta: `daño(20, 50)`. Fíjate en el signo.', ['daño(50, 20)', 'daño(20, 50)']),
    A('`return` **entrega** el resultado. `print` solo lo enseña.', 'def doble(n):\n    print(n * 2)\n\ntotal = doble(4) + 1\nprint(total)', 'Revienta porque `doble` no devuelve nada. Cambia su `print` por `return`.', ['print(n * 2)', 'return n * 2']),
    M('Al llegar a `return`, la función **termina ahí**.', 'def probar():\n    return "antes"\n    print("nunca se ve")\n\nprint(probar())', 'Sube el `print` encima del `return` y mira cómo ahora sí sale.', ['    return "antes"\n    print("nunca se ve")', '    print("ahora sí")\n    return "antes"']),
    R('Lo creado dentro de una función **no existe fuera**.', 'def calcular():\n    secreto = 999\n    return secreto\n\nprint(calcular())', 'Añade al final `print(secreto)`.', ['print(calcular())', 'print(calcular())\nprint(secreto)'], { prueba: '!NameError' })
  ],
  7: [
    Q('Una **lista** guarda muchas cosas bajo un solo nombre.', 'Puntuaciones de 100 jugadores:', ['100 variables', 'Una lista'], 1, 'Una lista y un bucle bastan.'),
    M('Se cuenta **desde 0**. `-1` es el último.', 'armas = ["Espada", "Hacha", "Arco"]\nprint(armas[0])', 'Pide el último con `-1`.', ['[0]', '[-1]']),
    E('Las listas cambian: asignar, `append`, `remove`.', 'mochila = ["Poción", "Espada"]\n\nprint(mochila)', 'Guarda un escudo: `mochila.append("Escudo")`.', ['"Espada"]\n\n', '"Espada"]\nmochila.append("Escudo")\n']),
    R('`len()` dice cuántos hay. El último índice es `len - 1`.', 'equipo = ["Mario", "Luigi", "Peach"]\nprint(len(equipo))', 'Pide `equipo[3]` en una línea nueva: hay 3, pero llegan hasta el 2.', ['print(len(equipo))', 'print(len(equipo))\nprint(equipo[3])'], { prueba: '!IndexError' }),
    M('Una lista puede mezclar textos, números y `True`/`False`.', 'perfil = ["Steven", 16, True, 9.5]\nprint(perfil[0], perfil[1])', 'Muestra el último dato.', ['perfil[0], perfil[1]', 'perfil[-1]'])
  ],
  8: [
    M('`for x in lista` entrega cada elemento, uno por vuelta.', 'enemigos = ["Orco", "Goblin"]\nfor monstruo in enemigos:\n    print("¡Aparece", monstruo)', 'Añade un dragón a la lista.', ['"Goblin"]', '"Goblin", "Dragón"]']),
    A('**Acumulador**: empieza en 0 y va sumando.', 'notas = [8, 9, 7]\ntotal = 0\nfor nota in notas:\n    total = nota\nprint(total)', 'Sale 7 en vez de 24. Que **sume** con `+=`.', ['total = nota', 'total += nota']),
    M('`x` es una copia. Para cambiar la lista, usa la **posición**.', 'precios = [10, 20, 30]\nfor p in precios:\n    p = p * 2\nprint(precios)', 'No cambió nada. Usa `for i in range(len(precios)):` y `precios[i] *= 2`.', ['for p in precios:\n    p = p * 2', 'for i in range(len(precios)):\n    precios[i] *= 2']),
    M('`in` pregunta si algo está, sin bucle.', 'bolsa = ["llave", "mapa"]\nprint("llave" in bolsa)\nprint("oro" in bolsa)', 'Mete `"oro"` en la lista.', ['"mapa"]', '"mapa", "oro"]']),
    M('Lista vacía + `append` dentro de un `if` = filtrar.', 'puntos = [45, 80, 30, 95]\naprobados = []\nfor p in puntos:\n    if p >= 60:\n        aprobados.append(p)\nprint(aprobados)', 'Baja la nota mínima a 40.', ['>= 60', '>= 40'])
  ],
  9: [
    M('Un **diccionario** pone nombre a cada dato: ya no recuerdas posiciones.', 'jugador = {"nombre": "Steven", "edad": 16}\nprint(jugador["nombre"])', 'Muestra la edad.', ['jugador["nombre"]', 'jugador["edad"]']),
    E('Con la llave lees, cambias o añades.', 'heroe = {"nombre": "Aragorn", "nivel": 20}\n\nprint(heroe)', 'Súbelo a nivel 21: `heroe["nivel"] = 21`.', ['20}\n\n', '20}\nheroe["nivel"] = 21\n']),
    M('Recorrerlo da las llaves. `.items()` da llave **y** valor.', 'stats = {"fuerza": 80, "magia": 95}\nfor llave in stats:\n    print(llave)', 'Usa `for llave, valor in stats.items():` y muestra los dos.', ['for llave in stats:\n    print(llave)', 'for llave, valor in stats.items():\n    print(llave, valor)']),
    A('Pedir una llave que no está da `KeyError`. Pregunta antes con `in`.', 'item = {"nombre": "Espada"}\nprint(item["magia"])', 'Protégelo: usa `item.get("magia", "sin magia")`.', ['item["magia"]', 'item.get("magia", "sin magia")']),
    M('Casi toda app real es una **lista de diccionarios**.', 'equipo = [{"nombre": "Ana", "nivel": 15}, {"nombre": "Luis", "nivel": 20}]\nfor p in equipo:\n    print(p["nombre"], p["nivel"])', 'Ficha a alguien más.', ['"nivel": 20}]', '"nivel": 20}, {"nombre": "Sol", "nivel": 9}]'])
  ]
};
