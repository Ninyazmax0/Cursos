import { esc, $ } from '../ui.js';
import { sello, RAREZAS } from '../arte/sellos.js';
import { yo, LOGROS, PREMIO } from '../dominio/juego.js';

const SECRETOS = new Set(['secret_void', 'secret_nature', 'steven_moon', 'marriage_contract', 'founder_stalker']);

export async function montar(el) {
  const u = yo();
  const mios = new Set(u.achievements || []);
  const orden = ['common', 'rare', 'epic', 'legendary'];
  let filtro = 'todos';

  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera">
      <h1>Cuaderno de sellos</h1>
      <p>Como en los templos: cada hazaña deja una estampa. Tienes <strong>${mios.size} de ${LOGROS.length}</strong>.</p>
      <div class="barra"><i style="width:${Math.round((mios.size / LOGROS.length) * 100)}%"></i></div>
    </header>
    <div class="pestanas" role="tablist">${[['todos', 'Todos'], ['mios', 'Conseguidos'], ['faltan', 'Por conseguir']].map(([k, t]) => `<button type="button" role="tab" data-f="${k}" aria-selected="${k === filtro}">${t}</button>`).join('')}</div>
    <div id="album" class="pila-grande"></div>
  </div>`;

  function pintar() {
    $('#album', el).innerHTML = orden.map((r) => {
      const lista = LOGROS.filter((l) => l.rarity === r && (filtro === 'todos' || (filtro === 'mios') === mios.has(l.id)));
      if (!lista.length) return '';
      return `<section><div class="titulo-seccion"><h2>${RAREZAS[r].nombre}</h2><span class="al-final chico tenue">+${PREMIO[r]} monedas</span></div>
        <div class="rejilla album">${lista.map((l) => {
          const tiene = mios.has(l.id), oculto = !tiene && SECRETOS.has(l.id);
          return `<article class="estampa ${tiene ? 'obtenida' : ''}" style="--tinta-sello:${RAREZAS[r].tinta}">
            ${sello(l, tiene)}
            <div><h3>${oculto ? '¿?' : esc(l.name)}</h3><p>${oculto ? 'Un secreto del reino.' : esc(l.desc)}</p>${tiene ? '' : `<p class="pista">${esc(l.hint || '')}</p>`}</div></article>`;
        }).join('')}</div></section>`;
    }).join('') || '<p class="tenue">Nada por aquí todavía.</p>';
  }
  pintar();
  $('.pestanas', el).onclick = (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    filtro = b.dataset.f;
    el.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    pintar();
  };
}
