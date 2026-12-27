// El duelo de teteras: la Chai dibujada contra la Chai modelada. Pura decoracion con ego.
import { chai } from '../arte/chai.js';
import { farolillo } from './mundo.js';
import { tetera3d } from '../tres/tetera.js';
import { quieto as sinMovimiento } from '../movimiento.js';

// [quien habla, frase, cara de quien habla, cara de la otra]
const GUION = [
  ['2d', 'Soy tinta pura: ni un borde dentado.', 'guino', 'feliz'],
  ['3d', 'Tengo {tri} triángulos. ¿Tú cuántos? ¿Cero?', 'contento', 'sorpresa'],
  ['2d', 'Yo cargo al instante y sin tarjeta gráfica.', 'contento', 'feliz'],
  ['3d', 'Gírame: soy igual de bonita por detrás.', 'guino', 'sorpresa'],
  ['2d', '¡Ja! Yo no tengo espalda que peinar.', 'guino', 'feliz'],
  ['3d', 'Me hicieron con código: revolve, sweep, torus.', 'feliz', 'pensando'],
  ['2d', 'A mí también: <path d="M51 84…"/>.', 'contento', 'sorpresa'],
  ['3d', 'O sea que las dos somos código. Hay que saber leerlo.', 'contento', 'contento'],
  ['2d', 'Entonces… ¿empate?', 'pensando', 'feliz'],
  ['3d', 'Empate. Somos teteras: ninguna sirve café.', 'guino', 'contento']
];

