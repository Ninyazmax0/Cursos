// La Lupa: pega el codigo que te dio una IA (o quien sea) y entiendelo antes de usarlo.
import { esc, $, limpiarHtml, aviso } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { resaltar, lineasResaltadas } from '../componentes/resaltar.js';
import { crearEditor } from '../componentes/editor.js';
import { analizar, detectar, palabrasDe } from '../componentes/lupa.js';

const NOMBRES = { python: 'Python', js: 'JavaScript', ruby: 'Ruby', sql: 'SQL', html: 'HTML', css: 'CSS', terminal: 'Terminal' };
const EJEMPLO = 'import sqlite3\n\nAPI_KEY = "clave-de-ejemplo-123456"\n\ndef buscar_usuario(nombre):\n    conexion = sqlite3.connect("tienda.db")\n    consulta = "SELECT * FROM usuarios WHERE nombre = \'" + nombre + "\'"\n    try:\n        filas = conexion.execute(consulta).fetchall()\n        return filas[0]\n    except:\n        pass';

export async function montar(el, ctx) {
  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera"><h1>La Lupa</h1><p>¿Te dieron código y no estás seguro de qué hace? Pégalo aquí antes de usarlo. Se revisa en tu navegador: no se envía a ningún sitio.</p></header>
    <div class="hoja pila">
      <div class="fila"><label class="fila sin-salto"><span class="chico tenue">Lenguaje</span><select class="entrada" id="lenguaje" style="max-width:190px"><option value="">Detectar</option>${Object.entries(NOMBRES).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
        <button type="button" class="boton mini plano" id="ejemplo">Probar con un ejemplo</button></div>
      <div id="zona"></div>
      <div><button type="button" class="boton principal grande" id="mirar">${icono('lupa')} Explicar este código</button></div>
    </div>
    <div id="informe" class="pila-grande" aria-live="polite"><div class="vacio">${chai('feliz')}<p>Te cuento qué hace cada línea, qué puede salir mal y qué deberías poder contestar antes de confiar en él.</p></div></div>
  </div>`;

  const informe = $('#informe', el);
  const editor = crearEditor($('#zona', el), { valor: '', lenguaje: 'js', alto: 260, alEjecutar: () => mirar(), etiqueta: 'Código que quieres entender', alCambiar: (v) => { editor.lenguaje = $('#lenguaje', el).value || detectar(v); } });

  async function mirar() {
    const codigo = editor.valor.replace(/\s+$/, '');
    if (!codigo) return aviso('Pega algo primero', '', 'error');
    if (codigo.split('\n').length > 300) return aviso('Es mucho de una vez', 'Pega hasta 300 líneas: por partes se entiende mejor.', 'error');
    const r = analizar(codigo, $('#lenguaje', el).value || detectar(codigo));
    editor.lenguaje = r.lenguaje;
    editor.marcar(Object.fromEntries(r.riesgos.filter((x) => x.nivel === 'alto').map((x) => [x.linea, 'mala'])));
    const colores = lineasResaltadas(codigo, r.lenguaje);
    const conRiesgo = new Map();
    r.riesgos.forEach((x) => { if (!conRiesgo.has(x.linea)) conRiesgo.set(x.linea, x.nivel); });
    const explicadas = r.lineas.filter((l) => l.explica).length;
    const conTexto = r.lineas.filter((l) => l.texto.trim()).length;
    const puedeRayos = ['python', 'js', 'ruby', 'sql'].includes(r.lenguaje);

    informe.innerHTML = `
      <section class="hoja ${r.riesgos.some((x) => x.nivel === 'alto') ? 'con-riesgo' : ''}">
        <div class="titulo-seccion"><h2>Antes de usarlo</h2><span class="al-final ficha azul">${NOMBRES[r.lenguaje]}</span></div>
        ${r.riesgos.length ? `<ul class="riesgos">${r.riesgos.map((x) => `<li class="${x.nivel}">${icono('alerta')}<div><b>Línea ${x.linea}</b><span>${esc(x.texto)}</span></div></li>`).join('')}</ul>`
          : '<div class="nota bien"><p>No vi señales de peligro conocidas. Eso no significa que sea correcto: la Lupa no sabe qué querías que hiciera.</p></div>'}
      </section>
      <section class="hoja">
        <div class="titulo-seccion"><h2>Línea por línea</h2><span class="al-final chico tenue">${explicadas} de ${conTexto} explicadas</span></div>
        <ol class="lupa-lineas">${r.lineas.map((l, i) => l.texto.trim() ? `<li class="${conRiesgo.get(l.n) || ''}"><span class="mono n">${l.n}</span><code class="codigo-linea">${colores[i] || ''}</code><p>${l.explica ? esc(l.explica) : '<span class="tenue">No tengo una explicación para esta. ¿Puedes dártela tú?</span>'}</p></li>` : '').join('')}</ol>
        ${puedeRayos ? `<div class="fila" style="margin-top:14px"><button type="button" class="boton principal" id="a-rayos">${icono('rayo')} Verlo ejecutarse en Rayos X</button></div>` : ''}
      </section>
      <section class="dos">
        <div class="hoja"><div class="titulo-seccion"><h2>Deberías poder contestar</h2></div><ol class="preguntas-lupa">${r.preguntas.map((q) => `<li><label><input type="checkbox"> <span>${esc(q)}</span></label></li>`).join('')}</ol></div>
        <div class="hoja"><div class="titulo-seccion"><h2>Palabras que aparecen</h2></div><div id="palabras"><p class="tenue">Buscando en el diccionario…</p></div></div>
      </section>`;
    informe.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const b = $('#a-rayos', informe);
    if (b) b.onclick = () => {
      sessionStorage.setItem('sc418:llevar', JSON.stringify({ a: 'rayos', lenguaje: r.lenguaje, codigo }));
      ctx.ir('#/rayos');
    };
    const palabras = await palabrasDe(codigo, r.lenguaje);
    const caja = $('#palabras', informe);
    if (!caja) return;
    caja.innerHTML = palabras.length ? palabras.map((p) => `<details class="plegable"><summary><code>${esc(p.palabra)}</code> ${esc(p.title || '')}</summary><div class="prosa">${limpiarHtml(p.desc || '')}${p.example ? `<pre>${resaltar(p.example, r.lenguaje)}</pre>` : ''}</div></details>`).join('') : '<p class="tenue">Ninguna de este código está en el diccionario todavía.</p>';
  }

  // Codigo que llega desde el Taller.
  try {
    const traido = JSON.parse(sessionStorage.getItem('sc418:llevar'));
    if (traido?.a === 'lupa') {
      sessionStorage.removeItem('sc418:llevar');
      $('#lenguaje', el).value = NOMBRES[traido.lenguaje] ? traido.lenguaje : '';
      editor.lenguaje = traido.lenguaje;
      editor.valor = traido.codigo;
      setTimeout(mirar, 0);
    }
  } catch { /* nada que traer */ }

  $('#mirar', el).onclick = mirar;
  $('#ejemplo', el).onclick = () => { editor.valor = EJEMPLO; editor.lenguaje = 'python'; $('#lenguaje', el).value = ''; mirar(); };
  $('#lenguaje', el).onchange = (e) => { editor.lenguaje = e.target.value || detectar(editor.valor); };
}
