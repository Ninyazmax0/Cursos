// Curso "Entiende a la IA": usar un asistente sin soltar el volante.

const f = (titulo, html, codigo = '', lenguaje = 'python', pasos = []) => ({ titulo, html, codigo, lenguaje: codigo ? lenguaje : '', pasos: pasos.map(([linea, texto]) => ({ linea, texto })), diagrama: '', clave: '' });
const q = (pregunta, respuesta, ...otras) => ({ pregunta, respuesta, opciones: [respuesta, ...otras] });
const caza = (pedido, codigo, linea, explica, lenguaje = 'python') => ({ pedido, codigo, linea, explica, lenguaje });

export default [
  {
    titulo: 'Qué hace la IA cuando te escribe código',
    fichas: [
      f('Predice, no comprueba', '<p>Un asistente de código escribe <strong>lo que probablemente viene después</strong>, según millones de ejemplos que vio. No ejecutó tu programa ni sabe qué quisiste decir si no se lo dijiste.</p><p>Por eso puede escribir algo que <strong>se ve perfecto y está mal</strong>. La forma no garantiza el fondo.</p>'),
      f('Tu parte del trabajo', '<p>Tres preguntas antes de aceptar cualquier respuesta:</p><ol><li>¿Entiendo qué hace cada línea?</li><li>¿Lo probé con un caso normal y con uno raro?</li><li>¿Qué pasa si está mal? ¿Quién lo paga?</li></ol>'),
      f('Mira un ejemplo creíble', '<p>Esto parece calcular un promedio. Recórrelo con Rayos X y mira qué pasa con la lista vacía.</p>', 'def promedio(notas):\n    total = 0\n    for n in notas:\n        total += n\n    return total / len(notas)\n\nprint(promedio([8, 6, 10]))', 'python', [[1, 'Recibe una lista de notas.'], [3, 'Va sumando una por una.'], [5, 'Divide entre la cantidad. ¿Y si no hay ninguna?']])
    ],
    caza: caza('Escribe una función que devuelva el promedio de una lista de notas. Si la lista está vacía, devuelve 0.', 'def promedio(notas):\n    total = 0\n    for n in notas:\n        total += n\n    return total / len(notas)', 5, 'Divide entre len(notas) sin mirar si es 0. Con una lista vacía el programa se cae, aunque el pedido decía qué hacer en ese caso.'),
    quiz: [
      q('¿Qué hace en el fondo un asistente de código?', 'Predice qué texto suele venir a continuación', 'Ejecuta tu programa antes de responderte', 'Busca la respuesta correcta en un manual', 'Comprueba cada línea con un compilador'),
      q('Una respuesta de la IA se ve ordenada y segura. Eso significa que...', 'Todavía falta comprobar que funcione', 'Ya fue probada con varios casos', 'No tiene errores de ningún tipo', 'Es la única forma de resolverlo'),
      q('¿Quién responde por el código que pegas en tu proyecto?', 'Tú, porque decidiste usarlo', 'La herramienta que lo generó', 'Nadie, si lo escribió una máquina', 'El primero que encuentre el fallo')
    ]
  },
  {
    titulo: 'Lee antes de pegar',
    fichas: [
      f('Leer es una técnica', '<p>No se lee código como una novela. Se busca, en este orden:</p><ol><li><strong>Qué entra</strong> (parámetros, datos).</li><li><strong>Qué sale</strong> (return, archivos, pantalla).</li><li><strong>Qué cambia</strong> por el camino.</li></ol>'),
      f('Sigue una variable', '<p>Elige una variable y persíguela línea por línea. Rayos X hace esto por ti, pero intenta adivinar antes de mirar.</p>', 'precios = [120, 80, 200]\ntotal = 0\nfor p in precios:\n    if p > 100:\n        total = total + p\nprint(total)', 'python', [[2, 'total empieza en cero.'], [4, 'Solo pasan los precios mayores que 100.'], [6, '¿Cuánto crees que se imprime?']])
    ],
    caza: caza('Suma solo los precios mayores o iguales a 100.', 'def sumar_caros(precios):\n    total = 0\n    for p in precios:\n        if p > 100:\n            total += p\n    return total', 4, 'El pedido decía "mayores o iguales". Con p > 100, un precio de exactamente 100 se queda fuera.'),
    reto: { lenguaje: 'python', titulo: 'Arregla el borde', prompt: 'Escribe sumar_caros(precios) para que sume los precios mayores o iguales a 100.', starter: 'def sumar_caros(precios):\n    \n', hints: ['El borde exacto es el primer sitio donde hay que mirar.'], testCode: '_f = locals().get("sumar_caros")\n__TEST_RESULTS__.append({"label": "Incluye el 100 exacto", "ok": bool(_f) and _f([100]) == 100, "detail": "100 debe contar"})\n__TEST_RESULTS__.append({"label": "Ignora los baratos", "ok": bool(_f) and _f([20, 150, 99]) == 150, "detail": "Solo 150"})\n__TEST_RESULTS__.append({"label": "Lista vacía da 0", "ok": bool(_f) and _f([]) == 0, "detail": "Sin precios no hay suma"})\n' },
    quiz: [
      q('Al revisar una función ajena, ¿qué conviene mirar primero?', 'Qué recibe y qué devuelve', 'Cuántas líneas tiene en total', 'Si usa nombres en inglés', 'Qué editor usó el autor'),
      q('El pedido dice "mayores o iguales a 18". ¿Qué condición lo cumple?', 'edad >= 18', 'edad > 18', 'edad == 18', 'edad <= 18'),
      q('No entiendes una línea del código que te dieron. ¿Qué haces?', 'La averiguas antes de usarlo', 'La dejas si no da error', 'La borras para simplificar', 'Confías en que estará bien')
    ]
  },
  {
    titulo: 'Cosas inventadas',
    fichas: [
      f('Alucinaciones', '<p>A veces la IA inventa <strong>métodos, parámetros o librerías que no existen</strong>, con nombres muy creíbles. Se llaman alucinaciones.</p><p>Pistas: un nombre demasiado cómodo, una librería de la que nunca oíste, una opción que "justo" hace lo que pedías.</p>'),
      f('Cómo se comprueba', '<ul><li>Ejecútalo: un método inventado da <code>AttributeError</code>.</li><li>Busca el nombre en la documentación oficial.</li><li>Antes de instalar una librería desconocida, mira quién la publica: hay paquetes maliciosos con nombres que las IA suelen inventar.</li></ul>', 'nombres = ["ana", "leo"]\nprint(dir(nombres))')
    ],
    caza: caza('Convierte la lista de nombres a mayúsculas.', 'nombres = ["ana", "leo", "mia"]\ngritos = []\nfor nombre in nombres:\n    gritos.append(nombre.toUpperCase())\nprint(gritos)', 4, 'toUpperCase() es de JavaScript. En Python el método se llama upper().'),
    quiz: [
      q('¿Qué es una "alucinación" de un asistente?', 'Algo inventado que suena real', 'Un error de sintaxis evidente', 'Una respuesta en otro idioma', 'Un código demasiado largo'),
      q('Te sugieren instalar una librería que no conoces. Lo primero es...', 'Verificar que exista y quién la publica', 'Instalarla y ver si da errores', 'Pedir que te sugiera otras tres', 'Copiar el comando tal cual viene'),
      q('¿Qué error suele aparecer al llamar un método inventado en Python?', 'AttributeError', 'ZeroDivisionError', 'IndentationError', 'KeyboardInterrupt')
    ]
  },
  {
    titulo: 'Pedir bien',
    fichas: [
      f('Un pedido es una especificación', '<p>Comparar dos pedidos:</p><div class="nota peligro"><p>"haz una función de descuentos"</p></div><div class="nota bien"><p>"Función en Python <code>descuento(total)</code>. Si total es 100 o más, resta 10 %. Si es negativo, lanza ValueError. Devuelve un número con 2 decimales. Ejemplos: 100 → 90.0, 50 → 50.0"</p></div><p>El segundo dice <strong>lenguaje, nombre, reglas, bordes y ejemplos</strong>.</p>'),
      f('Para pedir bien hay que saber', '<p>Nota lo que hizo falta para escribir el buen pedido: pensar en el negativo, en el borde de 100 y en los decimales. Eso es programar. La IA teclea; el criterio es tuyo.</p>')
    ],
    reto: { lenguaje: 'python', titulo: 'Cumple la especificación', prompt: 'descuento(total): si total >= 100 resta 10 %; si es negativo, lanza ValueError; devuelve el número redondeado a 2 decimales.', starter: 'def descuento(total):\n    \n', hints: ['raise ValueError("...")', 'round(numero, 2)'], testCode: '_f = locals().get("descuento")\ndef _v(x):\n    try:\n        return _f(x)\n    except ValueError:\n        return "VE"\n    except Exception:\n        return "otro"\n__TEST_RESULTS__.append({"label": "100 → 90.0", "ok": bool(_f) and _v(100) == 90.0, "detail": "El borde cuenta"})\n__TEST_RESULTS__.append({"label": "50 → 50", "ok": bool(_f) and _v(50) == 50, "detail": "Sin descuento"})\n__TEST_RESULTS__.append({"label": "Negativo lanza ValueError", "ok": bool(_f) and _v(-1) == "VE", "detail": "Usa raise ValueError"})\n__TEST_RESULTS__.append({"label": "Dos decimales", "ok": bool(_f) and _v(133.333) == 120.0, "detail": "round(x, 2)"})\n' },
    quiz: [
      q('¿Qué hace que un pedido a la IA sea bueno?', 'Reglas, casos límite y ejemplos', 'Que sea lo más corto posible', 'Que use palabras muy amables', 'Que no mencione el lenguaje'),
      q('¿Para qué sirve dar ejemplos de entrada y salida?', 'Fijan qué significa "correcto"', 'Hacen que responda más rápido', 'Evitan tener que probar nada', 'Obligan a usar menos líneas'),
      q('Si no dices qué hacer con un dato raro, la IA...', 'Decide por su cuenta, o lo ignora', 'Siempre te pregunta primero', 'Se niega a escribir el código', 'Elige la opción más segura')
    ]
  },
  {
    titulo: 'Probar: el detector de mentiras',
    fichas: [
      f('Los casos que rompen', '<p>Casi todos los fallos viven en los bordes:</p><ul><li>Vacío: lista sin elementos, texto vacío.</li><li>Límite exacto: el 100 de "desde 100".</li><li>Lo que no esperabas: negativos, decimales, mayúsculas.</li></ul>'),
      f('Una prueba es una pregunta', '<p><code>assert</code> afirma algo. Si es falso, el programa avisa.</p>', 'def es_par(n):\n    return n % 2 == 0\n\nassert es_par(4)\nassert es_par(0)\nassert not es_par(-3)\nprint("Todo bien")', 'python', [[4, 'Caso normal.'], [5, 'Borde: el cero.'], [6, 'Caso raro: negativo.']])
    ],
    caza: caza('Devuelve el último elemento de una lista, o None si está vacía.', 'def ultimo(lista):\n    if len(lista) == 0:\n        return None\n    return lista[len(lista)]', 4, 'Las posiciones empiezan en 0, así que el último está en len(lista) - 1. Con len(lista) se sale de la lista.'),
    quiz: [
      q('¿Cuál es el mejor conjunto de pruebas para "mayor de una lista"?', 'Lista normal, vacía y con negativos', 'Tres listas parecidas con positivos', 'Solo la lista del enunciado', 'Una lista con un millón de datos'),
      q('El código pasa tu única prueba. Entonces...', 'Sabes que funciona con ese caso', 'Queda demostrado que es correcto', 'Ya no hace falta leerlo', 'Puedes publicarlo tranquilo'),
      q('¿Qué hace assert cuando la condición es falsa?', 'Detiene el programa con un error', 'Corrige el valor y continúa', 'Imprime un aviso y sigue', 'No hace nada en absoluto')
    ]
  },
  {
    titulo: 'Puertas abiertas: seguridad',
    fichas: [
      f('Lo que la IA suele olvidar', '<ul><li><strong>Secretos en el código</strong>: claves y contraseñas escritas a la vista.</li><li><strong>Confiar en lo que escribe el usuario</strong>: meterlo directo en una consulta o en la página.</li><li><strong>Permisos de más</strong>: "que todos puedan escribir" para que deje de fallar.</li></ul>'),
      f('Inyección SQL', '<p>Si pegas texto del usuario dentro de la consulta, el usuario puede escribir SQL. Se usan <strong>parámetros</strong>:</p>', '# MAL\nconsulta = "SELECT * FROM usuarios WHERE nombre = \'" + nombre + "\'"\n\n# BIEN\ncursor.execute("SELECT * FROM usuarios WHERE nombre = ?", (nombre,))')
    ],
    caza: caza('Busca un usuario por nombre en la base de datos.', 'def buscar(cursor, nombre):\n    consulta = "SELECT * FROM usuarios WHERE nombre = \'" + nombre + "\'"\n    cursor.execute(consulta)\n    return cursor.fetchall()', 2, 'El nombre se concatena dentro de la consulta. Escribiendo \' OR \'1\'=\'1 alguien obtendría todos los usuarios. Hay que usar parámetros (?).'),
    quiz: [
      q('¿Dónde debe guardarse la clave secreta de un servicio?', 'Fuera del código, en el servidor', 'En una variable al inicio del archivo', 'En un comentario para no olvidarla', 'En el JavaScript de la página'),
      q('¿Cómo se evita la inyección SQL?', 'Con consultas con parámetros', 'Con nombres de tabla largos', 'Escribiendo SQL en minúsculas', 'Pidiendo contraseñas cortas'),
      q('Una regla de base de datos dice "cualquiera puede escribir". Eso...', 'Deja que extraños cambien tus datos', 'Es normal en aplicaciones pequeñas', 'Solo afecta a la velocidad', 'Protege mejor las contraseñas')
    ]
  },
  {
    titulo: 'Leer el error entero',
    fichas: [
      f('El error es un mapa', '<p>Un error de Python dice <strong>qué</strong> (tipo), <strong>por qué</strong> (mensaje) y <strong>dónde</strong> (línea). Se lee de abajo hacia arriba.</p>', 'Traceback (most recent call last):\n  File "tienda.py", line 9, in <module>\n    print(total(carrito))\n  File "tienda.py", line 4, in total\n    suma += item["precio"]\nKeyError: \'precio\'', 'texto', [[6, 'Qué: falta la llave precio.'], [4, 'Dónde: línea 4, dentro de total.'], [2, 'Quién la llamó: línea 9.']]),
      f('No pegues a ciegas', '<p>Pegar el error y aceptar el primer arreglo suele <strong>tapar el síntoma</strong>. Pregunta: ¿por qué llegó un producto sin precio?</p>')
    ],
    caza: caza('El programa falla con KeyError en este carrito. Arréglalo sin ocultar datos malos.', 'def total(carrito):\n    suma = 0\n    for item in carrito:\n        try:\n            suma += item["precio"]\n        except:\n            pass\n    return suma', 6, 'Un except sin tipo que no hace nada esconde cualquier fallo: el total saldrá menor y nadie sabrá por qué.'),
    quiz: [
      q('¿Qué parte de un error dice qué salió mal?', 'El tipo y el mensaje final', 'La primera línea que dice Traceback', 'El nombre del archivo solamente', 'El número de la primera línea'),
      q('¿Por qué es mala idea un "except: pass"?', 'Esconde fallos sin avisar a nadie', 'Hace que el programa sea más lento', 'Python no permite escribirlo así', 'Borra las variables del programa'),
      q('KeyError significa que...', 'Falta esa llave en el diccionario', 'La lista está vacía', 'El archivo no existe', 'Se dividió entre cero')
    ]
  },
  {
    titulo: 'Cambios pequeños',
    fichas: [
      f('De a un paso', '<p>Pedir "rehaz todo" te deja con 300 líneas que no leíste. Pide <strong>un cambio</strong>, pruébalo, guárdalo y sigue.</p><p>Git guarda puntos de regreso:</p>', 'git status\ngit diff\ngit add tienda.py\ngit commit -m "El total ignora productos sin precio"', 'texto', [[2, 'git diff muestra exactamente qué cambió. Léelo siempre.'], [4, 'El mensaje dice el porqué.']]),
      f('Revisa el diff', '<p>En un diff, las líneas con <code>-</code> se quitan y las de <code>+</code> se agregan. Fíjate en lo que <strong>desapareció</strong>: a veces la IA borra una validación "para simplificar".</p>')
    ],
    caza: caza('Solo cambia el mensaje de bienvenida a "Hola de nuevo".', 'def entrar(usuario, clave):\n    if usuario.activo:\n        return "Hola de nuevo"\n    return "Cuenta cerrada"', 2, 'Pediste cambiar un texto y desapareció la comprobación de la clave. La función recibe clave y ya no la usa.'),
    quiz: [
      q('¿Qué muestra git diff?', 'Las líneas que cambiaron', 'La lista de commits antiguos', 'Los errores del programa', 'El tamaño del proyecto'),
      q('Pediste un arreglo pequeño y cambiaron 40 líneas. ¿Qué haces?', 'Revisar cada cambio antes de aceptar', 'Aceptar, seguro lo mejoraron', 'Borrar el proyecto y empezar', 'Aceptar y probar otro día'),
      q('¿Por qué conviene guardar después de cada paso que funciona?', 'Puedes volver a un punto sano', 'El programa corre más rápido', 'La IA aprende tu estilo', 'Se borran los errores viejos')
    ]
  },
  {
    titulo: 'Datos ajenos y licencias',
    fichas: [
      f('Lo que no se pega en un chat', '<ul><li>Contraseñas, claves y tokens.</li><li>Datos de personas: nombres, correos, documentos.</li><li>Código de otros que no puedes compartir.</li></ul><p>Cambia los datos reales por <strong>inventados</strong> antes de pedir ayuda.</p>'),
      f('El código tiene dueño', '<p>Que algo esté en internet no lo hace libre. Las licencias dicen qué se puede hacer. MIT permite casi todo si conservas el aviso; GPL pide publicar tu código si distribuyes el derivado.</p>')
    ],
    caza: caza('Prepara un ejemplo para pedir ayuda en un foro.', 'usuario = {\n    "nombre": "Cliente de ejemplo",\n    "correo": "persona@ejemplo.com",\n    "token_api": "sk_live_9f8a7b6c5d4e"\n}', 4, 'El token parece real (sk_live). Un ejemplo para compartir nunca lleva claves: usa "TU_TOKEN_AQUI" y, si ya lo publicaste, cámbialo.'),
    quiz: [
      q('Antes de pegar código en un asistente, conviene...', 'Quitar claves y datos personales', 'Quitar todos los comentarios', 'Traducir los nombres al inglés', 'Reducirlo a una sola línea'),
      q('Publicaste una clave por error. ¿Qué es lo correcto?', 'Revocarla y crear otra', 'Borrar el mensaje y ya', 'Esperar a que nadie la vea', 'Cambiar el nombre de la variable'),
      q('Que un fragmento esté en internet significa que...', 'Puede tener una licencia que cumplir', 'Es de dominio público siempre', 'No hace falta citar a nadie', 'Se puede vender sin permiso')
    ]
  },
  {
    titulo: 'Tú firmas el trabajo',
    fichas: [
      f('La lista antes de aceptar', '<ol><li>Puedo explicar cada línea con mis palabras.</li><li>Lo probé: normal, borde y raro.</li><li>No inventa nada: los nombres existen.</li><li>No abre puertas ni filtra secretos.</li><li>Puedo volver atrás.</li></ol>'),
      f('Cuándo decir que no', '<p>Rechazar una respuesta también es programar. Si no la entiendes y el fallo sería caro, pide una versión más simple o escríbela tú.</p>')
    ],
    caza: caza('Borra los archivos temporales (.tmp) de la carpeta que te indique.', 'from pathlib import Path\n\ndef limpiar(carpeta):\n    for archivo in Path(carpeta).rglob("*"):\n        if archivo.is_file():\n            archivo.unlink()', 4, 'El patrón "*" abarca todos los archivos, incluidas las subcarpetas. Tenía que ser "*.tmp". Este código borraría el trabajo de alguien.'),
    quiz: [
      q('¿Cuándo puedes decir que entiendes un código?', 'Cuando puedes explicarlo sin mirarlo entero', 'Cuando lo copiaste sin errores', 'Cuando la IA dice que está bien', 'Cuando reconoces las palabras clave'),
      q('Un código que borra archivos debe probarse primero...', 'En una carpeta de prueba, mostrando qué borraría', 'Directamente en la carpeta importante', 'En el computador de otra persona', 'No hace falta probarlo nunca'),
      q('No entiendes la solución y un error costaría caro. Lo sensato es...', 'No usarla hasta entenderla', 'Usarla y vigilar si falla', 'Usarla solo una vez', 'Pedirle que jure que funciona')
    ]
  }
];
