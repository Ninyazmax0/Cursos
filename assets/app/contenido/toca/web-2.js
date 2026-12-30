import { T, M, E, R, A, Q } from './formato.js';

const js = { l: 'js' }, html = { l: 'html' };
// Unas cuantas clases de Tailwind hechas a mano, para probarlas sin descargar nada.
const TW = '<style>\n.p-2{padding:8px}.p-4{padding:16px}.p-8{padding:32px}.m-2{margin:8px}.mt-6{margin-top:24px}\n.bg-blue-500{background:#3b82f6}.bg-red-500{background:#ef4444}.bg-green-500{background:#22c55e}.bg-gray-800{background:#1f2937}\n.text-white{color:white}.text-sm{font-size:14px}.text-xl{font-size:20px}.text-3xl{font-size:30px}.font-bold{font-weight:700}\n.rounded-lg{border-radius:12px}.rounded-full{border-radius:999px}.flex{display:flex}.grid{display:grid}\n.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}\n.gap-2{gap:8px}.gap-6{gap:24px}.grid-cols-1{grid-template-columns:1fr}.grid-cols-2{grid-template-columns:1fr 1fr}.grid-cols-3{grid-template-columns:1fr 1fr 1fr}\n@media(min-width:420px){.md\\:grid-cols-3{grid-template-columns:1fr 1fr 1fr}}\n.dark{background:#111827;color:#f9fafb}.hover\\:bg-red-500:hover{background:#ef4444}\n@keyframes g{to{rotate:360deg}}.animate-spin{display:inline-block;animation:g 1s linear infinite}\n@keyframes s{50%{translate:0 -10px}}.animate-bounce{display:inline-block;animation:s 1s infinite}\n</style>\n';
const CELDAS = '  <div class="bg-gray-800 text-white p-4">1</div>\n  <div class="bg-gray-800 text-white p-4">2</div>\n  <div class="bg-gray-800 text-white p-4">3</div>\n';

