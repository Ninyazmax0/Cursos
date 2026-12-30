// La feria: desafios cortos y los juegos grandes de Arcadia.
import { $ } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { paisaje } from '../arte/escenas.js';
import DESAFIOS from '../../contenido/desafios.js';
import { datos, esDemo } from '../datos/index.js';
import { yo } from '../dominio/juego.js';

export const FERIAS = {
  intro: { nombre: 'Lógica', curso: 'intro', icono: 'puerta', color: '--farol' },
  web: { nombre: 'Web', curso: 'web', icono: 'globo', color: '--cian' },
  python: { nombre: 'Python', curso: 'python', icono: 'serpiente', color: '--jade' },
  ruby: { nombre: 'Ruby', curso: 'ruby', icono: 'gema', color: '--sello' },
  db: { nombre: 'Bases de datos', curso: 'database', icono: 'base', color: '--oro' }
};
export const TIPOS = { bug_hunter: ['Caza el error', 'bicho'], puzzle: ['Rompecabezas', 'codigo'], output: ['Predice la salida', 'ojo'] };

const JUEGOS = [
  ['arcadia_logic.html', 'Calabozo de Lógica', 'Programa un robot para salir de la mazmorra, orden por orden.', 'robot', 'intro'],
  ['arcadia_laberinto.html', 'Laberinto de Lógica', 'Un laberinto que solo se cruza pensando en pasos.', 'brujula', 'ia'],
  ['arcadia_nucleo.html', 'Núcleo', 'Laboratorio de funciones que viven en tu navegador.', 'terminal', 'ruby'],
  ['arcadia_neurohuerto.html', 'Neurohuerto', 'Entrena una red neuronal pequeña y mira cómo aprende. Lo que hay dentro de una IA.', 'espejo', 'python']
];

export async function montar(el, ctx) {
  const u = yo();
  let actual = ctx.consulta.get('feria') || sessionStorage.getItem('sc418:feria');
  if (!FERIAS[actual]) actual = 'intro';
  let hechos = {};

  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera"><h1>La feria de Arcadia</h1><p>Partidas cortas para practicar el ojo: encontrar el fallo, completar el hueco, adivinar lo que saldrá.</p></header>
    <section>
      <div class="titulo-seccion"><h2>Desafíos</h2><a class="al-final" href="#/farol">Clasificación</a></div>
      <div class="pestanas" role="tablist">${Object.entries(FERIAS).map(([k, f]) => `<button type="button" role="tab" data-f="${k}" aria-selected="${k === actual}">${icono(f.icono)} ${f.nombre}</button>`).join('')}</div>
      <div class="rejilla casetas" id="casetas"></div>
    </section>
    <section>
      <div class="titulo-seccion"><h2>Juegos grandes</h2></div>
      <div class="rejilla juegos">${JUEGOS.map(([href, nombre, texto, ico, escena], i) => `<a class="lugar juego" href="${href}${esDemo ? '?demo' : ''}" style="--tono:var(${['--farol', '--cian', '--sello', '--jade'][i]})">
        <div class="lugar-vista">${paisaje(escena, { petalosN: 0, semilla: 70 + i, luna: [240, 180], quieta: true, recorte: 1100 })}</div>
        <div class="lugar-datos"><span class="lugar-nombre">${icono(ico)} Juego</span><h3>${nombre}</h3><p>${texto}</p></div></a>`).join('')}</div>
    </section>
  </div>`;

  function pintar() {
    const lista = DESAFIOS[actual];
    const listos = new Set(hechos[actual] || []);
    $('#casetas', el).innerHTML = lista.map((r) => `<a class="caseta ${listos.has(r.level) ? 'hecha' : ''}" href="#/desafio/${actual}/${r.level}" style="--tono:var(${FERIAS[actual].color})">
      <span class="caseta-n mono">${r.level}</span><span class="caseta-tipo">${icono(TIPOS[r.type][1])} ${TIPOS[r.type][0]}</span><b>${r.title}</b>
      ${listos.has(r.level) ? `<span class="caseta-ok" title="Superado">${icono('ok')}</span>` : ''}</a>`).join('');
  }
  pintar();
  $('.pestanas', el).onclick = (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    actual = b.dataset.f;
    sessionStorage.setItem('sc418:feria', actual);
    el.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    pintar();
  };
  datos().then((d) => d.progresoArcade(u.id)).then((p) => { hechos = p.porCurso || {}; if (el.isConnected) pintar(); }).catch((e) => console.warn(e));
}
