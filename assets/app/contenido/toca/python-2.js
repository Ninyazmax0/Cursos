import { T, M, E, R, A, Q } from './formato.js';

export default {
  10: [
    M('Un texto se puede recorrer **por posiciones**, como una lista.', 'nombre = "Python"\nprint(nombre[0])\nprint(nombre[-1])\nprint(len(nombre))', 'Pide la cuarta letra: cambia `[0]` por `[3]`.', ['[0]', '[3]']),
    M('`[inicio:fin]` corta un pedazo. El `fin` **no entra**.', 'texto = "Verdadera Academia"\nprint(texto[0:9])', 'Haz que salga solo `Academia`.', ['[0:9]', '[10:]'], { prueba: '+Academia' }),
    E('Con `f` antes de las comillas, lo que va en `{}` se reemplaza.', 'nombre = "Steven"\nnivel = 42\n', 'Muestra `Jugador: Steven, nivel 42` con una f-string.', '+print(f"Jugador: {nombre}, nivel {nivel}")', { prueba: '/print\\(\\s*f["\'].*\\{nombre\\}.*\\{nivel\\}/' }),
    M('Los textos traen métodos: `upper`, `lower`, `strip`, `replace`.', 'frase = "  hola mundo  "\nprint("[" + frase.upper() + "]")', 'Los corchetes dejan ver los espacios. Quítalos con `frase.strip().upper()`.', ['frase.upper()', 'frase.strip().upper()']),
    M('`split` corta en una lista; `join` la vuelve texto.', 'equipos = "Mario,Luigi,Peach"\nlista = equipos.split(",")\nprint(lista)\nprint(" y ".join(lista))', 'Únelos con ` - ` en vez de ` y `.', ['" y "', '" - "'])
  ],
  11: [
    R('Una **tupla** es una lista que no se puede cambiar. Va con `( )`.', 'dias = ("Lunes", "Martes")\nprint(dias[0])', 'Intenta cambiarla: añade `dias[0] = "Domingo"`.', ['print(dias[0])', 'print(dias[0])\ndias[0] = "Domingo"'], { prueba: '!TypeError' }),
    M('Un **set** no admite repetidos.', 'votos = [1, 2, 1, 3, 2, 1]\nprint(set(votos))', 'Añade votos repetidos y uno nuevo, `9`.', ['3, 2, 1]', '3, 2, 1, 9, 9]']),
    M('Con sets comparas grupos: `|` junta, `&` lo común, `-` lo que sobra.', 'a = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(a | b)', 'Muestra solo los que están en **los dos**.', ['a | b', 'a & b']),
    Q('Lista: cambia. Tupla: fija. Set: sin repetidos. Diccionario: con nombres.', 'Los correos de quienes se apuntaron, sin repetir:', ['Lista', 'Set', 'Tupla'], 1, 'El set descarta los duplicados solo.'),
    E('`set()` limpia y `list()` devuelve a lista.', 'numeros = [1, 2, 2, 3, 3, 3]\n', 'Muestra la lista sin repetidos.', '+print(list(set(numeros)))', { prueba: '+[1, 2, 3]' })
  ],
  12: [
    R('La gente escribe lo que quiere. Sin protección, el programa muere.', 'respuesta = "16"   # lo que escribió la persona\nedad = int(respuesta)\nprint(edad)', 'Que la persona escriba `dieciséis`.', ['"16"', '"dieciséis"'], { prueba: '!ValueError' }),
    A('`try` intenta; `except` dice qué hacer si falla.', 'respuesta = "hola"\nedad = int(respuesta)\nprint("Tienes", edad)', 'Mete las dos últimas líneas en un `try:` y añade `except ValueError:` con `print("Eso no es un número")`.', 'respuesta = "hola"\ntry:\n    edad = int(respuesta)\n    print("Tienes", edad)\nexcept ValueError:\n    print("Eso no es un número")'),
    M('Cada tipo de error se puede atrapar por separado.', 'respuesta = "0"\ntry:\n    print(100 / int(respuesta))\nexcept ValueError:\n    print("No es número")\nexcept ZeroDivisionError:\n    print("No se divide entre cero")', 'Provoca el **otro** mensaje.', ['"0"', '"cero"'], { prueba: '+No es número' }),
    E('`finally` corre **siempre**, falle o no.', 'try:\n    print(10 / 2)\nexcept ZeroDivisionError:\n    print("Error")\n', 'Añade `finally:` y debajo `print("Fin")`.', '+finally:\n    print("Fin")'),
    M('Con `while` + `try` insistes hasta que sirva.', 'intentos = ["a", "b", "17"]\nwhile True:\n    try:\n        edad = int(intentos.pop(0))\n        break\n    except ValueError:\n        print("Otra vez")\nprint("Edad:", edad)', 'Haz que acierte a la primera: deja solo `"17"`.', ['["a", "b", "17"]', '["17"]'])
  ],
  13: [
    Q('Una **clase** es un molde para fabricar muchas cosas parecidas.', 'Cien personajes con nombre y vida:', ['Cien diccionarios escritos a mano', 'Una clase y cien objetos'], 1, 'El molde se escribe una vez.'),
    M('`class` define el molde; llamarlo crea un **objeto**.', 'class Personaje:\n    vida = 100\n\nuno = Personaje()\nprint(uno.vida)', 'Cambia la vida con la que nacen.', ['vida = 100', 'vida = 500']),
    E('`__init__` corre al crear y guarda datos en `self`.', 'class Guerrero:\n    def __init__(self, nombre, vida):\n        self.nombre = nombre\n        self.vida = vida\n\ng1 = Guerrero("Ana", 150)\nprint(g1.nombre, g1.vida)', 'Crea `g2` con otro nombre y vida, y muéstralo.', '+g2 = Guerrero("Leo", 90)\nprint(g2.nombre, g2.vida)', { prueba: '/g2\\s*=\\s*Guerrero\\([\\s\\S]*print\\([^)]*g2/' }),
    A('`self` es «**este** objeto». Sin él, el dato se pierde.', 'class Guerrero:\n    def __init__(self, nombre):\n        nombre = nombre\n\nprint(Guerrero("Ana").nombre)', 'Falla. Guarda el nombre en el objeto.', ['        nombre = nombre', '        self.nombre = nombre']),
    M('Cada objeto tiene **su propia** memoria.', 'class Enemigo:\n    def __init__(self, hp):\n        self.hp = hp\n\na = Enemigo(50)\nb = Enemigo(50)\na.hp -= 30\nprint(a.hp, b.hp)', 'Golpea también a `b`, con otro daño.', ['a.hp -= 30', 'a.hp -= 30\nb.hp -= 10'])
  ],
  14: [
    E('Un **método** es una función dentro de la clase.', 'class Guerrero:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def gritar(self):\n        print(self.nombre, "grita")\n\ng = Guerrero("Ana")', 'Haz que grite: llama `g.gritar()`.', '+g.gritar()'),
    M('Un método puede **cambiar** los datos del objeto.', 'class Jefe:\n    def __init__(self):\n        self.hp = 1000\n\n    def golpe(self, dano):\n        self.hp -= dano\n\nj = Jefe()\nj.golpe(100)\nprint(j.hp)', 'Dale dos golpes.', ['j.golpe(100)\n', 'j.golpe(100)\nj.golpe(250)\n']),
    M('También puede **devolver** una respuesta con `return`.', 'class Jugador:\n    def __init__(self, hp):\n        self.hp = hp\n\n    def esta_vivo(self):\n        return self.hp > 0\n\nprint(Jugador(10).esta_vivo())', 'Crea uno sin vida y mira la respuesta.', ['Jugador(10)', 'Jugador(0)']),
    R('Todo método recibe `self` primero. Python lo pasa solo.', 'class Perro:\n    def ladrar(self):\n        print("Guau")\n\nPerro().ladrar()', 'Borra `self` del paréntesis de `ladrar` y ejecuta.', ['ladrar(self)', 'ladrar()'], { prueba: '!TypeError' }),
    M('El punto de `lista.sort()` es lo mismo: llamar un método de un objeto.', 'lista = [3, 1, 2]\nlista.sort()\nprint(lista)', 'Usa `lista.reverse()` en vez de `sort`.', ['lista.sort()', 'lista.reverse()'])
  ],
  15: [
    Q('**Herencia**: lo común se escribe una vez en un «padre».', 'Guerrero, Mago y Arquero comparten nombre y vida:', ['Copiar el código en las tres', 'Una clase Personaje de la que hereden'], 1, 'Si cambia algo, se toca un solo sitio.'),
    M('`class Guerrero(Personaje)` recibe todo lo del padre.', 'class Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nclass Guerrero(Personaje):\n    def atacar(self):\n        print(self.nombre, "usa la espada")\n\nGuerrero("Ana").atacar()', 'Cambia el arma o el nombre.', ['espada', 'lanza']),
    M('Si el hijo repite un método, **gana el suyo**.', 'class Animal:\n    def hablar(self):\n        print("...")\n\nclass Perro(Animal):\n    def hablar(self):\n        print("Guau")\n\nPerro().hablar()', 'Crea el animal genérico en vez del perro.', ['Perro().hablar()', 'Animal().hablar()']),
    A('`super()` llama al padre para no repetir su trabajo.', 'class Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nclass Paladin(Personaje):\n    def __init__(self, nombre):\n        self.fe = 10\n\nprint(Paladin("Sol").nombre)', 'Se perdió el nombre. Añade `super().__init__(nombre)` en el hijo.', ['        self.fe = 10', '        super().__init__(nombre)\n        self.fe = 10']),
    E('Un arreglo en el padre arregla a **todos** los hijos.', 'class Enemigo:\n    def morir(self):\n        print("Derrotado")\n\nclass Goblin(Enemigo):\n    pass\n\nclass Orco(Enemigo):\n    pass\n\nGoblin().morir()\nOrco().morir()', 'Cambia el mensaje **solo en el padre** por `Cayó. +10 XP`.', ['"Derrotado"', '"Cayó. +10 XP"'])
  ],
  16: [
    Q('Un **módulo** es código ya hecho que puedes traer.', 'Necesitas una raíz cuadrada:', ['Escribir tu propio algoritmo', '`import math`'], 1, 'Ya está hecho y probado.'),
    M('`import math` y se usa con el nombre delante.', 'import math\nprint(math.sqrt(16))\nprint(math.pi)', 'Calcula la raíz de 144.', ['sqrt(16)', 'sqrt(144)']),
    A('`from math import sqrt` trae solo eso, sin prefijo.', 'from math import sqrt\nprint(math.sqrt(25))', 'Falla: `math` no se importó. Usa `sqrt` a secas.', ['math.sqrt', 'sqrt']),
    M('`as` le pone un apodo.', 'import random as r\nr.seed(1)\nprint(r.randint(1, 100))', 'Pide un número entre 1 y 6, como un dado.', ['1, 100', '1, 6']),
    E('Tus archivos también son módulos.', 'with open("utiles.py", "w") as f:\n    f.write("def nivel(xp):\\n    return xp // 100\\n")\n\nimport utiles\n', 'Usa tu módulo: muestra `utiles.nivel(750)`.', '+print(utiles.nivel(750))')
  ],
  17: [
    Q('Las variables **mueren** al cerrar el programa. Un archivo, no.', 'Para que el puntaje siga mañana:', ['Guardarlo en una variable', 'Escribirlo en un archivo'], 1, 'La memoria se borra al salir.'),
    M('`open(…, "w")` crea o **pisa** el archivo. `with` lo cierra solo.', 'with open("datos.txt", "w") as f:\n    f.write("Puntaje: 1500")\n\nwith open("datos.txt") as f:\n    print(f.read())', 'Guarda otro puntaje.', ['1500', '9999']),
    E('Se puede leer línea por línea.', 'with open("notas.txt", "w") as f:\n    f.write("pan\\nleche\\n")\n\nwith open("notas.txt") as f:\n    for linea in f:\n        print("-", linea.strip())', 'Guarda una tercera línea en el primer bloque.', ['leche\\n"', 'leche\\ncafé\\n"']),
    A('`"w"` borra; `"a"` **añade** al final.', 'with open("log.txt", "w") as f:\n    f.write("lunes\\n")\nwith open("log.txt", "w") as f:\n    f.write("martes\\n")\nprint(open("log.txt").read())', 'Se perdió el lunes. Abre la segunda vez con `"a"`.', ['"log.txt", "w") as f:\n    f.write("martes', '"log.txt", "a") as f:\n    f.write("martes']),
    A('Leer un archivo que no existe lanza `FileNotFoundError`.', 'with open("puntaje.txt") as f:\n    print(f.read())', 'Protégelo: `try` y `except FileNotFoundError:` que muestre `Sin puntaje aún`.', 'try:\n    with open("puntaje.txt") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print("Sin puntaje aún")')
  ],
  18: [
    T('Un **algoritmo** son pasos en orden para resolver algo. Este busca el mayor.', 'numeros = [4, 9, 2]\nmayor = numeros[0]\nfor n in numeros:\n    if n > mayor:\n        mayor = n\nprint(mayor)', 'Ejecútalo con **Paso a paso** y mira cómo cambia `mayor`.'),
    M('**Búsqueda lineal**: revisar uno por uno hasta encontrar.', 'def buscar(lista, objetivo):\n    for i in range(len(lista)):\n        if lista[i] == objetivo:\n            return i\n    return -1\n\nprint(buscar([5, 8, 3], 3))', 'Busca algo que no esté.', ['[5, 8, 3], 3', '[5, 8, 3], 7']),
    M('**Burbuja**: compara vecinos y los cambia si están al revés.', 'lista = [5, 2, 4, 1]\nfor i in range(len(lista)):\n    for j in range(len(lista) - i - 1):\n        if lista[j] > lista[j + 1]:\n            lista[j], lista[j + 1] = lista[j + 1], lista[j]\nprint(lista)', 'Ordena de mayor a menor: cambia un símbolo.', ['lista[j] > lista[j + 1]', 'lista[j] < lista[j + 1]']),
    R('**Recursión**: la función se llama a sí misma. Necesita un final.', 'def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))', 'Llámala con `-1`: nunca llega a 0.', ['factorial(5)', 'factorial(-1)'], { prueba: '!RecursionError' }),
    Q('Programar es partir un problema hasta que cada trozo sea fácil.', 'No sabes cómo empezar un programa grande:', ['Escribir todo de una vez', 'Sacar el paso más pequeño y hacerlo funcionar'], 1, 'Un trozo que corre vale más que un plan entero sin probar.')
  ],
  19: [
    E('Llegaste. Une función, lista y condición.', 'def aprobados(notas):\n    pass\n\nprint(aprobados([9, 4, 7]))', 'Cambia `pass` para que devuelva cuántas notas son 7 o más.', ['    pass', '    return len([n for n in notas if n >= 7])'], { prueba: '+2' }),
    M('Variables, decisiones, bucles, funciones, clases: ya las viste todas.', 'class Cuenta:\n    def __init__(self):\n        self.saldo = 0\n\n    def meter(self, x):\n        if x > 0:\n            self.saldo += x\n\nc = Cuenta()\nfor x in [10, -5, 20]:\n    c.meter(x)\nprint(c.saldo)', 'Predice qué pasa si quitas el `if`. Después cambia `x > 0` por `True`.', ['x > 0', 'True']),
    Q('Lee el código **antes** de responder.', '¿Qué muestra?', ['`[1, 2, 3, 4]`', '`[1, 2, 3]`', 'Error'], 0, '`b` es la misma lista, no una copia.', 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)'),
    Q('Lo que sigue es construir algo tuyo.', '¿Cuál es el mejor siguiente paso?', ['Ver otro curso entero', 'Un proyecto pequeño que uses'], 1, 'La Ruta P está justo para eso.'),
    E('Última línea del tronco. Escríbela tú.', '\n', 'Muestra con `print` lo que quieras decirte.', 'print("Lo logré")', { prueba: '/print\\(.+\\)/' })
  ],
  'P-01': [
    Q('El programa mira cada archivo, ve su **extensión** y lo mueve a su carpeta.', '¿Qué necesita saber primero de cada archivo?', ['Su tamaño', 'Su extensión', 'Cuándo se creó'], 1, 'La extensión dice de qué tipo es.'),
    A('`suffix` da la extensión. Las cámaras escriben `.JPG` en mayúsculas.', 'from pathlib import Path\nfor nombre in ["foto.JPG", "tarea.pdf", "meme.jpg"]:\n    if Path(nombre).suffix == ".jpg":\n        print("foto:", nombre)', 'Se escapa `foto.JPG`. Añade `.lower()`.', ['.suffix ==', '.suffix.lower() ==']),
    A('Antes de mover con `rename`, la carpeta tiene que existir.', 'from pathlib import Path\nPath("foto.jpg").write_text("x")\ndestino = Path("imagenes")\n\nPath("foto.jpg").rename(destino / "foto.jpg")\nprint(list(destino.iterdir()))', 'Falla: `imagenes` no existe. Créala con `destino.mkdir(exist_ok=True)`.', ['Path("imagenes")\n\n', 'Path("imagenes")\ndestino.mkdir(exist_ok=True)\n'])
  ],
  'P-02': [
    M('Un `.csv` es una tabla en texto: la primera línea nombra las columnas.', 'import csv, io\ntexto = "categoria,monto\\ncomida,2.50\\nbus,0.75"\nfor fila in csv.DictReader(io.StringIO(texto)):\n    print(fila["categoria"], fila["monto"])', 'Añade un gasto al texto: `\\nlibros,8.00`.', ['bus,0.75', 'bus,0.75\\nlibros,8.00']),
    A('Del archivo todo llega como **texto**. Sumar textos los pega.', 'a = "2.50"\nb = "0.75"\nprint(a + b)', 'Que sume 3.25: convierte los dos con `float()`.', ['a + b', 'float(a) + float(b)']),
    E('Un diccionario lleva la cuenta. `get(c, 0)` es «lo que había, o cero».', 'totales = {}\nfor cat, monto in [("comida", 2.5), ("bus", 0.75), ("comida", 1.0)]:\n    pass\nprint(totales)', 'Cambia `pass` para que sume el monto a su categoría.', ['    pass', '    totales[cat] = totales.get(cat, 0) + monto'], { prueba: '+3.5' })
  ],
  'P-03': [
    A('Dos archivos con distinto nombre pueden ser **la misma foto**. Mira el contenido.', 'vistos = set()\nfor nombre, contenido in [("a.txt", "sol"), ("b.txt", "mar"), ("c.txt", "sol")]:\n    if nombre in vistos:\n        print("repetido:", nombre)\n    vistos.add(nombre)\nprint("fin")', 'Compara y guarda el `contenido`, no el nombre.', [['if nombre in', 'if contenido in'], ['vistos.add(nombre)', 'vistos.add(contenido)']]),
    M('La **huella** `sha256` resume un contenido: igual contenido, igual huella.', 'import hashlib\nfor p in ["hola", "hola", "Hola"]:\n    print(hashlib.sha256(p.encode()).hexdigest()[:12])', 'Haz las tres iguales y mira las huellas.', ['"Hola"]', '"hola"]']),
    Q('Si el programa borra y se equivoca, no hay vuelta.', '¿Qué hace un cazador de duplicados prudente?', ['Borra las copias', 'Las mueve a una carpeta para revisarlas'], 1, 'Apartar se deshace; borrar, no.')
  ],
  'P-04': [
    M('**JSON** guarda listas y diccionarios como texto. `dumps` escribe; `loads` lee.', 'import json\nentradas = [{"texto": "Hoy entendí los bucles"}]\nguardado = json.dumps(entradas, ensure_ascii=False)\nprint(json.loads(guardado)[0]["texto"])', 'Escribe tu propia entrada.', ['entendí los bucles', 'probé cambiar código']),
    A('`in` distingue mayúsculas. Una persona, no.', 'texto = "Hoy Entendí los BUCLES"\nprint("bucles" in texto)', 'Que diga `True`: baja el texto con `.lower()`.', ['in texto', 'in texto.lower()']),
    A('El primer día el diario **no existe**: leerlo falla.', 'from pathlib import Path\ndiario = Path("diario.txt")\nprint(diario.read_text())', 'Si no existe, usa texto vacío: `diario.read_text() if diario.exists() else "vacío"`.', ['diario.read_text()', 'diario.read_text() if diario.exists() else "vacío"'])
  ],
  'P-05': [
    Q('Una copia **incremental** solo copia lo nuevo y lo que cambió.', 'Ayer copiaste 500 fotos y hoy hay 3 nuevas. ¿Qué copia?', ['Las 503', 'Las 3'], 1, 'Lo demás ya está igual.'),
    A('Hay que copiar si **falta** o si **es distinto**.', 'original = {"a": "v2", "b": "v1", "c": "v1"}\ncopia = {"a": "v1", "b": "v1"}\nfor n, v in original.items():\n    if n not in copia:\n        print("copiar", n)', '`a` cambió y no se copia. Añade `or copia[n] != v`.', ['not in copia:', 'not in copia or copia[n] != v:']),
    E('`shutil.copy2` copia sin tocar el original. Y una copia se **comprueba**.', 'import shutil\nfrom pathlib import Path\nPath("tarea.txt").write_text("importante")\nshutil.copy2("tarea.txt", "copia.txt")\n', 'Comprueba: muestra si las dos dicen lo mismo.', '+print(Path("tarea.txt").read_text() == Path("copia.txt").read_text())', { prueba: '+True' })
  ]
};
