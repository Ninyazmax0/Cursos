// Rayos X libre: pega cualquier programa pequeno y miralo ejecutarse.
import { $, $$ } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { crearEditor } from '../componentes/editor.js';
import { montarRayos } from '../componentes/rayosx.js';
import { preparar } from '../ejecutores/index.js';

export const LENGUAJES = { python: 'Python', js: 'JavaScript', ruby: 'Ruby', sql: 'SQL' };

const EJEMPLOS = {
  python: [
    ['Un bucle que suma', 'precios = [30, 120, 45]\ntotal = 0\nfor p in precios:\n    total = total + p\nprint("Total:", total)'],
    ['Buscar el mayor', 'numeros = [4, 9, 2, 11, 7]\nmayor = numeros[0]\nfor n in numeros[1:]:\n    if n > mayor:\n        mayor = n\nprint(mayor)'],
    ['Una función dentro de otra', 'def doble(x):\n    return x * 2\n\ndef sumar_dobles(lista):\n    total = 0\n    for n in lista:\n        total += doble(n)\n    return total\n\nprint(sumar_dobles([1, 2, 3]))'],
    ['Recursión', 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))']
  ],
  js: [
    ['Carrito', 'const carrito = [{ cosa: "té", precio: 30 }, { cosa: "pan", precio: 15 }];\nlet total = 0;\nfor (const item of carrito) {\n  total += item.precio;\n}\nconsole.log("Total:", total);'],
    ['map y filter', 'const notas = [4, 9, 7, 3];\nconst aprobadas = notas.filter((n) => n >= 6);\nconst conBono = aprobadas.map((n) => n + 1);\nconsole.log(conBono);'],
    ['Contar letras', 'const palabra = "linterna";\nconst veces = {};\nfor (const letra of palabra) {\n  veces[letra] = (veces[letra] || 0) + 1;\n}\nconsole.log(veces);']
  ],
  ruby: [
    ['Iterar', 'compras = ["pan", "té", "miel"]\nlargo = 0\ncompras.each do |c|\n  largo += c.length\nend\nputs largo'],
    ['Condiciones', 'def nota(n)\n  if n >= 9\n    "A"\n  elsif n >= 6\n    "B"\n  else\n    "R"\n  end\nend\n\nputs nota(7)']
  ],
  sql: [
    ['Filtrar y ordenar', 'SELECT nombre, edad\nFROM usuarios\nWHERE edad >= 18\nORDER BY edad DESC\nLIMIT 4;'],
    ['Agrupar', 'SELECT ciudad, COUNT(*) AS personas\nFROM usuarios\nWHERE activa = 1\nGROUP BY ciudad\nHAVING COUNT(*) >= 1\nORDER BY personas DESC;'],
    ['Unir tablas', 'SELECT u.nombre, SUM(p.total) AS gastado\nFROM usuarios u\nJOIN pedidos p ON p.usuario_id = u.id\nGROUP BY u.id\nORDER BY gastado DESC;']
  ]
};

export async function montar(el) {
  let lenguaje = 'python', limpiar = null;
  try {
    const traido = JSON.parse(sessionStorage.getItem('sc418:llevar'));
    if (traido?.a === 'rayos' && LENGUAJES[traido.lenguaje]) { lenguaje = traido.lenguaje; EJEMPLOS[lenguaje] = [['Tu código', traido.codigo], ...EJEMPLOS[lenguaje].filter((e) => e[0] !== 'Tu código')]; sessionStorage.removeItem('sc418:llevar'); }
  } catch { /* nada que traer */ }

  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera"><h1>Rayos X</h1><p>El código no hace magia: hace una cosa después de otra. Escribe o pega un programa y recórrelo, mirando cómo cambia la memoria en cada paso.</p></header>
    <div class="hoja pila">
      <div class="fila"><div class="pestanas" role="tablist">${Object.entries(LENGUAJES).map(([k, n]) => `<button type="button" role="tab" data-l="${k}" aria-selected="${k === lenguaje}">${n}</button>`).join('')}</div>
        <label class="fila sin-salto crece" style="justify-content:flex-end"><span class="chico tenue">Ejemplo</span><select class="entrada" id="ejemplo" style="max-width:240px"></select></label></div>
      <div id="zona"></div>
      <div class="fila"><button type="button" class="boton principal grande" id="ver">${icono('rayo')} Sacar radiografía</button><span class="chico tenue">Ctrl + Enter</span></div>
    </div>
    <div class="hoja" id="visor"><div class="vacio">${chai('feliz')}<p>Aquí verás cada paso: la línea, las variables y lo que aparece en pantalla.</p></div></div>
  </div>`;

  const visor = $('#visor', el);
  const lanzar = () => {
    if (!editor.valor.trim()) return;
    limpiar?.();
    limpiar = montarRayos(visor, { codigo: editor.valor, lenguaje });
    visor.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const editor = crearEditor($('#zona', el), { valor: EJEMPLOS[lenguaje][0][1], lenguaje, alto: 250, alEjecutar: lanzar });
  const lista = $('#ejemplo', el);
  const llenar = () => { lista.innerHTML = EJEMPLOS[lenguaje].map(([n], i) => `<option value="${i}">${n}</option>`).join(''); };
  llenar();
  lista.onchange = () => { editor.valor = EJEMPLOS[lenguaje][Number(lista.value)][1]; };
  $('.pestanas', el).onclick = (e) => {
    const b = e.target.closest('[data-l]');
    if (!b) return;
    lenguaje = b.dataset.l;
    $$('[data-l]', el).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    llenar();
    editor.lenguaje = lenguaje;
    editor.valor = EJEMPLOS[lenguaje][0][1];
    if (lenguaje !== 'sql') preparar(lenguaje);
  };
  $('#ver', el).onclick = lanzar;
  preparar(lenguaje === 'sql' ? 'js' : lenguaje);
  return () => limpiar?.();
}