const emblema = () => {
  const rayos = Array.from({ length: 16 }, (_, i) => `<path d="M50 50L${50 + 49 * Math.cos((i * 22.5 - 5) * Math.PI / 180)} ${50 + 49 * Math.sin((i * 22.5 - 5) * Math.PI / 180)}L${50 + 49 * Math.cos((i * 22.5 + 5) * Math.PI / 180)} ${50 + 49 * Math.sin((i * 22.5 + 5) * Math.PI / 180)}Z"/>`).join('');
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id="vs-oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#f3c356"/><stop offset=".72" stop-color="#a86d18"/><stop offset="1" stop-color="#ffe391"/></linearGradient></defs>
    <g class="vs-rayos" fill="#ffe391" stroke="#17112b" stroke-width="1">${rayos}</g>
    <path d="M50 14L60 22L73 20L76 33L87 42L81 52L87 65L74 68L69 81L56 78L45 87L37 76L23 78L23 64L12 56L20 46L15 33L28 31L34 18L44 23Z" fill="url(#vs-oro)" stroke="#17112b" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="50" cy="50" r="25" fill="#17112b"/><circle cx="50" cy="50" r="21.500" fill="none" stroke="url(#vs-oro)" stroke-width="1.600" stroke-dasharray="3 3"/>
    <text x="50" y="60" text-anchor="middle" font-family="'Zen Kaku Gothic New',system-ui,sans-serif" font-weight="900" font-style="italic" font-size="29" fill="#fff" stroke="#e5314f" stroke-width="5" paint-order="stroke" stroke-linejoin="round">VS</text>
  </svg>`;
};

/** HTML del duelo; despues hay que llamar a montarDuelo(). */
export function dueloHtml() {
  return `<section class="duelo-bloque">
    <div class="titulo-seccion"><h2>Duelo de teteras</h2>
      <div class="al-final fila"><button type="button" class="boton mini" data-girar>Girarlas</button><button type="button" class="boton mini farol" data-pelea>¡Pelea!</button></div></div>
    <div class="duelo" role="group" aria-label="Chai en 2D contra Chai en 3D">
      <div class="duelo-lado plano">
        <span class="duelo-marca" aria-hidden="true">2D</span>
        <span class="duelo-adorno">${farolillo('encendida', 'enorme')}</span>
        <p class="duelo-globo" data-globo="2d" aria-live="polite"></p>
        <button type="button" class="duelo-luchador" data-dibujo aria-label="Atacar con la Chai dibujada"></button>
        <span class="duelo-nombre">Chai <small>tinta y trazo</small></span>
        <span class="duelo-tajo" aria-hidden="true"></span>
      </div>
      <div class="duelo-lado volumen">
        <span class="duelo-marca" aria-hidden="true">3D</span>
        <span class="duelo-piso" aria-hidden="true"></span><span class="duelo-sombra" aria-hidden="true"></span>
        <p class="duelo-globo" data-globo="3d" aria-live="polite"></p>
        <canvas class="duelo-lienzo" role="img" aria-label="Chai en 3D. Arrástrala para girarla; tócala para que ataque."></canvas>
        <span class="duelo-nombre">Chai <small>polígonos y luz</small></span>
        <span class="duelo-onda" aria-hidden="true"></span>
      </div>
      <span class="duelo-costura" aria-hidden="true"><svg viewBox="0 0 40 100" preserveAspectRatio="none"><path d="M37 0L3 100"/></svg></span>
      <span class="duelo-vs">${emblema()}</span>
    </div>
  </section>`;
}

/** Enciende el duelo dentro de `raiz`. Devuelve una funcion para apagarlo. */
export function montarDuelo(raiz) {
  const bloque = raiz.querySelector('.duelo-bloque');
  if (!bloque) return () => {};
  const quieto = sinMovimiento();
  const plano = bloque.querySelector('.plano'), volumen = bloque.querySelector('.volumen');
  const dibujo = bloque.querySelector('[data-dibujo]');
  const globos = { '2d': bloque.querySelector('[data-globo="2d"]'), '3d': bloque.querySelector('[data-globo="3d"]') };
  const esperas = new Set();
  const luego = (ms, fn) => { const id = setTimeout(() => { esperas.delete(id); fn(); }, ms); esperas.add(id); };
  let tetera = null, turno = 0, reloj = 0, visible = false, ocupado = false, apagado = false, cara = '';

  const pintarDibujo = (animo) => {
    const a = animo === 'mareado' ? 'triste' : animo === 'pelea' ? 'guino' : animo;
    if (a === cara) return;
    cara = a;
    dibujo.innerHTML = chai(a, { titulo: 'Chai dibujada' });
  };

  function decir(quien, frase) {
    for (const [k, g] of Object.entries(globos)) g.classList.toggle('dice', k === quien);
    if (quien) globos[quien].textContent = frase.replace('{tri}', tetera ? Math.round(tetera.triangulos).toLocaleString('es') : 'miles de');
  }

  function linea() {
    const [quien, frase, suya, ajena] = GUION[turno++ % GUION.length];
    decir(quien, frase);
    pintarDibujo(quien === '2d' ? suya : ajena);
    tetera?.humor(quien === '3d' ? suya : ajena);
  }

  const marcar = (el, clase, ms) => { el.classList.remove(clase); void el.offsetWidth; el.classList.add(clase); luego(ms, () => el.classList.remove(clase)); };

  function ataca(quien) {
    if (quien === '2d') {
      pintarDibujo('contento');
      marcar(dibujo, 'ataca', 800);
      marcar(plano, 'lanza', 800);
      luego(360, () => { marcar(volumen, 'golpe', 600); tetera?.humor('mareado', 1.4); });
      luego(1500, () => pintarDibujo('feliz'));
    } else {
      tetera?.humor('pelea', 1.3);
      tetera?.atacar();
      luego(620, () => { marcar(volumen, 'lanza', 800); marcar(plano, 'golpe', 600); pintarDibujo('sorpresa'); });
      luego(1800, () => pintarDibujo('feliz'));
    }
  }

  function escena(pasos) {
    if (ocupado) return;
    ocupado = true;
    let en = 0;
    for (const [ms, fn] of pasos) { en += ms; luego(en, fn); }
    luego(en + 2600, () => { ocupado = false; });
  }

  bloque.querySelector('[data-pelea]').onclick = () => escena([
    [0, () => { decir('2d', '¡Tajo de tinta!'); ataca('2d'); }],
    [1700, () => { decir('3d', '¡Torbellino poligonal!'); ataca('3d'); }],
    [2200, () => { decir('2d', 'Vale… eso tuvo volumen.'); pintarDibujo('triste'); tetera?.humor('contento'); }],
    [2200, () => { decir('3d', 'Y lo tuyo tuvo estilo. ¿Té?'); pintarDibujo('contento'); }]
  ]);

  bloque.querySelector('[data-girar]').onclick = () => escena([
    [0, () => { decir('3d', '¡Vuelta completa! Mírame toda.'); tetera?.humor('guino'); tetera?.girar(); marcar(dibujo, 'gira', 3200); pintarDibujo('feliz'); }],
    [1900, () => { decir('2d', '…de lado no me miren, por favor.'); pintarDibujo('triste'); }],
    [2400, () => { decir('3d', 'Tranquila: de frente eres perfecta.'); pintarDibujo('contento'); tetera?.humor('contento'); }]
  ]);

  dibujo.onclick = () => { decir('2d', '¡Tajo de tinta!'); ataca('2d'); };

  pintarDibujo('feliz');
  linea();

  const mirando = new IntersectionObserver(([x]) => { visible = x.isIntersecting; }, { threshold: 0.3 });
  mirando.observe(bloque);
  if (!quieto) reloj = setInterval(() => { if (visible && !ocupado && !document.hidden) linea(); }, 4200);

  tetera3d(bloque.querySelector('canvas'), { alto: 4.0, ancho: 3.9, alTocar: () => { decir('3d', '¡Torbellino poligonal!'); ataca('3d'); } })
    .then((t) => {
      if (apagado) { t?.parar(); return; }
      if (!t) throw new Error('sin WebGL2');
      tetera = t;
      volumen.classList.add('lista');
    })
    .catch((e) => {
      console.warn('La tetera 3D no pudo arrancar:', e);
      volumen.classList.add('rota');
      decir('2d', 'La 3D no apareció. Gano por abandono.');
    });

  return () => {
    apagado = true;
    clearInterval(reloj);
    esperas.forEach(clearTimeout);
    mirando.disconnect();
    tetera?.parar();
  };
}
