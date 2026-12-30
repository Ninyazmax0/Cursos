import { T, M, E, R, A, Q } from './formato.js';

const PROMEDIO = 'def promedio(notas):\n    total = 0\n    for n in notas:\n        total += n\n    return total / len(notas)\n\nprint(promedio([8, 6, 10]))';

export default {
  0: [
    A('La IA escribe lo que **suena** probable. No lo ejecutó. Esto se ve perfecto y está mal.', 'def area_triangulo(base, altura):\n    return base * altura\n\nprint(area_triangulo(10, 4))', 'El área de ese triángulo es 20, no 40. Arréglalo.', ['base * altura', 'base * altura / 2']),
    Q('Antes de aceptar código: entenderlo, probarlo y saber qué pasa si falla.', '¿Cuál de estas basta para aceptarlo?', ['Se ve ordenado', 'Lo probé con un caso normal y con uno raro', 'La IA dijo que funciona'], 1, 'Ordenado y seguro de sí mismo no significa correcto.'),
    R('Funciona con notas. ¿Y sin ninguna?', PROMEDIO, 'Cambia `[8, 6, 10]` por una lista vacía `[]`.', ['[8, 6, 10]', '[]'], { prueba: '!ZeroDivisionError', bien: 'Ese es el caso que la IA no miró: no se puede dividir entre cero.' })
  ],
  1: [
    Q('Lee en orden: qué **entra**, qué **sale** y qué **cambia** por el camino.', '¿Qué sale de esta función?', ['El número más grande', 'La suma de todos', 'Cuántos hay'], 0, 'Guarda el mayor visto hasta ahora y eso devuelve.', 'def f(lista):\n    mejor = lista[0]\n    for x in lista:\n        if x > mejor:\n            mejor = x\n    return mejor'),
    E('Persigue una variable línea por línea. Aquí, `total`.', 'precios = [120, 80, 200]\ntotal = 0\nfor p in precios:\n    if p > 100:\n        total = total + p\n    \nprint(total)', 'Para verlo cambiar, añade `print(total)` dentro del `for`, en la línea vacía.', ['total + p\n    \n', 'total + p\n    print(total)\n'])
  ],
  2: [
    A('A veces la IA **inventa** un método con un nombre muy creíble.', 'nombre = "ana"\nprint(nombre.capitalizar())', 'Ese método no existe. El de verdad se llama `capitalize`.', ['capitalizar', 'capitalize']),
    M('`dir(algo)` enseña los métodos que de verdad tiene.', 'texto = "ana"\nprint([m for m in dir(texto) if m.startswith("is")])', 'Cambia `"is"` por `"up"` y mira cuáles empiezan así.', ['"is"', '"up"'])
  ],
  3: [
    A('Un buen pedido dice reglas y **bordes**. Pedido: «desde 100, resta 10 %».', 'def descuento(total):\n    if total > 100:\n        return total * 0.9\n    return total\n\nprint(descuento(100))', 'Con 100 debería salir `90.0`. Arregla la comparación.', ['> 100', '>= 100']),
    E('Para pedir bien hay que pensar en lo raro. Eso es programar.', 'def descuento(total):\n    if total >= 100:\n        return total * 0.9\n    return total\n\nprint(descuento(-50))', 'Un total negativo no tiene sentido. Antes del `if`, escribe `if total < 0:` y dentro `return 0`.', ['def descuento(total):\n', 'def descuento(total):\n    if total < 0:\n        return 0\n'])
  ],
  4: [
    M('Los fallos viven en los bordes: vacío, el límite exacto, lo inesperado.', 'def mayor_de_edad(edad):\n    return edad > 18\n\nprint(mayor_de_edad(30))', 'Prueba justo el límite: cambia `30` por `18`. Sale algo que no debería.', ['(30)', '(18)']),
    E('`assert` es una pregunta: si es falsa, el programa avisa.', 'def es_par(n):\n    return n % 2 == 0\n\nassert es_par(4)\n\nprint("Todo bien")', 'Añade otra prueba: `assert not es_par(7)`.', ['es_par(4)\n\n', 'es_par(4)\nassert not es_par(7)\n'], { prueba: '/assert not es_par\\(\\s*\\d*[13579]\\s*\\)/' })
  ],
  5: [
    Q('La IA suele olvidar esto: claves a la vista y confiar en lo que escribe el usuario.', '¿Qué está mal aquí?', ['El nombre de la variable', 'La contraseña está escrita en el código', 'Falta un print'], 1, 'Quien lea el archivo, o tu repositorio, la tiene.', 'CLAVE = "admin123"\nconectar("base", CLAVE)'),
    R('Si pegas texto del usuario dentro de la consulta, el usuario puede escribir SQL.', 'nombre = "Ana"\nconsulta = "SELECT * FROM usuarios WHERE nombre = \'" + nombre + "\'"\nprint(consulta)', 'Haz de atacante: pon `nombre = "x\' OR \'1\'=\'1"` y lee la consulta que se arma.', ['"Ana"', '"x\' OR \'1\'=\'1"'], { prueba: '+OR \'1\'', bien: 'Esa condición siempre es verdad: devolvería a todos. Por eso se usan parámetros (`?`).' })
  ],
  6: [
    A('Un error dice **qué**, **por qué** y **dónde**. Léelo de abajo hacia arriba.', 'producto = {"nombre": "té", "precio": 3}\nprint(producto["costo"])', 'Ejecútalo, lee el `KeyError` y usa la clave que sí existe.', ['"costo"', '"precio"']),
    A('No tapes el síntoma: pregunta **por qué** llegó un producto sin precio.', 'carrito = [{"precio": 3}, {}]\ntotal = 0\nfor item in carrito:\n    total += item["precio"]\nprint(total)', 'El segundo producto viene vacío. Cuéntalo como 0 con `item.get("precio", 0)`.', ['item["precio"]', 'item.get("precio", 0)'])
  ],
  7: [
    Q('Pide **un** cambio, pruébalo, guárdalo. Git guarda puntos de regreso.', 'La IA te devuelve 300 líneas nuevas. ¿Qué haces?', ['Las pego todas', 'Pido un cambio más pequeño y lo pruebo', 'Borro lo mío primero'], 1, 'Lo que no puedes leer, no lo puedes revisar.', 'git status\ngit diff\ngit add tienda.py\ngit commit -m "Ignora productos sin precio"'),
    Q('En un diff, `-` se quita y `+` se agrega. Mira lo que **desapareció**.', '¿Qué se perdió en este cambio «para simplificar»?', ['Nada, quedó más corto', 'La comprobación del negativo', 'El nombre de la función'], 1, 'Sin ese `if`, ahora se aceptan cantidades negativas.', ' def cobrar(total):\n-    if total < 0:\n-        raise ValueError("negativo")\n     return total * 1.15')
  ],
  8: [
    Q('En un chat no van contraseñas, claves ni datos de personas.', '¿Qué puedes pegar para pedir ayuda?', ['Tu archivo con la clave real', 'La tabla con correos de tus amigos', 'El mismo código con datos inventados'], 2, 'El error se ve igual con datos de mentira.'),
    Q('Que esté en internet no lo hace libre. Lo dice su **licencia**.', 'Copiaste código con licencia MIT. ¿Qué debes hacer?', ['Conservar su aviso de autor', 'Nada', 'Publicar todo tu programa'], 0, 'MIT permite casi todo si mantienes el aviso.')
  ],
  9: [
    A('Tú firmas. Si no puedes explicar una línea, no está lista.', 'def mitad(n):\n    return n // 2\n\nprint(mitad(7))', 'La mitad de 7 es 3.5, no 3. Encuentra la barra de más.', ['//', '/']),
    Q('Rechazar una respuesta también es programar.', 'No entiendes el código y va a borrar archivos. ¿Qué haces?', ['Ejecutarlo a ver qué pasa', 'Pedir una versión más simple o escribirlo tú', 'Confiar'], 1, 'Cuanto más caro el fallo, menos se ejecuta a ciegas.')
  ]
};
