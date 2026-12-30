import { T, M, E, R, A, Q } from './formato.js';

export default {
  'B-01': [
    Q('**JSON** es texto con forma de diccionario: así viajan los datos.', '¿Qué hace `json.loads`?', ['Texto → diccionario', 'Diccionario → texto'], 0, '`loads` carga; `dumps` vuelca.'),
    M('Se lee el texto y se pide el campo por su llave.', 'import json\ntexto = \'{"producto": "pan", "precio": 2.5}\'\ndato = json.loads(texto)\nprint(dato["producto"])', 'Pide el precio.', ['dato["producto"]', 'dato["precio"]'])
  ],
  'B-02': [
    Q('Además de guardar, conviene que una persona pueda leerlo.', '¿Qué hace `ensure_ascii=False`?', ['Conserva tildes y ñ tal cual', 'Borra las tildes'], 0, 'Sin eso salen códigos raros.'),
    M('`indent` lo ordena en líneas.', 'import json\ndatos = {"ciudad": "Córdoba", "poblacion": 325000}\nprint(json.dumps(datos))', 'Añade `indent=2, ensure_ascii=False`.', ['dumps(datos)', 'dumps(datos, indent=2, ensure_ascii=False)'])
  ],
  'B-03': [
    Q('Un **CSV** es una tabla en texto, separada por comas.', '¿Por qué usar el módulo `csv` y no `split(",")`?', ['Sabe de comas dentro de comillas', 'Es más corto'], 0, '`"Pérez, Ana"` es un solo campo.'),
    M('`DictReader` entrega cada fila como diccionario.', 'import csv, io\ntexto = "producto,precio\\npan,2.5\\nleche,1.1\\n"\nfor fila in csv.DictReader(io.StringIO(texto)):\n    print(fila["producto"])', 'Muestra los precios.', ['fila["producto"]', 'fila["precio"]'])
  ],
  'B-04': [
    Q('Escribir CSV también tiene su herramienta: `DictWriter`.', '¿Qué hace `writeheader()`?', ['Escribe los nombres de columna', 'Borra el archivo'], 0, 'La primera línea.'),
    E('Se le dicen las columnas y se le pasan filas.', 'import csv, io\ns = io.StringIO()\nw = csv.DictWriter(s, fieldnames=["producto", "precio"])\nw.writeheader()\nw.writerow({"producto": "pan", "precio": 2.5})\nprint(s.getvalue())', 'Escribe otra fila antes del `print`.', ['2.5})\n', '2.5})\nw.writerow({"producto": "miel", "precio": 4})\n'])
  ],
  'B-05': [
    Q('Si no es CSV, puedes inventar tu formato: un registro por línea.', '¿Qué problema tiene separar con `;`?', ['Ninguno nunca', 'Un campo que traiga `;` lo rompe'], 1, 'Por eso existe CSV.'),
    M('`join` arma la línea y `split` la deshace.', 'campos = ["Ana", 15, "Quito"]\nlinea = ";".join(str(c) for c in campos)\nprint(linea)\nprint(linea.split(";"))', 'Usa `|` como separador (en los dos sitios).', [['";".join', '"|".join'], ['split(";")', 'split("|")']])
  ],
  'B-06': [
    Q('El dato real llega sucio: espacios, líneas vacías.', '¿Cuándo se limpia?', ['Antes de procesar', 'Después de sumar'], 0, 'Basura que entra, basura que sale.'),
    M('`strip` recorta; el `if` descarta lo vacío.', 'texto = "  hola  \\n\\n   \\nmundo  \\n"\nlimpias = [l.strip() for l in texto.splitlines() if l.strip()]\nprint(limpias)', 'Quita el `if l.strip()` y mira lo que se cuela.', [' if l.strip()', ''])
  ],
  'B-07': [
    Q('«Café», «cafe » y «CAFE» son lo mismo para ti, no para Python.', '¿Qué haces antes de comparar?', ['Normalizar: sin acentos y en minúsculas', 'Nada'], 0, 'Se comparan las versiones limpias.'),
    M('Se separa la letra del acento y se tira el acento.', 'import unicodedata\ndef normal(t):\n    plano = unicodedata.normalize("NFKD", t.strip().lower())\n    return "".join(c for c in plano if not unicodedata.combining(c))\n\nprint(normal("  Café  "))', 'Prueba con tu nombre en mayúsculas y con tildes.', ['"  Café  "', '"ANDRÉS Peña"'])
  ],
  'B-08': [
    Q('**Agrupar** es juntar lo que comparte una clave: ventas por región.', 'En SQL esto se llama…', ['`GROUP BY`', '`ORDER BY`'], 0, 'Aquí se hace con un diccionario de listas.'),
    M('`defaultdict(list)` crea la lista sola la primera vez.', 'from collections import defaultdict\nventas = [("norte", 10), ("sur", 20), ("norte", 5)]\ng = defaultdict(list)\nfor region, v in ventas:\n    g[region].append(v)\nprint(dict(g))', 'Añade una venta del `"este"`.', ['("norte", 5)]', '("norte", 5), ("este", 7)]'])
  ],
  'B-09': [
    Q('De cada grupo se saca un número: suma, media o cuenta.', 'Un registro trae `importe: "gratis"`. ¿Qué haces?', ['Sumarlo igual', 'Saltarlo (y avisar)'], 1, 'Sumar texto revienta.'),
    A('Se filtra lo que no es número antes de sumar.', 'regs = [{"importe": 10}, {"importe": "x"}, {"importe": 5}, {}]\nprint(sum(r["importe"] for r in regs))', 'Suma solo los números: añade `if isinstance(r.get("importe"), (int, float))`.', ['for r in regs)', 'for r in regs if isinstance(r.get("importe"), (int, float)))'])
  ],
  'B-10': [
    Q('Examen: facturas con datos sucios. Primero mira **cómo** pueden venir mal.', '¿Cuál es un caso borde?', ['Una factura sin importe', 'Una factura normal'], 0, 'Lo raro es lo que rompe.')
  ],
  'B-11': [
    Q('Una sola media puede esconder lo que pasa.', 'Sueldos 3000, 3200 y 100000. ¿Qué representa mejor?', ['La media', 'La mediana'], 1, 'La mediana es el del medio; un extremo no la arrastra.'),
    M('`mean` promedia; `median` toma el del centro.', 'import statistics\nv = [3000, 3200, 100000]\nprint(statistics.mean(v))\nprint(statistics.median(v))', 'Quita el gigante: cambia `100000` por `3400`.', ['100000', '3400']),
    Q('Antes de dar un número, di **cuántos** datos hay detrás.', '«El 100 % está contento», con 1 respuesta, es…', ['Un buen dato', 'Casi nada'], 1, 'Con uno no se concluye.')
  ],
  'B-12': [
    Q('A veces importa el mayor **y dónde está**.', '¿Qué devuelve `max()` de una lista vacía?', ['0', 'Un error'], 1, 'Hay que preverlo.'),
    M('Se recuerda la posición del mejor visto.', 'def posicion_max(lista):\n    mejor = 0\n    for i in range(1, len(lista)):\n        if lista[i] > lista[mejor]:\n            mejor = i\n    return mejor, lista[mejor]\n\nprint(posicion_max([4, 9, 2]))', 'Busca el mínimo: cambia un símbolo.', ['lista[i] > lista[mejor]', 'lista[i] < lista[mejor]'])
  ],
  'B-13': [
    Q('`Counter` cuenta repeticiones él solo.', 'Las 3 palabras más usadas:', ['`most_common(3)`', '`sort()`'], 0, 'Ya viene ordenado por cantidad.'),
    M('Le das la lista y preguntas.', 'from collections import Counter\nv = Counter(["pan", "leche", "pan", "pan", "leche", "té"])\nprint(v["pan"])\nprint(v.most_common(2))', 'Pide solo el más vendido.', ['most_common(2)', 'most_common(1)'])
  ],
  'B-14': [
    Q('**Unir** es pegar a cada pedido los datos de su cliente.', '¿Por qué se hace un índice por `id` antes?', ['Para no recorrer todos los clientes en cada pedido', 'Es obligatorio'], 0, 'Buscar en un diccionario es directo.'),
    A('Si el cliente no existe, hay que decidir qué hacer.', 'clientes = {1: "Ana", 2: "Leo"}\nfor id_cliente in [1, 2, 3]:\n    print(clientes[id_cliente])', 'El 3 no existe y revienta. Usa `.get(id_cliente, "desconocido")`.', ['clientes[id_cliente]', 'clientes.get(id_cliente, "desconocido")'])
  ],
  'B-15': [
    Q('Un dato ausente **no es** un cero.', 'Temperatura sin registrar: ¿la guardas como 0?', ['Sí', 'No: es `None`, «no sé»'], 1, '0 grados es un dato; vacío, no.'),
    A('`if not valor` confunde el 0 con «falta».', 'def falta(v):\n    return not v\n\nprint([falta(0), falta(None), falta("")])', 'El 0 es válido. Devuelve `v is None or v == ""`.', ['return not v', 'return v is None or v == ""'])
  ],
  'B-16': [
    Q('Un reporte es texto armado por partes y unido al final.', '¿Cómo se juntan las líneas?', ['`"\\n".join(lineas)`', 'Sumando listas'], 0, 'Una lista de líneas y un `join`.'),
    E('Se acumulan líneas y se unen.', 'lineas = ["VENTAS", "======"]\nfor nombre, v in [("pan", 10), ("té", 3)]:\n    lineas.append(f"{nombre}: {v}")\n\nprint("\\n".join(lineas))', 'En la línea vacía, añade un total: `lineas.append("total: 13")`.', ['{v}")\n\n', '{v}")\nlineas.append("total: 13")\n'])
  ],
  'B-17': [
    Q('Con anchos fijos, las columnas quedan derechas.', '`f"{x:>6}"` alinea…', ['A la derecha en 6 espacios', 'Con 6 decimales'], 0, '`>` empuja a la derecha.'),
    M('`<` izquierda, `>` derecha, y el número es el ancho.', 'for nombre, precio in [("pan", 2.5), ("chocolate", 12.0)]:\n    print(f"{nombre:<12}|{precio:>6.2f}")', 'Alinea los nombres a la derecha.', ['nombre:<12', 'nombre:>12'])
  ],
  'B-18': [
    Q('Una **anomalía** se sale mucho de lo normal. Hay que definir «mucho».', 'Ventas: 10, 11, 9, 500. ¿Qué haces con el 500?', ['Borrarlo sin más', 'Marcarlo y revisarlo'], 1, 'Puede ser error o el mejor día del año.'),
    M('Aquí: a más de N desviaciones de la media.', 'import statistics\nv = [10, 11, 9, 10, 12, 60]\nm, d = statistics.mean(v), statistics.pstdev(v)\nfactor = 2.0\nprint([x for x in v if abs(x - m) > factor * d])', 'Sé más estricto: sube el factor a 3.', ['factor = 2.0', 'factor = 3.0'])
  ],
  'B-19': [
    Q('Un **pipeline**: limpiar → agrupar → calcular → mostrar.', '¿Por qué en pasos separados?', ['Se prueba cada uno solo', 'Va más rápido'], 0, 'Si el total sale mal, sabes dónde mirar.'),
    M('Cada paso recibe lo del anterior.', 'from collections import defaultdict\nregs = [{"zona": "n", "importe": 10}, {"zona": "s", "importe": "x"}, {"zona": "n", "importe": 5}]\nlimpios = [r for r in regs if isinstance(r["importe"], int)]\ntotal = defaultdict(int)\nfor r in limpios:\n    total[r["zona"]] += r["importe"]\nprint(dict(total))', 'Arregla el dato malo: cambia `"x"` por `20`.', ['"x"', '20'])
  ],
  'B-20': [
    Q('Examen final de datos: de principio a fin.', 'Terminado el código, ¿qué falta?', ['Probarlo con datos sucios y vacíos', 'Nada'], 0, 'Lo que no probaste, no sabes si funciona.')
  ]
};
