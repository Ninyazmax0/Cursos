// El Farol Mayor: clasificacion de la academia y del arcade. Sin gente inventada.
import { esc, $ } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { retrato } from '../arte/marcos.js';
import { paisaje } from '../arte/escenas.js';
import { datos } from '../datos/index.js';
import { yo, xp, totalHechos, rango, esFundador } from '../dominio/juego.js';
import { farolillo } from '../componentes/mundo.js';
import { huecos } from '../componentes/esqueleto.js';

const enlace = (id) => `#/perfil/${encodeURIComponent(id)}`;

function podio(filas) {
  const orden = [1, 0, 2].filter((i) => filas[i]);
  return `<div class="podio">${orden.map((i) => {
    const f = filas[i];
    return `<a class="peana p${i + 1}" href="${enlace(f.id)}">
      ${retrato(f.persona, i === 0 ? 96 : 74)}
      <b>${esc(f.nombre)}</b><span class="mono">${f.puntos} XP</span>
      <div class="bloque">${farolillo(i === 0 ? 'dorada' : 'encendida', 'mini')}<em>${i + 1}</em></div></a>`;
  }).join('')}</div>`;
}

export async function montar(el, ctx) {
  const d = await datos();
  const u = yo();
  let pestana = ctx.consulta.get('p') === 'arcade' ? 'arcade' : 'academia';
  el.innerHTML = `<div class="pila-grande">
    <section class="portada baja">${paisaje('historia', { semilla: 12, petalosN: 10 })}<div class="portada-texto"><h1>El Farol Mayor</h1><p class="portada-sub">Quién ha encendido más linternas. Sirve para animarse, no para medirse el valor.</p></div></section>
    <div class="pestanas" role="tablist"><button type="button" role="tab" data-p="academia" aria-selected="${pestana === 'academia'}">${icono('trofeo')} Academia</button><button type="button" role="tab" data-p="arcade" aria-selected="${pestana === 'arcade'}">${icono('mando')} Arcade</button></div>
    <div id="tabla">${huecos('farol')}</div>
  </div>`;

  const cache = {};
  async function filas(cual) {
    if (cache[cual]) return cache[cual];
    if (cual === 'academia') {
      const todos = await d.listarUsuarios();
      // Los fundadores no compiten.
      return (cache[cual] = todos.filter((p) => !esFundador(p) && !/\[bot\]/i.test(p.name || ''))
        .map((p) => ({ id: p.id, nombre: p.name, persona: p, puntos: xp(p), detalle: `${totalHechos(p)} linternas · ${rango(p).nombre}` }))
        .sort((a, b) => b.puntos - a.puntos).slice(0, 50));
    }
    const r = await d.rankingArcade(20);
    return (cache[cual] = r.map((p) => ({ id: p.userId, nombre: p.userName, persona: p, puntos: p.totalXP || 0, detalle: `${p.perfectRuns || 0} partidas perfectas` })));
  }

  async function pintar() {
    const caja = $('#tabla', el);
    try {
      const lista = await filas(pestana);
      if (!el.isConnected) return;
      if (!lista.length) { caja.innerHTML = `<div class="vacio">${chai('dormido')}<p>Nadie ha puntuado todavía. El primer puesto está libre.</p></div>`; return; }
      const mio = lista.findIndex((f) => f.id === u.id);
      caja.innerHTML = `${podio(lista)}
        ${mio >= 0 ? `<p class="centrado tenue">Vas en el puesto <strong>${mio + 1}</strong> de ${lista.length}.</p>` : ''}
        ${lista.length > 3 ? `<ol class="clasificacion" start="4">${lista.slice(3).map((f, i) => `<li class="${f.id === u.id ? 'yo' : ''}"><span class="puesto-n mono">${i + 4}</span>${retrato(f.persona, 40)}<a class="crece" href="${enlace(f.id)}"><b>${esc(f.nombre)}</b><small>${esc(f.detalle)}</small></a><span class="mono">${f.puntos}</span></li>`).join('')}</ol>` : ''}`;
    } catch (e) {
      console.error(e);
      caja.innerHTML = `<div class="vacio">${chai('triste')}<p>No se pudo leer la clasificación.</p></div>`;
    }
  }
  $('.pestanas', el).onclick = (e) => {
    const b = e.target.closest('[data-p]');
    if (!b) return;
    pestana = b.dataset.p;
    el.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    pintar();
  };
  pintar();
}
