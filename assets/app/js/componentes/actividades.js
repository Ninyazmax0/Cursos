// Las actividades para entender: Adivina, Ordena, Caza el error, Hazlo y el quiz.
// Cada una se monta en un contenedor y llama a `alLograr()` cuando cuenta como hecha.
import { esc, $, $$, aviso } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { bloqueCodigo, resaltar } from './resaltar.js';
import { crearEditor } from './editor.js';
import { montarRayos, admiteRayos, primerSelect, cajaError, tablaHtml } from './rayosx.js';
import { ejecutar, preparar } from '../ejecutores/index.js';
import { explicarFallo } from './lectura.js';
import { montarEscenario, tarjetaLlevar } from './escenario.js';
import { ejecutarSql, nuevaBase } from '../ejecutores/sql.js';
import { destello, temblor } from '../animar.js';

const EJECUTABLES = new Set(['python', 'js', 'ruby', 'sql']);
const NO_AQUI = /\binput\s*\(|\bgets\b|\bfetch\s*\(|document\.|window\.|alert\s*\(|prompt\s*\(|setTimeout|setInterval|require\b|^\s*import\s+(?!math|random|json|re\b|datetime|collections|itertools|functools|pathlib|statistics|string|csv|os\b)|signIn|getAuth|firestore|collection\(/m;
const IMPRIME = { python: /\bprint\s*\(/, js: /console\.log/, ruby: /\b(puts|print|p)\b/ };
const CAMBIA_SOLO = /\brandom\b|\brand\b|Math\.random|\.now\b|\.today\(|Date\(\)|time\.time\(|object_id/;

// ---------- que se puede hacer con un nivel ----------
export function muestras(nivel) {
  return nivel.fichas
    .filter((f) => f.codigo && EJECUTABLES.has(f.lenguaje))
    .map((f) => {
      const codigo = f.lenguaje === 'sql' ? primerSelect(f.codigo) : f.codigo.replace(/\s+$/, '');
      return { codigo, lenguaje: f.lenguaje, titulo: f.titulo };
    })
    .filter((m) => m.codigo && (m.lenguaje === 'sql' || (!NO_AQUI.test(m.codigo) && !CAMBIA_SOLO.test(m.codigo) && IMPRIME[m.lenguaje].test(m.codigo) && m.codigo.split('\n').length <= 26)));
}

// Para adivinar hace falta un resultado fijo, corto y que no dependa de la máquina.
const sePuedeAdivinar = (r, lenguaje) => !r.error && (lenguaje === 'sql' || (r.texto !== '' && r.texto.split('\n').length <= 12 && !/0x[0-9a-f]{6,}|#<\w/.test(r.texto)));

export async function muestraPredecible(nivel) {
  for (const m of muestras(nivel)) {
    const real = await salidaDe(m.codigo, m.lenguaje);
    if (sePuedeAdivinar(real, m.lenguaje)) return { m, real };
  }
  return null;
}

const lineasUtiles = (codigo) => codigo.split('\n').filter((l) => l.trim() && !/^\s*(#|\/\/|--)/.test(l));

function paraOrdenar(nivel) {
  return nivel.fichas
    .filter((f) => f.codigo && ['python', 'js', 'ruby', 'sql', 'html', 'css'].includes(f.lenguaje))
    .map((f) => ({ lenguaje: f.lenguaje, lineas: lineasUtiles(f.lenguaje === 'sql' ? primerSelect(f.codigo).replace(/\s+(FROM|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT)\b/gi, '\n$1') : f.codigo) }))
    .find((m) => m.lineas.length >= 3 && m.lineas.length <= 9 && new Set(m.lineas).size >= 3) || null;
}

const MUTACIONES = [
  [/<=/, '<'], [/>=/, '>'], [/(?<![<=\-])<(?![=<])/, '<='], [/(?<![>=\-])>(?![=>])/, '>='], [/\+=/, '='], [/==(?!=)/, '!='], [/===/, '!=='],
  [/range\(len\((\w+)\)\)/, 'range(len($1) - 1)'], [/range\(1,\s*/, 'range(0, '], [/\b(total|suma|contador)\s*=\s*0\b/, '$1 = 1'],
  [/ \+ (?=[\w(])/, ' - '], [/ \* (?=[\w(])/, ' + '], [/\[0\]/, '[1]'],
  [/\bASC\b/i, 'DESC'], [/\bDESC\b/i, 'ASC'], [/ AND /i, ' OR '], [/ OR /i, ' AND '], [/(LIMIT\s+)(\d+)/i, (m, a, n) => a + (Number(n) + 1)]
];

const enTexto = (linea, pos) => {
  const antes = linea.slice(0, pos);
  return /(#|\/\/|--)/.test(antes.replace(/"[^"]*"|'[^']*'/g, '')) || (antes.split('"').length % 2 === 0) || (antes.split("'").length % 2 === 0);
};

export function mutantes(codigo) {
  const lineas = codigo.split('\n');
  const out = [];
  lineas.forEach((linea, i) => {
    for (const [re, por] of MUTACIONES) {
      const m = re.exec(linea);
      if (!m || enTexto(linea, m.index)) continue;
      const copia = [...lineas];
      copia[i] = linea.replace(re, por);
      if (copia[i] !== linea) out.push({ codigo: copia.join('\n'), linea: i + 1 });
    }
  });
  return out;
}

export function pasosDeNivel(nivel) {
  const pasos = ['aprende'];
  const m = muestras(nivel);
  if (m.length && !nivel.sinAdivina) pasos.push('adivina');
  if (paraOrdenar(nivel)) pasos.push('ordena');
  if (nivel.caza || m.some((x) => mutantes(x.codigo).length)) pasos.push('caza');
  if (nivel.reto) pasos.push('hazlo');
  if (nivel.quiz.length) pasos.push('quiz');
  return pasos;
}

// ---------- ejecutar y obtener texto comparable ----------
async function salidaDe(codigo, lenguaje) {
  if (lenguaje === 'sql') {
    const r = await ejecutarSql(codigo);
    if (r.error) return { texto: '', error: r.error };
    const t = r.tablas[r.tablas.length - 1] || { columnas: [], filas: [] };
    return { texto: JSON.stringify(t), tabla: t, error: null };
  }
  const r = await ejecutar(lenguaje, codigo);
  return { texto: r.salida.replace(/\s+$/, ''), error: r.error };
}

const normal = (s) => String(s).replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
const cargando = (texto) => `<div class="cargando" role="status">${chai('pensando')}<span>${esc(texto)}</span></div>`;
const falloRed = (el, e) => { el.innerHTML = `<div class="vacio">${chai('triste')}<p>${esc(e.message)}</p></div>`; };

// ---------- Adivina ----------
export function adivina(el, nivel, { alLograr }) {
  let limpiar = null;
  el.innerHTML = cargando('Preparando el ejemplo…');
  muestraPredecible(nivel).then((elegida) => {
    if (!el.isConnected) return;
    if (!elegida) {
      el.innerHTML = `<div class="vacio">${chai('pensando')}<p>Los ejemplos de este nivel no se dejan adivinar. Míralos en las fichas o pásalos por Rayos X: paso superado.</p></div>`;
      alLograr();
      return;
    }
    const { m, real } = elegida;
    const sql = m.lenguaje === 'sql';
    el.innerHTML = `<div class="actividad-cabeza"><h3>Adivina antes de ejecutar</h3><p>Leer código es predecirlo. ${sql ? '¿Cuántas filas va a devolver esta consulta?' : '¿Qué va a aparecer en pantalla?'} No pasa nada si fallas.</p></div>
      ${bloqueCodigo(m.codigo, m.lenguaje)}
      ${sql ? '<details class="plegable"><summary>Ver los datos de práctica</summary><div class="muestra-bd"></div></details>' : ''}
      <form class="pila">
        <label class="campo"><span>Tu predicción</span>${sql ? '<input class="entrada mono" type="number" min="0" required style="max-width:180px">' : '<textarea class="entrada mono" rows="3" required placeholder="Una línea por cada cosa que se imprima"></textarea>'}</label>
        <div><button class="boton principal">${icono('ojo')} Revelar</button></div>
      </form>
      <div class="resultado"></div>`;
    if (sql) pintarBase($('.muestra-bd', el));
    $('form', el).onsubmit = (e) => {
      e.preventDefault();
      const dicho = $('form .entrada', el).value;
      const bien = sql ? Number(dicho) === (real.tabla?.filas.length ?? 0) : real.error ? /error/i.test(dicho) : normal(dicho) === normal(real.texto);
      const res = $('.resultado', el);
      res.innerHTML = `<div class="nota ${bien ? 'bien' : 'ojo'}"><p><b>${bien ? '¡Exacto! Lo leíste como lo lee la máquina.' : 'No coincide, y eso es lo interesante: mira dónde se separan tu idea y el programa.'}</b></p></div>
        ${sql ? `<p class="chico tenue">Devolvió ${real.tabla?.filas.length ?? 0} filas:</p>${real.tabla ? tablaHtml(real.tabla) : cajaError(real.error)}` : `<div class="dos-salidas"><div><h4>Dijiste</h4><pre class="consola">${esc(dicho)}</pre></div><div><h4>Salió</h4><pre class="consola">${esc(real.texto || (real.error ? '' : '(nada)'))}</pre></div></div>${real.error ? cajaError(real.error) : ''}`}
        ${admiteRayos(m.lenguaje, m.codigo) ? `<div><button type="button" class="boton" data-rayos>${icono('rayo')} Verlo paso a paso</button></div><div class="zona-rayos"></div>` : ''}`;
      const b = $('[data-rayos]', res);
      if (b) b.onclick = () => { b.remove(); limpiar = montarRayos($('.zona-rayos', res), m); };
      alLograr();
    };
  }).catch((e) => falloRed(el, e));
  return () => limpiar?.();
}

async function pintarBase(donde) {
  try {
    const db = await nuevaBase();
    const nombres = db.exec("SELECT name FROM sqlite_master WHERE type='table'")[0].values.map((v) => v[0]);
    donde.innerHTML = nombres.map((n) => {
      const r = db.exec(`SELECT * FROM ${n} LIMIT 20`)[0];
      return `<h4 class="mono">${esc(n)}</h4>${tablaHtml({ columnas: r.columns, filas: r.values })}`;
    }).join('');
    db.close();
  } catch (e) { donde.textContent = e.message; }
}
export { pintarBase };

// ---------- Ordena ----------
// En CSS el orden de las propiedades dentro de una regla no cambia nada.
const cssSinOrden = (t) => t.split('}').map((bloque) => {
  const [regla, cuerpo] = bloque.split('{');
  return cuerpo === undefined ? regla.trim() : `${regla.trim()}{${cuerpo.split(';').map((x) => x.trim()).filter(Boolean).sort().join(';')}}`;
}).join('|');

// Hay programas que admiten varios órdenes: si hace lo mismo, está bien ordenado.
async function hacenLoMismo(original, mio, lenguaje) {
  if (lenguaje === 'css') return cssSinOrden(mio) === cssSinOrden(original);
  if (!EJECUTABLES.has(lenguaje)) return false;
  try {
    const a = await salidaDe(original, lenguaje);
    if (a.error || !a.texto) return false;
    const b = await salidaDe(mio, lenguaje);
    return !b.error && b.texto === a.texto;
  } catch { return false; }
}

export function ordena(el, nivel, { alLograr }) {
  const m = paraOrdenar(nivel);
  const correcto = m.lineas;
  let orden = correcto.map((texto, i) => ({ texto, i }));
  let intento = 0;
  do {
    orden = [...orden].sort(() => Math.random() - 0.5);
  } while (orden.every((o, i) => o.texto === correcto[i]) && ++intento < 20);

  el.innerHTML = `<div class="actividad-cabeza"><h3>Ordena el programa</h3><p>Estas líneas se desordenaron. Arrástralas (o usa las flechas) hasta que tengan sentido.</p></div>
    <ol class="ordenar"></ol>
    <div class="fila"><button type="button" class="boton principal" data-ver>${icono('ok')} Comprobar</button></div>
    <div class="resultado" aria-live="polite"></div>`;
  const lista = $('.ordenar', el);
  let arrastrada = null;

  function pintar(marcas = []) {
    lista.innerHTML = orden.map((o, k) => `<li draggable="true" data-k="${k}" class="${marcas[k] || ''}">
      <code class="codigo-linea">${resaltar(o.texto, m.lenguaje)}</code>
      <span class="flechas"><button type="button" class="boton plano icono mini" data-mueve="-1" aria-label="Subir línea" ${k === 0 ? 'disabled' : ''}>${icono('subir')}</button><button type="button" class="boton plano icono mini" data-mueve="1" aria-label="Bajar línea" ${k === orden.length - 1 ? 'disabled' : ''}>${icono('bajar')}</button></span></li>`).join('');
  }
  const mover = (de, a) => {
    if (a < 0 || a >= orden.length || de === a) return;
    const [x] = orden.splice(de, 1);
    orden.splice(a, 0, x);
    pintar();
  };
  lista.onclick = (e) => {
    const b = e.target.closest('[data-mueve]');
    if (b) {
      const k = Number(b.closest('li').dataset.k), a = k + Number(b.dataset.mueve);
      mover(k, a);
      lista.children[a]?.querySelector(`[data-mueve="${b.dataset.mueve}"]`)?.focus();
    }
  };
  lista.ondragstart = (e) => { arrastrada = Number(e.target.closest('li')?.dataset.k); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); };
  lista.ondragover = (e) => { e.preventDefault(); };
  lista.ondrop = (e) => { e.preventDefault(); const li = e.target.closest('li'); if (li && arrastrada !== null) mover(arrastrada, Number(li.dataset.k)); arrastrada = null; };

  const boton = $('[data-ver]', el);
  boton.onclick = async () => {
    let marcas = orden.map((o, k) => (o.texto === correcto[k] ? 'buena' : 'mala'));
    let bien = marcas.every((x) => x === 'buena'), otro = false;
    if (!bien) {
      boton.disabled = true;
      $('.resultado', el).innerHTML = cargando('Probando tu orden…');
      otro = await hacenLoMismo(correcto.join('\n'), orden.map((o) => o.texto).join('\n'), m.lenguaje);
      boton.disabled = false;
      if (!el.isConnected) return;
      if (otro) { bien = true; marcas = marcas.map(() => 'buena'); }
    }
    pintar(marcas);
    $('.resultado', el).innerHTML = bien
      ? `<div class="nota bien"><p><b>Ordenado.</b> ${otro ? 'No es el orden del ejemplo, pero hace exactamente lo mismo: algunas líneas no dependen entre sí.' : 'Fíjate en qué línea depende de cuál: eso es el flujo del programa.'}</p></div>`
      : `<div class="nota ojo"><p>Las líneas en rojo no están en su sitio. Pregúntate: ¿qué tiene que existir antes de usarse?</p></div>`;
    if (bien) alLograr();
    else lista.classList.add('temblar');
    setTimeout(() => lista.classList.remove('temblar'), 600);
  };
  pintar();
}

// ---------- Caza el error ----------
export function caza(el, nivel, { alLograr }) {
  el.innerHTML = cargando('La IA está escribiendo…');
  let vigente = true;

  (async () => {
    let caso = nivel.caza;
    if (!caso) {
      for (const m of muestras(nivel)) {
        const bueno = await salidaDe(m.codigo, m.lenguaje);
        if (bueno.error || !bueno.texto) continue;
        for (const mut of mutantes(m.codigo).sort(() => Math.random() - 0.5).slice(0, 6)) {
          const malo = await salidaDe(mut.codigo, m.lenguaje);
          if (malo.error?.nombre === 'SyntaxError') continue;
          if (malo.texto !== bueno.texto || malo.error) {
            caso = { codigo: mut.codigo, linea: mut.linea, lenguaje: m.lenguaje, bueno, malo, original: m.codigo.split('\n')[mut.linea - 1] };
            break;
          }
        }
        if (caso) break;
      }
    }
    // No se mira si ya está en la página: al entrar directo, la vista se pone un instante después.
    if (!vigente) return;
    if (!caso) {
      el.innerHTML = `<div class="vacio">${chai('contento')}<p>Esta vez la IA no logró equivocarse. Paso superado.</p></div>`;
      alLograr();
      return;
    }
    const ver = (r) => (caso.lenguaje === 'sql' ? (r.tabla ? tablaHtml(r.tabla) : cajaError(r.error)) : `<pre class="consola">${esc(r.texto || '(nada)')}${r.error ? esc('\n' + r.error.nombre + ': ' + r.error.mensaje) : ''}</pre>`);
    el.innerHTML = `<div class="actividad-cabeza"><h3>Caza el error de la IA</h3><p>El código parece correcto. Una línea no lo es. Tócala.</p></div>
      ${caso.pedido ? `<div class="pedido">${icono('mensaje')}<div><small>Tú pediste</small><p>${esc(caso.pedido)}</p></div></div>` : `<div class="dos-salidas"><div><h4>Tenía que salir</h4>${ver(caso.bueno)}</div><div><h4>Pero sale</h4>${ver(caso.malo)}</div></div>`}
      <div class="pedido ia">${icono('robot')}<div><small>La IA respondió</small>${bloqueCodigo(caso.codigo, caso.lenguaje, { pulsable: true })}</div></div>
      <div class="resultado" aria-live="polite"></div>`;
    let fallos = 0, resuelto = false;
    $('.pedido.ia .codigo', el).onclick = (e) => {
      const b = e.target.closest('.ln');
      if (!b || resuelto) return;
      const n = Number(b.dataset.linea);
      const res = $('.resultado', el);
      if (n === caso.linea) {
        resuelto = true;
        b.classList.add('buena');
        res.innerHTML = `<div class="nota bien"><p><b>La cazaste, línea ${n}.</b></p><p>${esc(caso.explica || 'Debía decir:')}</p>${caso.original ? `<pre class="consola">${esc(caso.original.trim())}</pre>` : ''}</div>`;
        alLograr();
      } else {
        b.classList.add('mala');
        fallos++;
        res.innerHTML = `<div class="nota ojo"><p>La línea ${n} hace lo que debe. ${fallos >= 2 ? `Pista: mira ${caso.linea > n ? 'más abajo' : 'más arriba'}, y fíjate en los bordes.` : 'Sigue buscando.'}</p></div>`;
      }
    };
  })().catch((e) => vigente && falloRed(el, e));

  return () => { vigente = false; };
}

// ---------- Hazlo ----------
export function hazlo(el, nivel, { alLograr }) {
  const reto = nivel.reto;
  const lenguaje = reto.lenguaje || (nivel.curso === 'python' || reto.testCode ? 'python' : 'js');
  const examen = nivel.examen;
  const enunciado = reto.prompt || reto.enunciado || '';
  const inicio = reto.starter ?? reto.inicio ?? '';
  const pistas = reto.hints || reto.pistas || [];
  const llave = `sc418:reto:${nivel.curso}:${nivel.ruta || nivel.idx}`;
  let usadas = 0, limpiarRayos = null, oyente = null;

  el.innerHTML = `<div class="actividad-cabeza"><h3>${esc(reto.title || reto.titulo)}</h3>
      ${examen ? `<div class="nota info"><p>${esc(examen.scenario)}</p></div><h4>Criterios</h4><ul>${(examen.criteria || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>${examen.restrictions?.length ? `<h4>Restricciones</h4><ul>${[].concat(examen.restrictions).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}` : `<p>${esc(enunciado)}</p>`}
    </div>
    ${nivel.escena ? '<div class="zona-escenario"></div>' : ''}
    <div class="taller-reto"><div class="zona-editor"></div></div>
    <div class="fila">
      <button type="button" class="boton principal" data-comprobar>${icono('ok')} Comprobar <kbd>Ctrl ↵</kbd></button>
      ${lenguaje === 'html' ? '' : lenguaje === 'sql' ? '' : `<button type="button" class="boton" data-ejecutar>${icono('play')} Solo ejecutar</button><button type="button" class="boton" data-rayos>${icono('rayo')} Rayos X</button>`}
      ${pistas.length && !examen ? `<button type="button" class="boton plano" data-pista>${icono('pista')} Pista</button>` : ''}
      <button type="button" class="boton plano" data-reset>${icono('reiniciar')} Empezar de nuevo</button>
    </div>
    <div class="pistas"></div>
    ${lenguaje === 'html' ? '<div><h4>Vista previa</h4><iframe class="vista-previa" sandbox="allow-scripts" title="Vista previa de tu página"></iframe></div>' : ''}
    ${lenguaje === 'sql' ? '<details class="plegable"><summary>Ver las tablas de práctica</summary><div class="muestra-bd"></div></details>' : ''}
    <div class="resultado" aria-live="polite"></div>
    <div class="zona-llevar"></div>`;

  let guardado = null;
  try { guardado = localStorage.getItem(llave); } catch { /* sin almacenamiento */ }
  const editor = crearEditor($('.zona-editor', el), {
    valor: guardado ?? inicio, lenguaje, alto: Math.min(460, Math.max(220, (guardado ?? inicio).split('\n').length * 24 + 70)),
    alEjecutar: () => comprobar(),
    alCambiar: (v) => { try { localStorage.setItem(llave, v); } catch { /* lleno */ } previa(); }
  });
  const resultado = $('.resultado', el);
  if (nivel.escena) montarEscenario($('.zona-escenario', el), nivel.escena, editor);
  if (lenguaje === 'python' || lenguaje === 'ruby') preparar(lenguaje);
  if (lenguaje === 'sql') pintarBase($('.muestra-bd', el));

  const marco = $('.vista-previa', el);
  let espera = 0, limite = 0, revisando = false;
  const documento = (codigo, extra = '') => (/class="[^"]*\b(bg-|text-|p-\d|grid|flex|rounded)/.test(codigo) && !/<style/.test(codigo) ? '<script src="https://cdn.tailwindcss.com/3.4.17"></' + 'script>' : '') + '<meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;background:#fff;color:#111;padding:12px;margin:0}</style>' + codigo + extra;
  function previa() {
    if (!marco) return;
    clearTimeout(espera);
    espera = setTimeout(() => { if (!revisando) marco.srcdoc = documento(editor.valor); }, 350);
  }
  if (marco) previa();

  function mostrarPruebas(pruebas, salida, error) {
    const bien = !error && pruebas.length > 0 && pruebas.every((p) => p.ok);
    resultado.innerHTML = `${error ? cajaError(error) : ''}
      ${salida ? `<div><h4>Pantalla</h4><pre class="consola">${esc(salida)}</pre></div>` : ''}
      ${pruebas.length ? `<ul class="pruebas">${pruebas.map((p) => `<li class="${p.ok ? 'ok' : 'no'}">${icono(p.ok ? 'ok' : 'cerrar')}<div><b>${esc(p.label)}</b>${!p.ok && p.detail ? `<span>${esc(p.detail)}</span>` : ''}</div></li>`).join('')}</ul>` : ''}
      ${bien ? `<div class="nota bien celebrar">${chai('contento')}<p><b>Todas las pruebas pasan.</b> Ahora lo difícil: ¿podrías explicarle a alguien por qué funciona?</p></div>` : ''}`;
    if (bien) {
      alLograr();
      if (nivel.llevar) tarjetaLlevar($('.zona-llevar', el), nivel.llevar, editor.valor);
    } else if (error || pruebas.some((p) => !p.ok)) resultado.classList.add('temblar');
    setTimeout(() => resultado.classList.remove('temblar'), 600);
  }

  function comprobarHtml() {
    const id = 'c' + Date.now();
    const criterios = JSON.stringify(reto.criterios).replace(/</g, '\\u003c');
    const probador = `<script>window.addEventListener('load',function(){setTimeout(function(){var d=document;var r=${criterios}.map(function(c){try{return{label:c[0],ok:!!eval(c[1])}}catch(e){return{label:c[0],ok:false}}});parent.postMessage({sc418:'${id}',pruebas:r},'*')},500)})</` + 'script>';
    window.removeEventListener('message', oyente);
    // Mientras se revisa, la vista previa no puede recargar la página: se llevaría las pruebas.
    clearTimeout(espera);
    clearTimeout(limite);
    revisando = true;
    const acabar = () => { revisando = false; clearTimeout(limite); window.removeEventListener('message', oyente); };
    oyente = (e) => {
      if (e.source !== marco.contentWindow || e.data?.sc418 !== id) return;
      acabar();
      mostrarPruebas(e.data.pruebas, '', null);
    };
    window.addEventListener('message', oyente);
    limite = setTimeout(() => {
      acabar();
      mostrarPruebas([], '', { nombre: 'La página no respondió', mensaje: 'Tardó demasiado en cargar.', explicacion: 'Revisa que no haya un bucle sin fin ni una etiqueta <script> sin cerrar.' });
    }, 8000);
    marco.srcdoc = documento(editor.valor, probador);
  }

  async function comprobarSql() {
    const propia = await nuevaBase();
    const referencia = await nuevaBase();
    try {
      const mio = await ejecutarSql(editor.valor, propia);
      if (mio.error) return mostrarPruebas([], '', mio.error);
      const pruebas = [];
      const sinComentarios = editor.valor.replace(/--[^\n]*/g, '').toLowerCase();
      for (const palabra of reto.exige || []) pruebas.push({ label: `Usa ${palabra.toUpperCase()}`, ok: sinComentarios.includes(palabra) });
      let esperado, obtenido;
      if (reto.modifica) {
        referencia.run(reto.modifica);
        esperado = referencia.exec(reto.solucion)[0] || { columns: [], values: [] };
        try { obtenido = propia.exec(reto.solucion)[0] || { columns: [], values: [] }; } catch { obtenido = { columns: [], values: [] }; }
        pruebas.push({ label: 'La base quedó como se pedía', ok: JSON.stringify(esperado.values) === JSON.stringify(obtenido.values), detail: 'Revisa qué filas cambiaste y con qué valores.' });
      } else {
        esperado = referencia.exec(reto.solucion)[0] || { columns: [], values: [] };
        const t = mio.tablas[mio.tablas.length - 1] || { columnas: [], filas: [] };
        const ordenado = /order by/i.test(reto.solucion);
        const clave = (filas) => JSON.stringify(ordenado ? filas : [...filas].map((f) => JSON.stringify(f)).sort());
        pruebas.push({ label: `Devuelve ${esperado.columns.length} columnas`, ok: t.columnas.length === esperado.columns.length, detail: `Devolviste ${t.columnas.length}.` });
        pruebas.push({ label: `Devuelve ${esperado.values.length} filas`, ok: t.filas.length === esperado.values.length, detail: `Devolviste ${t.filas.length}.` });
        pruebas.push({ label: ordenado ? 'Con los datos correctos y en orden' : 'Con los datos correctos', ok: clave(t.filas) === clave(esperado.values), detail: 'Los valores no coinciden.' });
      }
      mostrarPruebas(pruebas, '', null);
      const ultima = mio.tablas[mio.tablas.length - 1];
      if (ultima) resultado.insertAdjacentHTML('afterbegin', `<h4>Tu resultado</h4>${tablaHtml(ultima)}`);
      else resultado.insertAdjacentHTML('afterbegin', `<p class="chico tenue">Filas cambiadas: ${mio.cambiadas}</p>`);
    } finally { propia.close(); referencia.close(); }
  }

  let ocupado = false;
  async function comprobar(soloEjecutar = false) {
    if (ocupado) return;
    ocupado = true;
    limpiarRayos?.();
    resultado.innerHTML = cargando(lenguaje === 'ruby' ? 'Ejecutando Ruby (la primera vez tarda)…' : 'Ejecutando…');
    try {
      if (lenguaje === 'html') { resultado.innerHTML = cargando('Revisando la página…'); comprobarHtml(); }
      else if (lenguaje === 'sql') await comprobarSql();
      else {
        const opciones = soloEjecutar ? {} : lenguaje === 'python'
          ? { pruebas: reto.testCode || '', preparacion: reto.setupCode || '', limpieza: reto.cleanupCode || '' }
          : { pruebas: reto.pruebas || '' };
        const r = await ejecutar(lenguaje, editor.valor, opciones);
        editor.marcar(r.error?.linea ? { [r.error.linea]: 'mala' } : {});
        mostrarPruebas(r.pruebas || [], r.salida || (soloEjecutar && !r.error ? '(el programa no imprimió nada)' : ''), r.error);
        // Si algo falló en Python, Lumen intenta explicar qué (y se calla si no lo sabe).
        if (lenguaje === 'python' && (r.error || r.pruebas?.some((p) => !p.ok))) {
          explicarFallo(resultado, { codigo: editor.valor, resultado: r, editor, ...opciones });
        }
      }
    } catch (e) {
      resultado.innerHTML = cajaError({ nombre: 'No se pudo ejecutar', mensaje: e.message, explicacion: 'Revisa tu conexión e inténtalo otra vez.' });
    } finally { ocupado = false; }
  }

  $('[data-comprobar]', el).onclick = () => comprobar();
  const b = $('[data-ejecutar]', el);
  if (b) b.onclick = () => comprobar(true);
  const r = $('[data-rayos]', el);
  if (r) r.onclick = () => { limpiarRayos?.(); limpiarRayos = montarRayos(resultado, { codigo: editor.valor, lenguaje }); resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
  const p = $('[data-pista]', el);
  if (p) p.onclick = () => {
    if (usadas >= pistas.length) return;
    $('.pistas', el).insertAdjacentHTML('beforeend', `<div class="nota info"><p>${esc(pistas[usadas++])}</p></div>`);
    if (usadas >= pistas.length) p.disabled = true;
  };
  $('[data-reset]', el).onclick = () => {
    editor.valor = inicio;
    try { localStorage.removeItem(llave); } catch { /* nada */ }
    resultado.innerHTML = '';
    previa();
  };

  return () => { limpiarRayos?.(); window.removeEventListener('message', oyente); clearTimeout(espera); clearTimeout(limite); };
}

// ---------- Quiz ----------
const barajar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
// Si la correcta es la unica mas larga, se puede adivinar sin saber: se usan menos esas.
const delatora = (q) => q.opciones.every((o) => o === q.respuesta || o.length < q.respuesta.length);

export function quiz(el, nivel, { alTerminar }) {
  const cuantas = Math.min(nivel.quiz.length, 7);
  let preguntas, i, aciertos, falladas;

  function empezar() {
    const limpias = barajar(nivel.quiz.filter((q) => !delatora(q))), otras = barajar(nivel.quiz.filter(delatora));
    preguntas = barajar([...limpias, ...otras].slice(0, cuantas));
    i = 0; aciertos = 0; falladas = [];
    pintar();
  }

  function pintar() {
    const q = preguntas[i];
    el.innerHTML = `<div class="actividad-cabeza"><div class="fila"><h3 class="crece">Demuestra lo que entendiste</h3><span class="ficha mono">${i + 1} / ${preguntas.length}</span></div><div class="barra"><i style="width:${(i / preguntas.length) * 100}%"></i></div></div>
      <p class="pregunta">${esc(q.pregunta)}</p>
      <div class="opciones">${barajar(q.opciones).map((o, k) => `<button type="button" class="opcion" data-v="${esc(o)}"><span class="letra">${'ABCDE'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
      <div class="resultado" aria-live="polite"></div>`;
    $('.opciones', el).onclick = (e) => {
      const b = e.target.closest('.opcion');
      if (!b || b.disabled) return;
      const bien = b.dataset.v === q.respuesta;
      $$('.opcion', el).forEach((o) => {
        o.disabled = true;
        if (o.dataset.v === q.respuesta) o.classList.add('buena');
      });
      if (bien) { aciertos++; destello(b, 14); } else { b.classList.add('mala'); falladas.push(q); temblor($('.pregunta', el)); }
      $('.resultado', el).innerHTML = `<div class="fila"><span class="ficha ${bien ? 'verde' : 'rojo'}">${bien ? 'Correcto' : 'No era esa'}</span><button type="button" class="boton principal" data-sigue>${i + 1 < preguntas.length ? 'Siguiente' : 'Ver resultado'} ${icono('siguiente')}</button></div>`;
      const s = $('[data-sigue]', el);
      s.focus();
      s.onclick = () => { if (++i < preguntas.length) pintar(); else terminar(); };
    };
  }

  async function terminar() {
    el.innerHTML = cargando('Guardando tu resultado…');
    let r;
    try { r = await alTerminar(aciertos, preguntas.length); }
    catch (e) { aviso('No se pudo guardar', e.message, 'error'); r = { aprobado: false, encendido: false }; }
    const paso = aciertos >= Math.ceil(preguntas.length * 0.7);
    el.innerHTML = `<div class="final">${chai(paso ? 'contento' : 'triste')}
      <h3>${aciertos} de ${preguntas.length}</h3>
      <p>${!paso ? `Hacen falta ${Math.ceil(preguntas.length * 0.7)}. Repasa las fichas y vuelve: no hay límite de intentos.` : r.encendido ? 'La linterna de este nivel está encendida.' : 'Aprobado. Para encender la linterna completa además Adivina, Caza el error o Hazlo.'}</p>
      ${falladas.length ? `<details class="plegable"><summary>Repasar ${falladas.length} que fallaste</summary>${falladas.map((q) => `<p><b>${esc(q.pregunta)}</b><br>${esc(q.respuesta)}</p>`).join('')}</details>` : ''}
      <div class="fila" style="justify-content:center"><button type="button" class="boton" data-otra>${icono('reiniciar')} Otra vez</button><span class="extra"></span></div></div>`;
    $('[data-otra]', el).onclick = empezar;
    r.alPintar?.($('.final .extra', el));
  }
  empezar();
}