export default {
  10: [
    M('**Responsive**: la página se adapta al ancho. Esa línea `viewport` se lo permite al celular.', '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<div style="width:600px;background:#7aa2f7">Ancho fijo de 600</div>', 'Cambia `width:600px` por `width:100%` y deja de salirse.', ['width:600px', 'width:100%'], html),
    M('`@media` es un **if** de CSS: «si la pantalla mide al menos tanto…».', '<style>\n.caja { background: #f7768e; padding: 20px; }\n@media (min-width: 2000px) {\n  .caja { background: #9ece6a; }\n}\n</style>\n<div class="caja">¿De qué color?</div>', 'Tu vista no llega a 2000px. Baja ese número a `100px` y cambia de color.', ['2000px', '100px'], html),
    M('`%` depende del padre; `vw`, de la pantalla; `rem`, del tamaño de letra base.', '<div style="width:50%;background:#e0af68;font-size:1rem">Mitad</div>', 'Sube la letra a `2rem` y el ancho a `90%`.', [['1rem', '2rem'], ['50%', '90%']], html),
    Q('Primero se diseña para celular; luego se añade para pantallas grandes.', '`@media (min-width: 768px)` se aplica cuando la pantalla mide…', ['768px o más', 'Menos de 768px'], 0, '`min-width` es «como mínimo».', undefined, html)
  ],
  11: [
    M('**Tailwind**: en vez de escribir CSS, pones clases que ya hacen una cosa cada una.', TW + '<div class="bg-blue-500 text-white p-4 rounded-lg">\n  <h2>Título</h2>\n</div>', 'Cambia `bg-blue-500` (abajo) por `bg-red-500`.', ['class="bg-blue-500', 'class="bg-red-500'], html),
    M('`p-` es padding y `m-` margen. Cada paso son 4px.', TW + '<div class="p-2 bg-green-500">Caja</div>', 'Sube de `p-2` a `p-8`.', ['class="p-2', 'class="p-8'], html),
    M('`text-` controla tamaño y color; `font-bold`, la negrita.', TW + '<h1 class="text-xl">Título principal</h1>', 'Hazlo más grande y en negrita: `text-3xl font-bold`.', ['class="text-xl"', 'class="text-3xl font-bold"'], html),
    Q('Las clases se suman: cada una añade un estilo.', '¿Qué hace `class="p-4 rounded-lg"`?', ['Padding de 16px y esquinas redondas', 'Margen y sombra'], 0, '`p-4` = 16px de padding.', undefined, html)
  ],
  12: [
    E('`flex items-center justify-between`: en fila, centrados y a los extremos.', TW + '<div class="p-4 bg-gray-800 text-white">\n  <b>Logo</b>\n  <span>Menú</span>\n</div>', 'Manda cada uno a un lado: añade `flex justify-between` al `div`.', ['class="p-4', 'class="flex justify-between p-4'], { l: 'html', prueba: '/class="[^"]*flex[^"]*justify-between|class="[^"]*justify-between[^"]*flex/' }),
    M('`grid grid-cols-3` son tres columnas; `gap-` el hueco.', TW + '<div class="grid grid-cols-3 gap-2">\n' + CELDAS + '</div>', 'Déjalo en dos columnas con `gap-6`.', [['class="grid grid-cols-3 gap-2', 'class="grid grid-cols-2 gap-6']], html),
    M('El prefijo `md:` significa «desde pantalla mediana».', TW + '<div class="grid grid-cols-1 gap-2">\n' + CELDAS + '</div>', 'Añade `md:grid-cols-3` junto a `grid-cols-1`.', ['class="grid grid-cols-1', 'class="grid grid-cols-1 md:grid-cols-3'], html),
    Q('Sin prefijo vale para todos; con prefijo, de ese ancho en adelante.', '`grid-cols-1 lg:grid-cols-3` en un celular muestra…', ['Una columna', 'Tres columnas'], 0, '`lg:` solo aplica en pantallas grandes.', undefined, html)
  ],
  13: [
    M('El modo oscuro cambia los colores cuando hay una clase `dark`.', TW + '<div class="p-4 rounded-lg">\n  <h2>Título adaptable</h2>\n</div>', 'Añade la clase `dark` al `div`.', ['class="p-4 rounded-lg', 'class="dark p-4 rounded-lg'], html),
    M('`hover:` aplica el estilo solo cuando el ratón está encima.', TW + '<button class="bg-blue-500 text-white p-4 rounded-lg">Pasa por encima</button>', 'Añade `hover:bg-red-500` al botón y pasa el ratón.', ['class="bg-blue-500', 'class="hover:bg-red-500 bg-blue-500'], html),
    M('`animate-` pone animaciones ya hechas.', TW + '<div class="animate-spin text-3xl">✦</div>', 'Cambia `animate-spin` por `animate-bounce`.', ['class="animate-spin', 'class="animate-bounce'], html),
    Q('Un prefijo es una condición: `dark:`, `hover:`, `md:`.', '¿Cuándo se aplica `focus:ring-2`?', ['Siempre', 'Cuando el elemento está seleccionado'], 1, '`focus` es «tiene el foco».', undefined, html)
  ],
  14: [
    M('HTML dibuja, CSS pinta y **JavaScript hace que pasen cosas**.', 'console.log("Hola");\nconsole.log(2 + 3);', 'Cambia la cuenta. Por ejemplo, `7 * 6`.', ['2 + 3', '7 * 6'], js),
    R('`let` puede cambiar; `const`, no.', 'let edad = 15;\nedad = 16;\nconsole.log(edad);', 'Cambia `let` por `const` y mira qué error da.', ['let edad', 'const edad'], { l: 'js', prueba: '!TypeError' }),
    M('`typeof` dice de qué tipo es un valor.', 'const x = "42";\nconsole.log(typeof x);', 'Quítale las comillas a `"42"`.', ['"42"', '42'], js),
    M('`===` compara valor **y tipo**. Con `+`, un texto pega en vez de sumar.', 'console.log(10 % 3);\nconsole.log("5" + 3);', 'Quita las comillas del `"5"` y compara.', ['"5"', '5'], js),
    E('`const` para lo fijo, `let` para lo que cambia, `console.log` para verlo.', 'const nombre = "Ana";\n', 'Muestra un saludo con ese nombre usando `console.log`.', '+console.log("Hola " + nombre);', { l: 'js', prueba: '+Ana' })
  ],
  15: [
    M('`if (condición) { }`: los paréntesis y las llaves son obligatorios aquí.', 'const edad = 15;\nif (edad >= 18) {\n  console.log("Mayor");\n} else if (edad >= 13) {\n  console.log("Adolescente");\n} else {\n  console.log("Niño");\n}', 'Busca una edad que dé `Mayor`.', ['15', '20'], { l: 'js', prueba: '+Mayor' }),
    M('`&&` es «y», `||` es «o», `!` es «no».', 'const edad = 20;\nconst licencia = false;\nconsole.log(edad >= 18 && licencia);', 'Cambia `&&` por `||`.', ['&&', '||'], js),
    M('`for (inicio; condición; paso)`: cuenta por ti.', 'for (let i = 0; i < 3; i++) {\n  console.log("Vuelta " + i);\n}', 'Haz cinco vueltas.', ['i < 3', 'i < 5'], js),
    M('`while` repite mientras sea verdad. Si nada cambia, no termina.', 'let intentos = 0;\nwhile (intentos < 3) {\n  console.log("Intento " + intentos);\n  intentos++;\n}', 'Haz que sean cinco.', ['< 3', '< 5'], js),
    E('Decidir con `if`, repetir con `for`.', 'for (let i = 1; i <= 6; i++) {\n\n}', 'Dentro, muestra solo los pares: `if (i % 2 === 0)`.', ['{\n\n}', '{\n  if (i % 2 === 0) console.log(i);\n}'], { l: 'js', prueba: '/%\\s*2/' })
  ],
  16: [
    M('Una función guarda pasos para reutilizarlos. `return` entrega el resultado.', 'function saludar(nombre) {\n  return "Hola, " + nombre;\n}\nconsole.log(saludar("Ana"));', 'Saluda a otra persona.', ['"Ana"', '"Leo"'], js),
    M('Un array empieza en 0. `push` añade, `length` cuenta.', 'const frutas = ["Manzana", "Banana"];\nfrutas.push("Uva");\nconsole.log(frutas[0], frutas.length);', 'Añade otra fruta antes del `console.log`.', ['push("Uva");', 'push("Uva");\nfrutas.push("Kiwi");'], js),
    M('`map` transforma cada uno; `filter` se queda con algunos.', 'const n = [1, 2, 3, 4, 5];\nconsole.log(n.map(x => x * 2));', 'Cambia `map(x => x * 2)` por `filter(x => x > 2)`.', ['map(x => x * 2)', 'filter(x => x > 2)'], js),
    A('Con llaves, una función flecha **necesita** `return`.', 'const dobles = [1, 2, 3].map(x => {\n  x * 2;\n});\nconsole.log(dobles);', 'Salen `undefined`. Arréglalo.', ['x * 2;', 'return x * 2;'], js)
  ],
  17: [
    Q('El **DOM** es tu HTML convertido en objetos que JavaScript puede cambiar.', 'Si JavaScript cambia el DOM…', ['Cambia lo que se ve, sin recargar', 'Cambia el archivo en el disco'], 0, 'Cambia la página en memoria.', undefined, html),
    M('`querySelector` encuentra un elemento con un selector de CSS.', '<h1 id="t">Antes</h1>\n<script>\n  document.querySelector("#t").textContent = "Después";\n</script>', 'Cambia el texto que escribe el script.', ['"Después"', '"¡Hola!"'], html),
    E('`addEventListener` espera a que pase algo, como un clic.', '<button id="b">Púlsame</button>\n<p id="p">…</p>\n<script>\n  const b = document.querySelector("#b");\n  b.addEventListener("click", () => {\n    document.querySelector("#p").textContent = "";\n  });\n</script>', 'Pon un mensaje entre las comillas vacías y pulsa el botón en la vista previa.', ['textContent = ""', 'textContent = "¡Clic!"'], { l: 'html', prueba: '/textContent\\s*=\\s*["\'][^"\']+["\']/' }),
    M('`classList.toggle` pone y quita una clase; el CSS hace el resto.', '<style>.on { background: #e0af68; }</style>\n<div id="c">Tócame</div>\n<script>\n  const c = document.querySelector("#c");\n  c.onclick = () => c.classList.toggle("on");\n</script>', 'Cambia el color de `.on` y tócalo en la vista previa.', ['#e0af68', '#9ece6a'], html),
    Q('Buscar el elemento, escuchar el evento, cambiar algo.', '¿Qué va primero?', ['Encontrar el elemento', 'Cambiarlo'], 0, 'No puedes cambiar lo que no has seleccionado.', undefined, html)
  ],
  18: [
    T('**Asíncrono**: pides algo y sigues; la respuesta llega después.', 'console.log("Pido la pizza");\nsetTimeout(() => console.log("Llegó la pizza"), 10);\nconsole.log("Mientras, pongo la mesa");', 'Pulsa Ejecutar y fíjate en el **orden**: no es el de las líneas.', null, js),
    M('Una **promesa** acaba bien (`resolve`) o mal (`reject`).', 'const pedido = new Promise((resolve, reject) => {\n  const exito = true;\n  if (exito) resolve("Datos recibidos");\n  else reject("Falló");\n});\npedido.then(console.log).catch((e) => console.log("Error:", e));', 'Pon `exito = false` y mira qué rama corre.', ['= true', '= false'], js),
    E('`fetch` pide datos por internet. `.then` recibe; `.catch` atrapa el fallo.', 'const pedir = () => Promise.resolve([{ nombre: "Ana" }]);  // hace de fetch\npedir()\n  .then((datos) => console.log(datos.length))', 'Añade otro `.then` que muestre `"Listo"`.', '+  .then(() => console.log("Listo"))', js),
    M('`async` / `await` escribe lo mismo como si fuera en orden.', 'const pedir = () => Promise.resolve("usuarios");\nasync function cargar() {\n  const datos = await pedir();\n  console.log("Llegaron", datos);\n}\ncargar();', 'Quita `await` y mira lo que sale en vez del dato.', ['await ', ''], js),
    Q('Toda petición puede fallar: hay que decir qué pasa entonces.', 'Sin `catch` ni `try`, si falla la red…', ['No pasa nada', 'El error se pierde o rompe, y el usuario no sabe por qué'], 1, 'Siempre prevé el fallo.', undefined, js)
  ],
  19: [
    Q('Antes de escribir: qué secciones y qué hace cada una.', '¿Qué se hace primero?', ['La estructura HTML', 'Las animaciones'], 0, 'Sin estructura no hay qué pintar.', undefined, html),
    E('El esqueleto: `header`, `main` y `footer`.', '<header>\n  <h1>Mi portafolio</h1>\n</header>\n\n<footer>2026</footer>', 'Añade el `<main>` con una sección de «Proyectos».', ['</header>\n\n', '</header>\n<main>\n  <section><h2>Proyectos</h2></section>\n</main>\n'], { l: 'html', prueba: '/<main>[\\s\\S]*<\\/main>/' }),
    M('Luego el estilo, con clases.', TW + '<section class="p-4 bg-gray-800 text-white">\n  <h1>Hola, soy Ana</h1>\n</section>', 'Céntralo: `flex justify-center`, y agranda el título con `class="text-3xl"`.', [['class="p-4', 'class="flex justify-center p-4'], ['<h1>', '<h1 class="text-3xl">']], html),
    E('Y al final, lo que responde al usuario.', '<button id="m">Menú</button>\n<nav id="n" hidden>Inicio · Contacto</nav>\n<script>\n  const n = document.querySelector("#n");\n  document.querySelector("#m").onclick = () => {\n\n  };\n</script>', 'Dentro del clic escribe `n.hidden = !n.hidden;` y prueba el botón.', ['{\n\n  }', '{\n    n.hidden = !n.hidden;\n  }'], { l: 'html', prueba: '/n\\.hidden\\s*=\\s*!\\s*n\\.hidden/' }),
    Q('Ya recorriste estructura, estilo y conducta.', 'Un botón se ve bien pero no hace nada. ¿Dónde miras?', ['En el JavaScript', 'En el CSS'], 0, 'HTML pone, CSS pinta, JavaScript hace.', undefined, html)
  ]
};
