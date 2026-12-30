import { T, M, E, R, A, Q } from './formato.js';

export default {
  0: [
    M('Un algoritmo son pasos **en orden**. La computadora los hace de arriba abajo, sin pensar si tienen sentido.', 'print("Rompe el huevo")\nprint("Cocina el huevo")\nprint("Come")', 'Cambia el orden de las líneas. Por ejemplo, si subes `print("Come")` arriba, comes antes de cocinar.', 'print("Come")\nprint("Rompe el huevo")\nprint("Cocina el huevo")'),
    E('Primero se piensa en palabras, después se escribe en un lenguaje. `print(...)` es «muestra esto».', '# Saluda\nprint("Hola")\n# Despídete', 'Escribe abajo una línea que muestre `Adiós`. Por ejemplo, igual que la de `Hola` pero con otra palabra.', '+print("Adiós")'),
    M('La máquina no supone nada: si dices 5 pasos, da 5, aunque haya una pared en el 3.', 'pasos = 5\npared = 3\nfor paso in range(1, pasos + 1):\n    print("paso", paso)', 'Cambia `pasos` para que se detenga antes de la pared. Por ejemplo, `pasos = 2` solo llega al 2.', ['pasos = 5', 'pasos = 2'])
  ],
  1: [
    M('`if` decide: **si** pasa esto, haz esto; **si no** (`else`), lo otro.', 'lluvia = True\nif lluvia:\n    print("Lleva paraguas")\nelse:\n    print("Sal tranquilo")', 'Cambia `True` por `False`. Verás cómo toma el otro camino.', ['True', 'False']),
    M('Un bucle repite. `range(3)` significa «tres veces».', 'for vez in range(3):\n    print("Otra vuelta")', 'Cambia el `3`. Por ejemplo, con `5` salen cinco vueltas.', ['3', '5'])
  ],
  2: [
    M('Una variable es una caja con etiqueta: el nombre por fuera, el valor por dentro.', 'nombre = "Ana"\nprint("Hola,", nombre)', 'Pon tu nombre entre las comillas. Por ejemplo, `nombre = "Leo"` saluda a Leo.', ['Ana', 'Leo']),
    R('Texto va entre comillas; los números, sin ellas. No se mezclan solos.', 'edad = 15\nprint(edad + 1)', 'Ponle comillas al 15: `edad = "15"`. Va a fallar, y eso es lo que queremos ver.', ['15', '"15"'], { prueba: '!TypeError' }),
    E('Asignar otra vez **pisa** lo anterior. Gana la última.', 'edad = 15\n\nprint(edad)', 'En la línea vacía, escribe `edad = 16`.', ['15\n\n', '15\nedad = 16\n'])
  ],
  3: [
    M('Las cuentas usan `+ - * /`. Primero multiplica y divide, como en clase.', 'print(2 + 3 * 4)', 'Pon paréntesis para que sume primero: `(2 + 3) * 4`. Pasa de 14 a 20.', ['2 + 3', '(2 + 3)']),
    M('Comparar responde `True` o `False`. Ojo: `==` compara, `=` guarda.', 'nota = 8\nprint(nota >= 7)', 'Cambia la nota hasta que salga `False`. Por ejemplo, con `5`.', ['8', '5']),
    M('`and` pide las dos; `or` se conforma con una; `not` da la vuelta.', 'llave = True\nabierta = False\nprint(llave and abierta)', 'Cambia `and` por `or` y mira cómo cambia la respuesta.', ['llave and', 'llave or'])
  ],
  4: [
    M('Lo que está **con sangría** bajo el `if` solo pasa si la condición es verdadera.', 'dinero = 20\nif dinero >= 50:\n    print("Compro el juego")\nprint("Fin")', 'Sube `dinero` para que alcance. Por ejemplo, `dinero = 80`.', ['20', '80']),
    M('`elif` es «si no, pero si…». Se revisan en orden y **solo entra uno**.', 'nota = 4\nif nota >= 7:\n    print("Aprobado")\nelif nota >= 5:\n    print("Supletorio")\nelse:\n    print("Reprobado")', 'Busca una nota que dé `Supletorio`.', ['nota = 4', 'nota = 6'], { prueba: '+Supletorio' }),
    M('Un `if` dentro de otro: la segunda pregunta solo se hace si la primera fue sí.', 'dinero = 150\nquiere_pizza = True\nif dinero > 100:\n    if quiere_pizza:\n        print("Pizza")\n    else:\n        print("Hamburguesa")\nelse:\n    print("En casa")', 'Haz que salga `En casa`.', ['150', '50'], { prueba: '+En casa' })
  ],
  5: [
    M('`while` repite **mientras** sea verdad. Algo dentro tiene que acercarlo al final.', 'cafe = 3\nwhile cafe > 0:\n    print("Sorbo")\n    cafe = cafe - 1\nprint("Taza vacía")', 'Llena más la taza. Por ejemplo, `cafe = 5` da cinco sorbos.', ['cafe = 3', 'cafe = 5']),
    E('`for` recorre uno por uno: en cada vuelta, la variable toma el siguiente.', 'alumnos = ["Ana", "Leo"]\nfor alumno in alumnos:\n    print(alumno)', 'Añade un nombre a la lista, por ejemplo `"Sol"`. El bucle hace una vuelta más sin que toques nada.', ['"Leo"]', '"Leo", "Sol"]'], { prueba: '/"Leo",\\s*"\\w+/' }),
    M('`break` corta el bucle; `continue` salta solo esa vuelta.', 'for n in range(1, 6):\n    if n == 3:\n        continue\n    print(n)', 'Cambia `continue` por `break`. Antes se salta el 3; ahora se detiene ahí.', ['continue', 'break'])
  ],
  6: [
    E('Una función es tu propio comando. `def` lo crea; llamarlo lo ejecuta.', 'def saludar():\n    print("¡Hola!")\n\nsaludar()', 'Llámala otra vez: escribe `saludar()` en una línea nueva.', '+saludar()'),
    M('Lo que va entre paréntesis es el **dato** que le pasas.', 'def saludar(nombre):\n    print("Hola,", nombre)\n\nsaludar("Ana")', 'Cambia `"Ana"` por otro nombre.', ['"Ana"', '"Leo"']),
    A('`return` **devuelve** el resultado para usarlo. Sin él, la función no entrega nada.', 'def doble(n):\n    resultado = n * 2\n\nprint(doble(4))', 'Sale `None`. Añade `return resultado` dentro de la función, con la misma sangría.', ['n * 2', 'n * 2\n    return resultado'])
  ],
  7: [
    M('Una lista es una fila de cajas que **empieza en 0**.', 'compras = ["leche", "pan", "huevos"]\nprint(compras[0])', 'Pide el segundo: cambia `[0]` por `[1]`.', ['[0]', '[1]']),
    E('Con `append` añades al final; con `remove` quitas.', 'compras = ["leche", "pan"]\n\nprint(compras)', 'En la línea vacía, añade café: `compras.append("café")`.', ['"pan"]\n\n', '"pan"]\ncompras.append("café")\n']),
    M('Un `for` sobre una lista sirve igual para 3 cosas que para 10 000.', 'precios = [10, 20, 30]\ntotal = 0\nfor p in precios:\n    total = total + p\nprint(total)', 'Añade un precio a la lista y mira el total.', ['30]', '30, 40]'])
  ],
  8: [
    M('Un problema grande se parte: guardar datos, repetir, decidir.', 'gastos = [3, 8, 4]\ntotal = 0\nfor g in gastos:\n    total += g\nif total > 20:\n    print("Gastaste mucho:", total)\nelse:\n    print("Vas bien:", total)', 'Cambia algún gasto hasta que diga `Gastaste mucho`.', ['8, 4]', '18, 4]'], { prueba: '+mucho' }),
    A('Aquí están todas las piezas juntas: lista, función, promedio y decisión.', 'def promedio(notas):\n    return sum(notas) / len(notas)\n\nfinal = promedio([60, 90, 75])\nif final >= 90:\n    print("Aprobado")\nelse:\n    print("Supletorio")', 'Se aprueba desde 70, pero el código pide 90. Arréglalo.', ['>= 90', '>= 70']),
    E('Ya sabes lo que comparten todos los lenguajes: variables, decisiones, bucles y funciones.', 'def presentarme(nombre, meta):\n    print(nombre, "va a aprender", meta)\n', 'Llama a la función con tus datos. Por ejemplo, `presentarme("Leo", "Python")`.', '+presentarme("Leo", "Python")', { prueba: '+va a aprender' })
  ]
};
