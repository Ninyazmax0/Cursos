import { T, M, E, R, A, Q } from './formato.js';

const css = (regla, cuerpo) => `<style>\n${regla}\n</style>\n${cuerpo}`;
const CAJA = '<div class="caja">Caja</div>';
const TRES = '<div class="contenedor">\n  <div class="item">A</div>\n  <div class="item">B</div>\n  <div class="item">C</div>\n</div>';
const ITEM = '.item { background: #7aa2f7; padding: 16px; margin: 4px; }';

export default {
  0: [
    M('HTML es el **esqueleto** de una página: dice qué es cada cosa.', '<h1>Mi página</h1>\n<p>Estoy aprendiendo.</p>', 'Cambia el título por el tuyo y mira la vista previa. Por ejemplo, `<h1>Página de Leo</h1>`.', ['Mi página', 'Página de Leo']),
    E('Lo que va en `<body>` se ve; lo de `<head>` es información sobre la página.', '<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="UTF-8">\n  <title>Mi primera página</title>\n</head>\n<body>\n  <h1>¡Hola Mundo!</h1>\n</body>\n</html>', 'Dentro de `<body>`, debajo del `<h1>`, escribe un párrafo con `<p>`.', ['</h1>', '</h1>\n  <p>Soy nuevo aquí.</p>'], { prueba: '/<p>[\\s\\S]*\\S[\\s\\S]*<\\/p>/' }),
    A('Las etiquetas van en **pares**: `<p>` abre y `</p>` cierra.', '<h1>Título</h1>\n<h2>Subtítulo\n<p>Un párrafo.</p>', 'El subtítulo se comió lo de abajo. Ciérralo con `</h2>`.', ['Subtítulo\n', 'Subtítulo</h2>\n'], { prueba: '/Subtítulo\\s*<\\/h2>/' }),
    E('Una etiqueta puede vivir **dentro** de otra. Se cierra primero la de dentro.', '<div>\n  <h2>Bienvenidos</h2>\n  <p>Texto dentro del div.</p>\n</div>', 'Pon la palabra `div` en negrita: envuélvela en `<strong>`.', ['del div', 'del <strong>div</strong>'], { prueba: '/<strong>[^<]+<\\/strong>/' }),
    M('`<!-- -->` es un comentario: está en el código, pero **no se ve**.', '<h1>Título visible</h1>\n<!-- <p>Secreto</p> -->', 'Quita `<!--` y `-->`: el secreto aparece.', [['<!-- ', ''], [' -->', '']], { prueba: '/^(?![\\s\\S]*<!--)[\\s\\S]*Secreto/' }),
    E('Recuerda: `<h1>` para el título, `<p>` para el texto, y todo se cierra.', '\n', 'Sin mirar: escribe un título y un párrafo.', '<h1>Hola</h1>\n<p>Lo logré.</p>', { prueba: '/<h1>[^<]+<\\/h1>[\\s\\S]*<p>[^<]+<\\/p>/', l: 'html' })
  ],
  1: [
    M('De `h1` a `h6`: el número es la **importancia**, no el tamaño que quieras.', '<h1>Título del sitio</h1>\n<h2>Sección</h2>\n<h3>Subsección</h3>', 'Convierte «Sección» en un `h6` y compara. Cambia las dos etiquetas.', ['<h2>Sección</h2>', '<h6>Sección</h6>'], { prueba: '/<h6>[^<]*<\\/h6>/' }),
    M('El navegador **junta los espacios** y los saltos. Para separar, usa otro `<p>`.', '<p>Primera idea.\n\n\nSegunda idea.</p>', 'Aunque dejes líneas vacías salen juntas. Pártelo en dos `<p>`.', ['.\n\n\nSegunda', '.</p>\n<p>Segunda'], { prueba: '/<\\/p>[\\s\\S]*<p>/' }),
    E('`<strong>` es importante (negrita); `<em>` es énfasis (cursiva).', '<p>Hoy es un día genial.</p>', 'Destaca `genial` con `<strong>`.', ['genial', '<strong>genial</strong>'], { prueba: '/<(strong|em)>[^<]+<\\/(strong|em)>/' }),
    E('`<br>` salta de línea y `<hr>` traza una raya. No se cierran.', '<p>Primera línea Segunda línea</p>\n<p>Después</p>', 'Parte la primera en dos con `<br>`.', ['línea Segunda', 'línea<br>Segunda'], { prueba: '/<br\\s*\\/?>/' }),
    Q('Las etiquetas describen **significado**, no solo aspecto.', 'Para el título principal de la página, ¿qué usas?', ['`<p>` en grande', '`<h1>`', '`<strong>`'], 1, 'Buscadores y lectores de pantalla buscan el `h1`.', undefined, { l: 'html' })
  ],
  2: [
    M('`<a href="…">` es un enlace: `href` es **a dónde** va.', '<a href="https://google.com">Ir a Google</a>', 'Cambia el texto y el destino. Por ejemplo, a `https://wikipedia.org`.', [['google.com', 'wikipedia.org'], ['Ir a Google', 'Ir a Wikipedia']]),
    E('Con `#nombre` saltas a otra parte de la misma página, la que tenga ese `id`.', '<nav>\n  <a href="#contacto">Contacto</a>\n</nav>\n<p style="height:200px">…</p>\n<h2>Contacto</h2>', 'Dale al `h2` el `id="contacto"` para que el enlace tenga destino.', ['<h2>', '<h2 id="contacto">'], { prueba: '/<h2\\s+id=["\']contacto["\']/' }),
    M('`<img>` muestra una imagen. Si no carga, sale su `alt`.', '<img src="foto.jpg" alt="Un atardecer" width="200">', 'La foto no existe, así que ves el texto. Cambia el `alt`.', ['Un atardecer', 'Un gato dormido']),
    A('El `alt` describe la foto a quien **no puede verla**. No es opcional.', '<img src="equipo.jpg" width="220">', 'Añade un `alt` que describa: «Cinco personas en una mesa».', ['src="equipo.jpg"', 'src="equipo.jpg" alt="Cinco personas en una mesa"'], { prueba: '/alt=["\'][^"\']{8,}["\']/' }),
    Q('Un buen enlace se entiende solo, sin leer alrededor.', '¿Cuál es mejor texto de enlace?', ['Haz clic aquí', 'Ver el horario de clases', 'Enlace'], 1, 'Dice a dónde va.', undefined, { l: 'html' })
  ],
  3: [
    M('`<ul>` es una lista con puntos; `<ol>`, numerada. Cada cosa en un `<li>`.', '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>', 'Cambia `ul` por `ol` en las dos etiquetas.', [['<ul>', '<ol>'], ['</ul>', '</ol>']], { prueba: '/<ol>[\\s\\S]*<\\/ol>/' }),
    E('Una lista puede ir **dentro** de un `<li>`.', '<ul>\n  <li>Frontend\n  </li>\n</ul>', 'Dentro de «Frontend», crea otra lista con `HTML`.', ['Frontend\n', 'Frontend\n    <ul>\n      <li>HTML</li>\n    </ul>\n'], { prueba: '/<li>[^<]*<[uo]l>[\\s\\S]*<li>/' }),
    E('Tabla: `<tr>` es una fila, `<th>` un encabezado, `<td>` una celda.', '<table border="1">\n  <tr><th>Nombre</th><th>Edad</th></tr>\n  <tr><td>Ana</td><td>15</td></tr>\n</table>', 'Añade otra fila con una persona más.', ['</td></tr>\n</table>', '</td></tr>\n  <tr><td>Leo</td><td>17</td></tr>\n</table>'], { prueba: '/(<tr>[\\s\\S]*?){3}/' }),
    Q('Listas para cosas en serie; tablas para datos con filas y columnas.', 'Un horario de clases por día y hora va en…', ['Una lista', 'Una tabla'], 1, 'Tiene dos direcciones: días y horas.', undefined, { l: 'html' })
  ],
  4: [
    Q('Un formulario recoge lo que escribe la persona.', '¿Dónde hay un formulario?', ['Al iniciar sesión', 'En un título'], 0, 'Pide datos y los envía.', undefined, { l: 'html' }),
    M('El `type` cambia cómo se comporta el `<input>`.', '<input type="text" placeholder="Escribe algo">', 'Cambia `text` por `password` y escribe en la vista previa.', ['text', 'password'], { prueba: '/type=["\'](password|number|email|date|color)["\']/' }),
    E('`<label for="x">` se une al campo con `id="x"`: al tocar el texto, entra al campo.', '<label>Nombre:</label>\n<input type="text">\n<button>Enviar</button>', 'Únelos: `for="nombre"` en el label e `id="nombre"` en el input.', [['<label>', '<label for="nombre">'], ['type="text"', 'type="text" id="nombre"']], { prueba: '/for=["\'](\\w+)["\'][\\s\\S]*id=["\']\\1["\']/' }),
    E('`<textarea>` para textos largos; `<select>` para elegir de una lista.', '<select>\n  <option>Ecuador</option>\n  <option>Perú</option>\n</select>', 'Añade otra opción.', ['Perú</option>', 'Perú</option>\n  <option>Chile</option>'], { prueba: '/(<option>[\\s\\S]*?){3}/' }),
    Q('Lo que llega de un formulario **no es de fiar**: puede venir cualquier cosa.', '¿Basta con validar en la página?', ['Sí', 'No: el servidor tiene que validar otra vez'], 1, 'La página se puede saltar; el servidor no.', undefined, { l: 'html' })
  ],
  5: [
    Q('HTML **semántico**: etiquetas que dicen qué es cada parte, no solo «caja».', '¿Qué dice más?', ['`<div>`', '`<nav>`'], 1, '`nav` es «aquí se navega».', undefined, { l: 'html' }),
    M('`<header>`, `<main>` y `<footer>`: arriba, contenido y pie.', '<div>Mi sitio</div>\n<div>Contenido</div>\n<div>2026</div>', 'Ponles nombre: el primero `header`, el segundo `main`, el último `footer`.', [['<div>Mi sitio</div>', '<header>Mi sitio</header>'], ['<div>Contenido</div>', '<main>Contenido</main>'], ['<div>2026</div>', '<footer>2026</footer>']], { prueba: '/<header>[\\s\\S]*<main>[\\s\\S]*<footer>/' }),
    E('`<article>` se entiende solo (una noticia); `<section>` agrupa un tema.', '<main>\n  <article>\n    <h2>Noticia del día</h2>\n    <p>Llovió.</p>\n  </article>\n</main>', 'Añade una segunda noticia en otro `<article>`.', ['</article>\n', '</article>\n  <article>\n    <h2>Otra</h2>\n    <p>Salió el sol.</p>\n  </article>\n'], { prueba: '/<\\/article>[\\s\\S]*<article>/' }),
    E('`<aside>` es lo de al lado; `<figure>`, una imagen con su leyenda `<figcaption>`.', '<figure>\n  <img src="f.jpg" alt="Volcán" width="160">\n</figure>', 'Añade la leyenda dentro del `figure`.', ['width="160">', 'width="160">\n  <figcaption>El Cotopaxi</figcaption>'], { prueba: '/<figcaption>[^<]+<\\/figcaption>/' }),
    Q('La semántica ayuda a lectores de pantalla y buscadores.', 'El menú principal va en…', ['`<nav>`', '`<aside>`', '`<footer>`'], 0, 'Es navegación.', undefined, { l: 'html' })
  ],
  6: [
    M('CSS es la ropa de la página: `selector { propiedad: valor; }`.', css('h1 { color: red; }', '<h1>Hola</h1>'), 'Cambia `red` por otro color. Por ejemplo, `teal`.', ['red', 'teal']),
    M('Se puede escribir en la etiqueta (`style=`), en `<style>` o en un archivo aparte. Gana lo más cercano.', '<style>\n  p { color: blue; }\n</style>\n<p>Azul</p>\n<p style="color: red">¿Y este?</p>', 'Borra el `style="color: red"` del segundo y obedece a la regla de arriba.', [' style="color: red"', '']),
    E('`p` elige por etiqueta, `.clase` por clase, `#id` uno solo.', css('p { color: gray; }', '<p>Normal</p>\n<p class="destacado">Importante</p>'), 'Crea la regla `.destacado` con `background: yellow;`.', ['p { color: gray; }', 'p { color: gray; }\n.destacado { background: yellow; }'], { prueba: '/\\.destacado\\s*\\{[^}]*background/' }),
    M('Un color: por nombre, `#hex` o `rgb()`.', css('h2 { color: #7aa2f7; }', '<h2>Color</h2>'), 'Prueba con `rgb(200, 40, 90)`.', ['#7aa2f7', 'rgb(200, 40, 90)']),
    E('Selector, llaves, propiedad, dos puntos, valor, punto y coma.', '<style>\n\n</style>\n<p>Píntame</p>', 'Sin mirar: haz que el párrafo sea verde.', ['<style>\n\n', '<style>\np { color: green; }\n'], { prueba: '/p\\s*\\{[^}]*color\\s*:\\s*[^;}]+/' })
  ],
  7: [
    M('Para CSS **todo es una caja**. Con un borde se le ve.', css('.caja { border: 2px solid red; }', CAJA + '\n<p>Otra caja</p>'), 'Ponle borde también al párrafo: añade `, p` al selector.', ['.caja {', '.caja, p {']),
    M('`width` y `height` son el tamaño del contenido.', css('.caja { width: 100px; height: 60px; background: #7aa2f7; }', CAJA), 'Hazla el doble de ancha.', ['width: 100px', 'width: 200px']),
    M('`padding` es el aire **dentro** de la caja.', css('.caja { background: #9ece6a; padding: 4px; }', CAJA), 'Sube a `30px` y mira cómo engorda.', ['padding: 4px', 'padding: 30px']),
    M('`border` es el borde; `margin`, el aire **fuera**.', css('.caja { border: 3px solid #7aa2f7; margin: 4px; }', CAJA + '\n' + CAJA), 'Sepáralas con `margin: 30px`.', ['margin: 4px', 'margin: 30px']),
    M('Por defecto, el padding **se suma** al ancho. `border-box` lo mete dentro.', css('.caja { width: 200px; padding: 40px; background: #e0af68; }\n.regla { width: 200px; height: 6px; background: black; }', CAJA + '\n<div class="regla"></div>'), 'La caja mide 280. Añade `box-sizing: border-box;` y medirá 200, como la raya.', ['padding: 40px;', 'padding: 40px; box-sizing: border-box;'], { prueba: '/box-sizing\\s*:\\s*border-box/' }),
    Q('De dentro a fuera: contenido, padding, borde, margen.', '¿Qué separa una caja de su vecina?', ['`padding`', '`margin`'], 1, 'El margen va por fuera del borde.', undefined, { l: 'html' })
  ],
  8: [
    Q('**Flexbox** pone cosas en fila (o columna) y las alinea.', 'Tres botones que hoy salen uno bajo otro y los quieres en fila:', ['`display: flex` en el que los contiene', '`display: flex` en cada botón'], 0, 'Flex se pone en el **padre**.', undefined, { l: 'html' }),
    E('`display: flex` en el padre: los hijos se ponen en fila.', css(ITEM + '\n.contenedor { }', TRES), 'Pon `display: flex;` dentro de `.contenedor`.', ['.contenedor { }', '.contenedor { display: flex; }'], { prueba: '/\\.contenedor\\s*\\{[^}]*display\\s*:\\s*flex/' }),
    M('`justify-content` reparte a lo **ancho**.', css(ITEM + '\n.contenedor { display: flex; justify-content: flex-start; }', TRES), 'Prueba `center`, y luego `space-between`.', ['flex-start', 'center']),
    M('`align-items` alinea en **alto**.', css(ITEM + '\n.contenedor { display: flex; height: 140px; background: #eee; align-items: stretch; }', TRES), 'Cambia `stretch` por `center`.', ['stretch', 'center']),
    M('`flex-direction` gira el eje; `gap` separa sin márgenes.', css(ITEM + '\n.contenedor { display: flex; flex-direction: row; gap: 0px; }', TRES), 'Ponlos en `column` y con `gap: 16px`.', [['row', 'column'], ['gap: 0px', 'gap: 16px']]),
    E('Centrar algo del todo: flex, `justify-content` y `align-items`.', css('.marco { height: 140px; background: #eee; }', '<div class="marco"><b>Centro</b></div>'), 'Centra la palabra con esas tres líneas en `.marco`.', ['background: #eee;', 'background: #eee; display: flex; justify-content: center; align-items: center;'], { prueba: '/justify-content\\s*:\\s*center[\\s\\S]*align-items\\s*:\\s*center|align-items\\s*:\\s*center[\\s\\S]*justify-content\\s*:\\s*center/' })
  ],
  9: [
    Q('**Grid** ordena en filas **y** columnas a la vez.', 'Una galería de fotos en cuadrícula:', ['Grid', 'Un solo `<p>`'], 0, 'Dos direcciones: grid.', undefined, { l: 'html' }),
    M('`grid-template-columns` dice cuántas columnas y cuánto mide cada una.', css(ITEM + '\n.contenedor { display: grid; grid-template-columns: 1fr 1fr 1fr; }', TRES), 'Déjalo en dos columnas.', ['1fr 1fr 1fr', '1fr 1fr']),
    M('`1fr` es una parte del espacio libre. `repeat(3, 1fr)` ahorra escribir.', css(ITEM + '\n.contenedor { display: grid; grid-template-columns: repeat(3, 1fr); }', TRES), 'Haz la primera el doble: `2fr 1fr 1fr`.', ['repeat(3, 1fr)', '2fr 1fr 1fr'], { l: 'html' }),
    M('Con `grid-template-areas` **dibujas** el diseño con nombres.', css('.pagina { display: grid; grid-template-areas: "tope tope" "lado cuerpo"; gap: 6px; }\n.t { grid-area: tope; background: #f7768e; }\n.l { grid-area: lado; background: #7aa2f7; }\n.c { grid-area: cuerpo; background: #9ece6a; }', '<div class="pagina"><div class="t">Tope</div><div class="l">Lado</div><div class="c">Cuerpo</div></div>'), 'Pasa el lado a la derecha: `"cuerpo lado"`.', ['"lado cuerpo"', '"cuerpo lado"']),
    Q('Flex para una fila; grid para una cuadrícula.', 'Un menú horizontal simple:', ['Flex', 'Grid con áreas'], 0, 'Una sola dirección.', undefined, { l: 'html' })
  ]
};
