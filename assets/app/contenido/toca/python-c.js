import { T, M, E, R, A, Q } from './formato.js';

export default {
  'C-01': [
    Q('Python trae una **biblioteca estándar** enorme: módulos listos para importar.', 'Antes de escribir algo común, conviene…', ['Buscar si ya existe un módulo', 'Escribirlo siempre desde cero'], 0, 'Lo que ya está hecho, ya está probado.'),
    M('`import modulo` trae todo; `from modulo import cosa`, solo esa.', 'import json\nfrom math import sqrt, floor\nprint(json.dumps({"a": 1}))\nprint(sqrt(16))\nprint(floor(3.9))', 'Calcula la raíz de 81.', ['sqrt(16)', 'sqrt(81)']),
    Q('Fechas, archivos, azar, redes: cada tema tiene su módulo.', 'Para números al azar:', ['`random`', '`json`'], 0, 'Y `datetime` para fechas, `pathlib` para rutas.')
  ],
  'C-02': [
    Q('Un módulo propio es, sin más, **un archivo `.py`**.', 'Guardas `utiles.py`. ¿Cómo lo usas al lado?', ['`import utiles`', '`import utiles.py`'], 0, 'Sin la extensión.'),
    E('Lo que definas dentro se usa con el nombre delante.', 'with open("saludos.py", "w") as f:\n    f.write("def saludar(n):\\n    return \'Hola, \' + n\\n")\n\nimport saludos\n', 'Usa tu módulo: muestra `saludos.saludar("Ana")`.', '+print(saludos.saludar("Ana"))')
  ],
  'C-03': [
    Q('`requirements.txt` lista lo que tu proyecto necesita instalar.', '¿Para qué sirve?', ['Para que funcione igual en otra máquina', 'Para que corra más rápido'], 0, 'Evita el «en mi compu sí funciona».'),
    M('Se pueden leer los `import` de un código y juntar los nombres.', 'codigo = "import requests\\nimport flask\\nimport json"\ndeps = sorted(l.split()[1] for l in codigo.splitlines() if l.startswith("import "))\nprint(deps)', 'Añade otro `import` al texto, por ejemplo `pandas`.', ['import json"', 'import json\\nimport pandas"'])
  ],
  'C-04': [
    Q('Un **entorno virtual** es una caja de librerías para un solo proyecto.', '¿Qué problema evita?', ['Que dos proyectos pidan versiones distintas y choquen', 'Los errores de sintaxis'], 0, 'Cada proyecto, las suyas.'),
    M('Lo instalado dentro no aparece fuera.', 'class Entorno:\n    def __init__(self, nombre):\n        self.nombre = nombre\n        self.paquetes = []\n\na, b = Entorno("juego"), Entorno("web")\na.paquetes.append("pygame")\nprint(a.paquetes, b.paquetes)', 'Instala algo en el entorno `b`.', ['a.paquetes.append("pygame")', 'a.paquetes.append("pygame")\nb.paquetes.append("flask")'])
  ],
  'C-05': [
    Q('Un archivo por idea: datos, lógica, pantalla.', '¿Qué ganas al separar?', ['Cambias una parte sin romper las otras', 'Menos líneas en total'], 0, 'Y sabes dónde buscar.'),
    M('Obtener, transformar y mostrar, cada uno en su función.', 'def obtener():\n    return [1, 2, 3]\n\ndef transformar(datos):\n    return [d * 2 for d in datos]\n\ndef mostrar(datos):\n    print("Resultado:", datos)\n\nmostrar(transformar(obtener()))', 'Cambia solo la transformación: que multiplique por 10.', ['d * 2', 'd * 10'])
  ],
  'C-06': [
    Q('Una URL tiene partes; lo que va tras `?` son los **parámetros**.', '¿Cómo se separan dos parámetros?', ['Con `&`', 'Con `;` o espacios'], 0, '`?a=1&b=2`'),
    M('`urlencode` los arma y escapa los espacios por ti.', 'from urllib.parse import urlencode\nbase = "https://api.ejemplo.com/productos"\nprint(base + "?" + urlencode({"buscar": "camisa azul", "pagina": 1}))', 'Pide la página 3 y busca otra cosa.', [['camisa azul', 'gorra'], ['"pagina": 1', '"pagina": 3']])
  ],
  'C-07': [
    Q('Una API responde un **código** y un texto, casi siempre JSON.', 'Un código 404 significa…', ['No encontrado', 'Todo bien'], 0, '200 es bien; 4xx, tu petición; 5xx, su servidor.'),
    A('Primero se mira el código; después se lee el cuerpo.', 'import json\ndef leer(codigo, cuerpo):\n    return json.loads(cuerpo)\n\nprint(leer(200, \'{"ok": 1}\'))\nprint(leer(404, "Not Found"))', 'El 404 revienta. Antes del `return`, añade `if codigo >= 400: return None`.', ['    return json.loads(cuerpo)', '    if codigo >= 400:\n        return None\n    return json.loads(cuerpo)'])
  ],
  'C-08': [
    Q('En la red, fallar es **normal**: sin señal, servidor caído.', 'Un `except: pass` vacío…', ['Esconde el error y te deja a ciegas', 'Lo arregla'], 0, 'Atrapar no es callar.'),
    M('Un error propio con un mensaje que diga qué pasó.', 'class ErrorPeticion(Exception):\n    pass\n\ndef obtener(url):\n    if not url:\n        raise ErrorPeticion("Falta la URL")\n    return "datos"\n\ntry:\n    print(obtener(""))\nexcept ErrorPeticion as e:\n    print("Problema:", e)', 'Pásale una URL y mira la otra rama.', ['obtener("")', 'obtener("https://x.com")'])
  ],
  'C-09': [
    Q('**Timeout**: cuánto esperas antes de rendirte.', 'Sin timeout, una petición puede…', ['Quedarse esperando para siempre', 'Ir más rápido'], 0, 'Siempre pon un límite.'),
    M('Reintentar, pero **con tope**.', 'fallos_antes = 2\ndef pedir(n):\n    if n <= fallos_antes:\n        raise OSError("sin red")\n    return "ok"\n\nfor intento in range(1, 4):\n    try:\n        print(pedir(intento))\n        break\n    except OSError:\n        print("intento", intento, "falló")', 'Que la red falle 5 veces: verás que se rinde al tercero.', ['fallos_antes = 2', 'fallos_antes = 5'])
  ],
  'C-10': [
    Q('Examen: un cliente que reintenta. Define antes cuándo **no** reintentar.', 'Un 401 (sin permiso) se…', ['Reintenta mil veces', 'No se reintenta: fallará igual'], 1, 'Se reintenta lo pasajero.')
  ],
  'C-11': [
    Q('Pegar base y ruta a mano suele dar `//` o quitar la barra.', '`"api.com/" + "/v1"` da…', ['`api.com//v1`', '`api.com/v1`'], 0, 'Dos barras.'),
    A('Se quitan las barras de los bordes y se pone una sola.', 'def unir(base, ruta):\n    return base + "/" + ruta\n\nprint(unir("https://api.com/", "/v1/items"))', 'Sobran barras. Usa `base.rstrip("/")` y `ruta.lstrip("/")`.', ['return base + "/" + ruta', 'return base.rstrip("/") + "/" + ruta.lstrip("/")'])
  ],
  'C-12': [
    Q('En una URL, espacios y signos se **codifican**.', 'Un espacio suele verse como…', ['`%20`', '`_`'], 0, 'O `+` dentro de los parámetros.'),
    M('`quote` codifica y `unquote` devuelve.', 'from urllib.parse import quote, unquote\nx = quote("una carpeta & más")\nprint(x)\nprint(unquote(x))', 'Codifica tu nombre completo.', ['"una carpeta & más"', '"Ana María Peña"'])
  ],
  'C-13': [
    Q('Las **cabeceras** acompañan la petición; ahí viaja tu token.', 'Un token en el código subido a GitHub…', ['No pasa nada', 'Cualquiera puede usarlo'], 1, 'Se guarda fuera del código.'),
    M('El token se añade solo si existe.', 'def cabeceras(token=None):\n    c = {"Accept": "application/json"}\n    if token:\n        c["Authorization"] = "Bearer " + token\n    return c\n\nprint(cabeceras())', 'Pásale un token de mentira.', ['print(cabeceras())', 'print(cabeceras("de-prueba"))'])
  ],
  'C-14': [
    Q('Las APIs no dan todo de golpe: lo parten en **páginas**.', '95 productos de 20 en 20 son…', ['4 páginas', '5 páginas'], 1, 'La última trae 15.'),
    M('Se limita lo que se pide para que nadie pida un millón.', 'def params(pagina, tamano=20):\n    pagina = max(1, pagina)\n    tamano = max(1, min(tamano, 100))\n    return {"page": pagina, "size": tamano}\n\nprint(params(0, 500))', 'Prueba con página 3 y tamaño 50.', ['params(0, 500)', 'params(3, 50)'])
  ],
  'C-15': [
    Q('Una **caché** recuerda una respuesta para no pedirla otra vez.', '¿Por qué debe caducar?', ['Porque el dato puede cambiar', 'Para gastar memoria'], 0, 'Lo guardado envejece.'),
    M('Si está, se devuelve; si no, se pide y se guarda.', 'cache = {}\ndef precio(p):\n    if p not in cache:\n        print("pidiendo", p)\n        cache[p] = len(p) * 10\n    return cache[p]\n\nprint(precio("pan"))\nprint(precio("pan"))', 'Pide otro producto y mira cuántas veces dice «pidiendo».', ['print(precio("pan"))\nprint(precio("pan"))', 'print(precio("pan"))\nprint(precio("miel"))'])
  ],
  'C-16': [
    Q('Si el dato cambia, lo guardado **miente**.', 'Actualizas el precio. ¿Qué haces con la caché?', ['Borrar esa entrada', 'Dejarla'], 0, 'Eso es invalidar.'),
    A('Al escribir, se quita de la caché.', 'datos = {"pan": 2}\ncache = {}\ndef leer(p):\n    if p not in cache:\n        cache[p] = datos[p]\n    return cache[p]\n\ndef cambiar(p, v):\n    datos[p] = v\n\nprint(leer("pan"))\ncambiar("pan", 3)\nprint(leer("pan"))', 'Sigue saliendo 2. En `cambiar`, añade `cache.pop(p, None)`.', ['    datos[p] = v', '    datos[p] = v\n    cache.pop(p, None)'])
  ],
  'C-17': [
    Q('Tu programa usa **tus** nombres; la API usa los suyos.', 'Si la API cambia un nombre, lo arreglas…', ['En un solo traductor', 'En todo el programa'], 0, 'Para eso está la capa de traducción.'),
    M('Una función traduce lo crudo a tu forma.', 'def a_modelo(crudo):\n    return {"id": crudo["product_id"], "nombre": crudo.get("title", "sin nombre")}\n\nprint(a_modelo({"product_id": 7, "title": "Pan"}))', 'Quítale el `title` a la respuesta y mira el valor por defecto.', [', "title": "Pan"', ''])
  ],
  'C-18': [
    Q('Las APIs ponen un **límite** de peticiones por tiempo.', 'Si te pasas, suele responder…', ['429', '200'], 0, '«Demasiadas peticiones».'),
    M('Se cuenta y se frena antes de llegar.', 'maximo = 3\nhechas = 0\nfor i in range(1, 6):\n    if hechas >= maximo:\n        print("esperar antes de la", i)\n        break\n    hechas += 1\n    print("petición", i)', 'Sube el máximo a 5.', ['maximo = 3', 'maximo = 5'])
  ],
  'C-19': [
    Q('**Backoff exponencial**: cada reintento espera el doble.', 'Si la primera espera es 1 s, la tercera es…', ['3 s', '4 s'], 1, '1, 2, 4, 8…'),
    A('La espera crece, pero con **tope**.', 'def espera(n, tope=60):\n    return 2 ** n\n\nprint([espera(n) for n in range(8)])', 'Llega a 128 s. Usa `min(2 ** n, tope)`.', ['return 2 ** n', 'return min(2 ** n, tope)'])
  ],
  'C-20': [
    Q('Examen final: API, caché y backoff juntos.', '¿En qué orden decides?', ['Caché → petición → reintento', 'Petición → caché → nada'], 0, 'Lo más barato primero.')
  ]
};
