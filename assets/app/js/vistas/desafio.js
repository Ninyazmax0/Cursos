// Un desafio de la feria: cazar el error, completar el rompecabezas o predecir la salida.
import { esc, $, $$, aviso } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import DESAFIOS from '../../contenido/desafios.js';
import { datos } from '../datos/index.js';
import { yo, guardar, otorgar, MONEDAS } from '../dominio/juego.js';
import { bloqueCodigo, lineasResaltadas } from '../componentes/resaltar.js';
import { numeroDelDia } from '../componentes/mundo.js';
import { FERIAS, TIPOS } from './arcade.js';
import { fiesta } from '../animar.js';

function lenguajeDe(curso, codigo) {
  if (curso === 'python' || curso === 'ruby') return curso;
  if (curso === 'db') return 'sql';
  if (curso === 'intro') return 'texto';
  if (/^\s*</.test(codigo)) return 'html';
  return /^[^=]*\{\s*[\w-]+\s*:/m.test(codigo) && !/\b(const|let|function)\b/.test(codigo) ? 'css' : 'js';
}
const inline = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>');
const notaPorIntento = (n) => (n === 1 ? 10 : n === 2 ? 8 : n === 3 ? 6 : 3);

export async function montar(el, ctx) {
  const [curso, numero] = ctx.args;
  const lista = DESAFIOS[curso];
  const reto = lista?.find((r) => r.level === Number(numero));
  if (!reto) {
    el.innerHTML = `<div class="vacio">${chai('sorpresa')}<h2>Ese desafío no existe</h2><a class="boton" href="#/arcade">Volver a la feria</a></div>`;
    return;
  }
  const u = yo();
  const diario = ctx.consulta.get('diario') === '1';
  const marcaDia = `${u.id}:${numeroDelDia()}`;
  ctx.titulo(reto.title);
  let intentos = 0, resuelto = false;
  const eleccion = { linea: null, opcion: null, huecos: {}, huecoActivo: null };
  const siguiente = lista.find((r) => r.level === reto.level + 1);
  const anterior = lista.find((r) => r.level === reto.level - 1);

  el.innerHTML = `<div class="pila-grande desafio" style="--tono:var(${FERIAS[curso].color})">
    <header>
      <a class="boton mini plano" href="#/arcade">${icono('atras')} La feria</a>
      <p class="desafio-sub">${icono(TIPOS[reto.type][1])} ${TIPOS[reto.type][0]} · ${FERIAS[curso].nombre} ${reto.level}${diario ? ' · reto de hoy' : ''}</p>
      <h1>${esc(reto.title)}</h1>
      <p>${inline(reto.desc)}</p>
    </header>
    <div class="hoja pila">
      <div id="juego"></div>
      <div class="fila"><button type="button" class="boton principal grande" id="comprobar">${icono('ok')} Comprobar</button><span class="chico tenue" id="cuenta"></span></div>
      <div id="fallo" aria-live="polite"></div>
    </div>
    <nav class="leccion-pie">
      ${anterior ? `<a class="boton plano" href="#/desafio/${curso}/${anterior.level}">${icono('atras')} Anterior</a>` : '<span></span>'}
      ${siguiente ? `<a class="boton plano" href="#/desafio/${curso}/${siguiente.level}">Siguiente ${icono('siguiente')}</a>` : ''}
    </nav>
  </div>`;

  const juego = $('#juego', el);

  if (reto.type === 'bug_hunter') {
    const codigo = reto.codeLines.join('\n');
    juego.innerHTML = `<p class="chico tenue">Pulsa la línea que está mal.</p>${bloqueCodigo(codigo, lenguajeDe(curso, codigo), { pulsable: true })}`;
    juego.onclick = (e) => {
      const l = e.target.closest('.ln');
      if (!l || resuelto) return;
      eleccion.linea = Number(l.dataset.linea) - 1;
      $$('.ln', juego).forEach((x) => x.classList.toggle('marcada', x === l));
    };
  } else if (reto.type === 'output') {
    juego.innerHTML = `${bloqueCodigo(reto.code, lenguajeDe(curso, reto.code))}
      <p class="chico tenue" style="margin-top:14px">Sigue el código en la cabeza. ¿Qué sale?</p>
      <div class="opciones">${reto.options.map((o, i) => `<button type="button" class="opcion" data-o="${i}"><span class="letra">${'ABCDEF'[i]}</span><span class="mono">${esc(o)}</span></button>`).join('')}</div>`;
    juego.onclick = (e) => {
      const b = e.target.closest('[data-o]');
      if (!b || resuelto) return;
      eleccion.opcion = Number(b.dataset.o);
      $$('[data-o]', juego).forEach((x) => x.classList.toggle('elegida', x === b));
    };
  } else {
    const conMarcas = reto.template.replace(/\{h(\d+)\}/g, '__H$1__');
    const lineas = lineasResaltadas(conMarcas, lenguajeDe(curso, reto.template))
      .map((l, i) => `<div class="ln"><em>${i + 1}</em><span>${l.replace(/__H(\d+)__/g, '<button type="button" class="hueco" data-h="h$1">?</button>') || ' '}</span></div>`).join('');
    juego.innerHTML = `<div class="codigo"><pre>${lineas}</pre></div>
      <p class="chico tenue" style="margin-top:14px">Toca un hueco y luego la pieza que va ahí. Toca un hueco lleno para vaciarlo.</p>
      <div class="piezas">${reto.tools.map((t, i) => `<button type="button" class="pieza" data-t="${i}">${esc(t)}</button>`).join('')}</div>`;
    const huecos = () => $$('.hueco', juego);
    const pintarHuecos = () => huecos().forEach((h) => {
      const v = eleccion.huecos[h.dataset.h];
      h.textContent = v ?? '?';
      h.classList.toggle('lleno', v !== undefined);
      h.classList.toggle('activo', h.dataset.h === eleccion.huecoActivo);
    });
    eleccion.huecoActivo = huecos()[0]?.dataset.h;
    pintarHuecos();
    juego.onclick = (e) => {
      if (resuelto) return;
      const h = e.target.closest('.hueco');
      const t = e.target.closest('[data-t]');
      if (h) {
        if (eleccion.huecos[h.dataset.h] !== undefined) delete eleccion.huecos[h.dataset.h];
        eleccion.huecoActivo = h.dataset.h;
      } else if (t && eleccion.huecoActivo) {
        eleccion.huecos[eleccion.huecoActivo] = reto.tools[Number(t.dataset.t)];
        eleccion.huecoActivo = huecos().map((x) => x.dataset.h).find((k) => eleccion.huecos[k] === undefined) || null;
      }
      pintarHuecos();
    };
  }

  function acerto() {
    if (reto.type === 'bug_hunter') return eleccion.linea === reto.solution;
    if (reto.type === 'output') return eleccion.opcion === reto.solution;
    return Object.entries(reto.holes).every(([k, v]) => eleccion.huecos[k] === v);
  }
  function completo() {
    if (reto.type === 'bug_hunter') return eleccion.linea !== null;
    if (reto.type === 'output') return eleccion.opcion !== null;
    return Object.keys(reto.holes).every((k) => eleccion.huecos[k] !== undefined);
  }

  async function premiar(nota) {
    const d = await datos();
    const antes = await d.progresoArcade(u.id).catch(() => ({ porCurso: {} }));
    if (!(antes.porCurso[curso] || []).includes(reto.level)) await d.guardarPartida(yo(), curso, reto.level, nota, reto.type);
    if (nota < 6) return;
    if (diario && localStorage.getItem('sc418:diario') !== marcaDia) {
      localStorage.setItem('sc418:diario', marcaDia);
      await guardar({ coins: (yo().coins || 0) + MONEDAS.reto });
      aviso('Reto de hoy cumplido', `+${MONEDAS.reto} monedas`, 'premio');
    }
    const ahora = await d.progresoArcade(u.id);
    if (Object.values(ahora.porCurso).reduce((n, l) => n + l.length, 0) >= 5) await otorgar('arcade_master');
    if ((ahora.porTipo?.bug_hunter || 0) >= 5) await otorgar('bug_master');
  }

  $('#comprobar', el).onclick = async () => {
    const fallo = $('#fallo', el);
    if (!completo()) return aviso('Falta tu respuesta', reto.type === 'puzzle' ? 'Llena todos los huecos.' : 'Elige una opción antes de comprobar.');
    intentos++;
    $('#cuenta', el).textContent = `Intento ${intentos}`;
    if (!acerto()) {
      fallo.innerHTML = `<div class="nota ojo"><p><b>Todavía no.</b> ${reto.type === 'bug_hunter' ? 'Ejecuta el código en tu cabeza, línea por línea, anotando cuánto vale cada cosa.' : reto.type === 'output' ? 'No adivines: recorre el código de arriba abajo y anota los valores.' : 'Lee lo que queda alrededor de cada hueco: te dice qué clase de pieza va.'}</p></div>`;
      $('.hoja', el).classList.remove('temblar');
      void $('.hoja', el).offsetWidth;
      $('.hoja', el).classList.add('temblar');
      return;
    }
    resuelto = true;
    const nota = notaPorIntento(intentos);
    if (reto.type === 'bug_hunter') $(`.ln[data-linea="${reto.solution + 1}"]`, juego).classList.replace('marcada', 'mala');
    if (reto.type === 'output') $(`[data-o="${reto.solution}"]`, juego).classList.add('buena');
    if (reto.type === 'puzzle') $$('.hueco', juego).forEach((h) => { h.classList.remove('activo'); h.classList.add('bien'); });
    $('#comprobar', el).disabled = true;
    fallo.innerHTML = `<div class="final">${chai(nota === 10 ? 'contento' : nota >= 6 ? 'feliz' : 'pensando')}<h3>${nota}/10</h3>
      ${reto.solutionExpl ? `<div class="nota bien"><p><b>Por qué:</b> ${inline(reto.solutionExpl)}</p></div>` : ''}
      <p class="tenue">${nota >= 6 ? '¿Podrías explicárselo a alguien sin mirar? Entonces la linterna es tuya.' : 'Acertaste a la quinta o más. Repítelo otro día para que cuente.'}</p>
      ${siguiente ? `<a class="boton principal" href="#/desafio/${curso}/${siguiente.level}">Siguiente desafío ${icono('siguiente')}</a>` : '<a class="boton principal" href="#/arcade">Volver a la feria</a>'}</div>`;
    if (nota >= 6) fiesta(fallo.querySelector('h3'));
    try { await premiar(nota); }
    catch (e) { console.error(e); aviso('No se guardó el resultado', 'Revisa tu conexión.', 'error'); }
  };
}
