// Marcos de perfil ("auras") dibujados en SVG. Los ids son los de siempre, asi que lo comprado
// o ganado se conserva. Lienzo 120x120; el retrato ocupa el circulo de radio 40 en el centro.
import { serpiente } from './fauna.js';

const n = (v) => Math.round(v * 100) / 100;
const pol = (r, g, c = 60) => [n(c + r * Math.cos(g * Math.PI / 180)), n(c + r * Math.sin(g * Math.PI / 180))];
const rep = (veces, fn) => Array.from({ length: veces }, (_, i) => fn((360 / veces) * i, i)).join('');
const TINTA = '#17112b';

// Cinco paradas de degradado por material: brillo, base, sombra, reflejo y canto.
const METALES = {
  hierro: ['#dfe3f0', '#7a809e', '#353954', '#9aa0bd', '#4a4f6c'],
  acero: ['#ffffff', '#b4bfdd', '#5b668f', '#e4eaff', '#707aa3'],
  plata: ['#ffffff', '#d6dcf5', '#8990bb', '#f4f6ff', '#a8afd6'],
  platino: ['#ffffff', '#dff4ff', '#86a9c4', '#f4fdff', '#a9c8dc'],
  oro: ['#fff8d2', '#f3c356', '#9a6214', '#ffe391', '#b97f1f'],
  oroRosa: ['#fff0e8', '#f0a892', '#98485a', '#ffd2c2', '#b8646c'],
  bronce: ['#ffe4bd', '#c98a48', '#6e3f18', '#eeb474', '#8a5526'],
  zafiro: ['#d8f1ff', '#5aa2f5', '#1f2f8c', '#8fd0ff', '#2c4bb0'],
  jade: ['#eaffd8', '#76c96a', '#1f6a4e', '#b8ee9a', '#2f8a5e'],
  amatista: ['#f1e4ff', '#a97cf0', '#43227e', '#cfaaff', '#5c36a6'],
  rubi: ['#ffd8d4', '#e8485c', '#7a0f2c', '#ff8a8a', '#a41c3c'],
  hielo: ['#ffffff', '#bff0ff', '#4a8fb8', '#e6fbff', '#7cc3de'],
  obsidiana: ['#8a84b8', '#2a2545', '#07060f', '#453d70', '#171330'],
  fuego: ['#fff3c0', '#ffa23a', '#c2262c', '#ffd166', '#e2541f']
};
const GEMAS = {
  rubi: ['#ffc2c8', '#e5314f', '#8c0f2a'], zafiro: ['#cde9ff', '#3f7ef0', '#1a2f8a'], esmeralda: ['#d2ffe4', '#1fb574', '#0a5c42'],
  diamante: ['#ffffff', '#cfefff', '#7fb4d6'], amatista: ['#efe0ff', '#9a62e8', '#4a2090']
};

let serie = 0;

/** Registra los degradados que usa un marco, con ids propios para no chocar con otros. */
function kit() {
  const uid = `mc${++serie}`;
  const usados = new Map();
  const pide = (nombre, pieza) => {
    const id = `${uid}-${nombre}${pieza ? '-p' : ''}`;
    usados.set(id, [nombre, pieza]);
    return `url(#${id})`;
  };
  const defs = () => `<defs>${[...usados].map(([id, [nombre, pieza]]) =>
    `<linearGradient id="${id}" ${pieza ? 'x1="0" y1="0" x2="1" y2="1"' : 'gradientUnits="userSpaceOnUse" x1="14" y1="8" x2="106" y2="112"'}>` +
    METALES[nombre].map((c, i) => `<stop offset="${[0, 0.28, 0.56, 0.76, 1][i]}" stop-color="${c}"/>`).join('') + '</linearGradient>').join('')}</defs>`;
  return { m: (x) => pide(x, false), mp: (x) => pide(x, true), defs, uid };
}

/* ---------- Piezas ---------- */
const trazoAro = (r, color, ancho, extra = '') => `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="${n(ancho)}" ${extra}/>`;

function arco(r, g1, g2, color, ancho, extra = '') {
  const [x1, y1] = pol(r, g1), [x2, y2] = pol(r, g2);
  return `<path d="M${x1} ${y1}A${r} ${r} 0 ${g2 - g1 > 180 ? 1 : 0} 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${n(ancho)}" stroke-linecap="round" ${extra}/>`;
}

/** Aro con volumen: canto oscuro, material, brillo arriba y sombra abajo. */
const aro = (k, r, ancho, metal) => trazoAro(r, TINTA, ancho + 2.2) + trazoAro(r, k.m(metal), ancho) +
  arco(r + ancho * 0.18, 196, 256, '#fff', Math.max(0.7, ancho * 0.19), 'opacity=".8"') +
  arco(r + ancho * 0.18, 270, 282, '#fff', Math.max(0.7, ancho * 0.19), 'opacity=".55"') +
  arco(r - ancho * 0.22, 18, 76, TINTA, ancho * 0.18, 'opacity=".35"');

const gira = (dentro, seg = 14, inverso = false) => `<g style="transform-origin:60px 60px;animation:girar ${seg}s linear infinite${inverso ? ' reverse' : ''}">${dentro}</g>`;
const late = (dentro, seg = 3, ret = 0) => `<g style="animation:latir ${seg}s ease-in-out ${n(ret)}s infinite">${dentro}</g>`;
/** Coloca una pieza en el angulo g; su eje -y apunta hacia fuera. */
const en = (g, r, dentro) => { const [x, y] = pol(r, g); return `<g transform="translate(${x} ${y}) rotate(${n(g + 90)})">${dentro}</g>`; };
const punto = (g, r, dentro) => { const [x, y] = pol(r, g); return `<g transform="translate(${x} ${y})">${dentro}</g>`; };

const cuentas = (veces, r, radio, fill, desfase = 0, borde = TINTA) => rep(veces, (g) => {
  const [x, y] = pol(r, g + desfase);
  return `<circle cx="${x}" cy="${y}" r="${radio}" fill="${fill}" stroke="${borde}" stroke-width=".7"/><circle cx="${n(x - radio * 0.34)}" cy="${n(y - radio * 0.34)}" r="${n(radio * 0.3)}" fill="#fff" opacity=".85"/>`;
});

const gema = (tono, s = 1) => {
  const [claro, medio, oscuro] = GEMAS[tono];
  return `<g transform="scale(${s})"><path d="M-6-3L-3-7H3L6-3L0 7Z" fill="${medio}" stroke="${TINTA}" stroke-width="1.100" stroke-linejoin="round"/><path d="M-6-3H-2L0 7Z" fill="${oscuro}"/><path d="M-3-7L-2-3H2L3-7Z" fill="${claro}"/><path d="M-2-3L0 7L2-3Z" fill="${claro}" opacity=".35"/><path d="M-4.200-4L-2.700-5.800" stroke="#fff" stroke-width="1" stroke-linecap="round"/></g>`;
};

const flor = (r, color = '#ffc4dd', borde = '#a8366a') => rep(5, (g) => `<path d="M0 0C${-r} ${n(-r * 0.4)} ${n(-r * 0.8)} ${n(-r * 1.4)} ${n(-r * 0.22)} ${n(-r * 1.3)}L0 ${-r}L${n(r * 0.22)} ${n(-r * 1.3)}C${n(r * 0.8)} ${n(-r * 1.4)} ${r} ${n(-r * 0.4)} 0 0Z" fill="${color}" stroke="${borde}" stroke-width=".7" transform="rotate(${g})"/>`) + `<circle r="${n(r * 0.3)}" fill="#ffd86b" stroke="${borde}" stroke-width=".6"/>`;

const hoja = (claro = '#9ece6a', oscuro = '#4f8f46', s = 1) => `<g transform="scale(${s})"><path d="M-8 0C-4-6 4-6 9 0C4 6-4 6-8 0Z" fill="${claro}" stroke="${TINTA}" stroke-width="1"/><path d="M-7.600 0C-4 5 4 5 8.400 0Z" fill="${oscuro}"/><path d="M-7 0H7M-2 0l3-3M2 0l3-2.500M-2 0l3 3" stroke="${TINTA}" stroke-width=".5" fill="none" opacity=".55"/></g>`;

const destello = (s = 1, color = '#fff') => `<g transform="scale(${s})"><path d="M0-8C.8-2.500 2.500-.8 8 0C2.500.8.8 2.500 0 8C-.8 2.500-2.500.8-8 0C-2.500-.8-.8-2.500 0-8Z" fill="${color}" stroke="${TINTA}" stroke-width=".7"/><circle r="1.300" fill="#fff"/></g>`;

const llama = (c1, c2, c3) => `<path d="M0 5C-8 4-8-4-3-9C-3-5 0-5 0-7C0-12 4-13 4-18C5-12 11-8 8 0C7 4 4 5 0 5Z" fill="${c1}" stroke="${TINTA}" stroke-width=".8"/><path d="M0 4C-4 3-5-2-1-6C-1-3 2-3 2-9C5-4 6-1 4 2C3 4 2 4 0 4Z" fill="${c2}"/><path d="M0 3C-2 2-2 0 0-3C2 0 2 2 0 3Z" fill="${c3}"/>`;

const rayo = () => `<path d="M2-12L-6 2H-1L-4 12L7-3H1L5-12Z" fill="#ffe066" stroke="${TINTA}" stroke-width="1.100" stroke-linejoin="round"/><path d="M2-10L-3 0H0" fill="none" stroke="#fffbe0" stroke-width="1.200" stroke-linecap="round"/>`;

const nube = (s = 1, color = '#c9d2ff') => `<g transform="scale(${s})"><path d="M-13 6H13C18 6 18-2 12-2C13-8 5-11 2-6C0-12-10-11-9-3C-17-5-19 6-13 6Z" fill="${color}" stroke="${TINTA}" stroke-width="1.100"/><path d="M-9 2c0-4 5-4 5-1s-3 3-3 1M4 1c0-4 6-3 5 1" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round"/></g>`;

function olas(r, amp, veces, color, ancho = 3, extra = '') {
  let d = '';
  for (let a = 0; a < 360; a += 4) {
    const [x, y] = pol(r + Math.sin(a * veces * Math.PI / 180) * amp, a);
    d += `${a ? 'L' : 'M'}${x} ${y}`;
  }
  return `<path d="${d}Z" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linejoin="round" ${extra}/>`;
}

/** Rueda dentada hueca centrada en (cx, cy). */
function engranaje(cx, cy, dientes, r1, r2, hueco, fill) {
  let d = '';
  const paso = 360 / dientes;
  const en2 = (r, g) => `${n(cx + r * Math.cos(g * Math.PI / 180))} ${n(cy + r * Math.sin(g * Math.PI / 180))}`;
  for (let i = 0; i < dientes; i++) {
    const a = i * paso;
    d += `${i ? 'L' : 'M'}${en2(r1, a)}L${en2(r2, a + paso * 0.16)}L${en2(r2, a + paso * 0.46)}L${en2(r1, a + paso * 0.62)}`;
  }
  d += `ZM${n(cx - hueco)} ${cy}a${hueco} ${hueco} 0 1 0 ${hueco * 2} 0a${hueco} ${hueco} 0 1 0 ${-hueco * 2} 0Z`;
  return `<path d="${d}" fill="${fill}" fill-rule="evenodd" stroke="${TINTA}" stroke-width="1" stroke-linejoin="round"/>`;
}

const numeros = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const romanos = (r, color, tam = 6) => rep(12, (g, i) => en(g - 90, r, `<text y="${n(tam * 0.36)}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${tam}" fill="${color}">${numeros[i]}</text>`));

const aguja = (desde, hasta, color, ancho) => `<path d="M60 ${desde}V${hasta + 5}" stroke="${TINTA}" stroke-width="${ancho + 1.800}" stroke-linecap="round"/><path d="M60 ${desde}V${hasta + 5}" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round"/><path d="M60 ${hasta - 2}L55 ${hasta + 7}L60 ${hasta + 5}L65 ${hasta + 7}Z" fill="${color}" stroke="${TINTA}" stroke-width=".9"/>`;

/** Dragon o serpiente enroscados en el marco; se dibujan al triple y se reducen para ganar detalle. */
function enroscado(desde, hasta, radio, opciones) {
  const puntos = [];
  for (let g = desde, i = 0; g <= hasta; g += 20, i++) puntos.push(pol(radio * 3 + (i % 2 ? 7 : -5), g, 180));
  return `<g transform="scale(.33333)">${serpiente(puntos, opciones)}</g>`;
}

/* ---------- Los marcos ---------- */
const DIBUJOS = {
  // Comunes: materiales nobles y sencillos
  'aura-c-1': (k) => aro(k, 45, 8, 'hierro') + trazoAro(45, '#23263a', 0.8, 'stroke-dasharray="1 4" opacity=".7"') + cuentas(8, 45, 2.4, k.mp('acero'), 22.5) +
    rep(4, (g) => en(g, 45, `<path d="M-3.500-6.500H3.500L4.500 6.500H-4.500Z" fill="${k.mp('hierro')}" stroke="${TINTA}" stroke-width="1.100"/><path d="M-2-4V4" stroke="#fff" stroke-width=".8" opacity=".6"/>`)),
  'aura-c-2': (k) => trazoAro(45, '#07060f', 8, 'opacity=".55" transform="translate(3 4)"') + aro(k, 45.5, 5.5, 'acero') + aro(k, 41, 1.6, 'hierro') +
    rep(4, (g) => en(g + 45, 46, `<path d="M-7 4C-7-2-3-6 0-9C3-6 7-2 7 4L3 2L0 6L-3 2Z" fill="${k.mp('acero')}" stroke="${TINTA}" stroke-width="1.100" stroke-linejoin="round"/><circle cy="-1" r="1.600" fill="#5b668f"/>`)),
  'aura-c-3': (k) => trazoAro(45.5, TINTA, 10.400) + trazoAro(45.5, '#f1f3ff', 8.200) +
    rep(24, (g) => en(g, 42.500, '<path d="M-5.500 0a5.500 5.500 0 0 1 11 0M-3.400 0a3.400 3.400 0 0 1 6.800 0M-1.300 0a1.300 1.300 0 0 1 2.600 0" fill="none" stroke="#2f48a8" stroke-width=".9"/>')) +
    trazoAro(41.400, k.m('oro'), 1.600) + trazoAro(50, k.m('oro'), 1.600) + punto(132, 47, flor(5.500, '#7aa2f7', '#1f2f8c')) + punto(150, 49, flor(3.600, '#a9c4ff', '#1f2f8c')) + punto(312, 47, flor(5, '#7aa2f7', '#1f2f8c')),
  'aura-c-4': (k) => rep(6, (g) => arco(45, g + 4, g + 56, TINTA, 8.600) + arco(45, g + 4, g + 56, '#4e8a3a', 6.200) + arco(46.400, g + 7, g + 52, '#c2ea84', 1.600) + arco(43.200, g + 10, g + 46, '#2f5c2c', 1.200)) +
    rep(6, (g) => en(g, 45, `<rect x="-2.300" y="-5.400" width="4.600" height="10.800" rx="1.600" fill="#8cc455" stroke="${TINTA}" stroke-width="1"/><path d="M-2.300 0H2.300" stroke="#2f5c2c" stroke-width=".8"/>`)) +
    [[118, -32], [132, -12], [298, -34], [310, -14]].map(([g, a]) => en(g, 50, `<g transform="translate(5 -2) rotate(${a})">${hoja()}</g>`)).join(''),
  'aura-c-5': (k) => [43, 49].map((r) => trazoAro(r, TINTA, 4.800) + trazoAro(r, '#8a5fd0', 3.200) + trazoAro(r, '#e2d0ff', 3.200, 'stroke-dasharray="1.400 3.800"')).join('') +
    `<g transform="translate(60 107)" stroke-linecap="round" fill="none"><path d="M0 0C-12-11-23 2-9 5C-4 5.500-2 3 0 0C2 3 4 5.500 9 5C23 2 12-11 0 0M-1 2C-3 9-9 10-10 16M1 2C3 9 9 10 10 16" stroke="${TINTA}" stroke-width="4.600"/><path d="M0 0C-12-11-23 2-9 5C-4 5.500-2 3 0 0C2 3 4 5.500 9 5C23 2 12-11 0 0M-1 2C-3 9-9 10-10 16M1 2C3 9 9 10 10 16" stroke="#c6a0ff" stroke-width="2.600"/><circle r="3.600" fill="${k.mp('oro')}" stroke="${TINTA}" stroke-width="1"/></g>`,

  // Raros
  'aura-r-1': (k) => late(trazoAro(48, '#5aa8ff', 13, 'opacity=".26"'), 3.600) + aro(k, 44.500, 6, 'zafiro') + cuentas(32, 50, 1, '#cfeaff', 0, '#1c3c80') +
    rep(4, (g) => en(g + 270, 46, gema('zafiro', 1.050))) + rep(4, (g, i) => late(en(g + 315, 52, `<path d="M0-6C3.500-1 4 2 0 4C-4 2-3.500-1 0-6Z" fill="#8fd4ff" stroke="${TINTA}" stroke-width=".9"/><circle cx="-1" cy="1" r=".9" fill="#fff"/>`), 2.400, i * 0.3)),
  'aura-r-2': (k) => aro(k, 44, 5, 'oro') + trazoAro(40.800, k.m('oro'), 1) + trazoAro(50, '#e8bd6f', 0.800, 'opacity=".5"') +
    gira(rep(8, (g) => en(g, 51, `<circle r="5.200" fill="${k.mp('oro')}" stroke="${TINTA}" stroke-width="1"/><circle r="3.500" fill="none" stroke="#9a6214" stroke-width=".8"/><rect x="-1.500" y="-1.500" width="3" height="3" fill="${TINTA}"/>`)), 18) +
    gira(rep(8, (g) => en(g + 22.500, 53, destello(0.5, '#ffe9a6'))), 18),
  'aura-r-3': (k) => late(olas(50.500, 3, 12, '#9ece6a', 1.600), 1.800) + aro(k, 44, 5.500, 'jade') +
    rep(6, (g, i) => en(g + 15, 49, `<g transform="rotate(${i % 2 ? -28 : -52}) translate(4 0)">${hoja('#b8ee9a', '#3f9a62', 0.850)}</g>`)) + late(cuentas(6, 51, 2, '#f0ffd2', 45, '#2f6a3a'), 1.800),
  'aura-r-4': (k) => late(gira(rep(8, (g) => en(g, 47, `<path d="M-7 0C-3-3-1-9 0-15C2-9 4-3 7 0Z" fill="${k.mp('rubi')}" stroke="${TINTA}" stroke-width="1.200" stroke-linejoin="round"/><path d="M-1.700-8L0-15L1.700-8Z" fill="#ffd86b"/>`)), 9), 1.200) +
    aro(k, 44, 6, 'rubi') + trazoAro(44, '#ffd86b', 1, 'stroke-dasharray="4 7.500"') + late(cuentas(4, 44, 2.800, '#ffe08a', 45), 1),
  'aura-r-5': (k) => gira(rep(9, (g, i) => en(g, 46.500 + (i % 2) * 2, `<g transform="scale(${i % 2 ? 0.780 : 1})"><path d="M0-15L5-4L2.500 4H-3L-5-3Z" fill="${k.mp('hielo')}" stroke="#1d4a6b" stroke-width="1.100" stroke-linejoin="round"/><path d="M0-15V4H-3L-5-3Z" fill="#fff" opacity=".4"/><path d="M0-15L1.500-4L-1.500 2" fill="none" stroke="#fff" stroke-width=".8"/></g>`)), 26) +
    aro(k, 43.500, 4.200, 'hielo') + rep(3, (g, i) => late(en(g + 30, 53, '<path d="M0-5V5M-4.300-2.500L4.300 2.500M-4.300 2.500L4.300-2.500M-2-5L0-3L2-5M-2 5L0 3L2 5" stroke="#e6fbff" stroke-width="1" fill="none" stroke-linecap="round"/>'), 2.200, i * 0.5)),

  // Epicos
  'aura-e-1': (k) => aro(k, 43, 3.400, 'amatista') +
    [[56, 37, '#7dcfff', 6, false], [38, 56, '#ff7ab0', 8, true]].map(([rx, ry, c, seg, inv], i) => gira(
      `<g fill="none"><ellipse cx="60" cy="60" rx="${rx}" ry="${ry}" stroke="${c}" stroke-width="5" opacity=".2"/><ellipse cx="60" cy="60" rx="${rx}" ry="${ry}" stroke="${c}" stroke-width="1.600"/><ellipse cx="60" cy="60" rx="${rx}" ry="${ry}" stroke="#fff" stroke-width=".5" stroke-dasharray="30 60"/></g>` +
      (i ? `<circle cx="60" cy="${60 - ry}" r="4.400" fill="${c}" stroke="${TINTA}" stroke-width="1"/><circle cx="58.500" cy="${58.500 - ry}" r="1.300" fill="#fff"/>`
        : `<circle cx="${60 + rx}" cy="60" r="5.600" fill="${c}" stroke="${TINTA}" stroke-width="1"/><ellipse cx="${60 + rx}" cy="60" rx="10" ry="2.800" fill="none" stroke="#fff3c4" stroke-width="1.300" transform="rotate(-24 ${60 + rx} 60)"/><circle cx="${58 + rx}" cy="58" r="1.500" fill="#fff"/>`), seg, inv)).join('') +
    rep(6, (g, i) => late(en(g + 20, 53, destello(0.45)), 1.800, i * 0.3)),
  'aura-e-2': (k) => rep(14, (g, i) => late(en(g, 47, `<g transform="scale(${1 + (i % 3) * 0.14})">${llama('#c92f2c', '#ff8a3d', '#ffe08a')}</g>`), 1 + (i % 4) * 0.2, i * 0.11)) +
    aro(k, 45, 8, 'obsidiana') + (() => {
      let d = '';
      for (let i = 0; i <= 40; i++) { const [x, y] = pol(45 + ((i * 7) % 5 - 2) * 1.300, i * 9); d += `${i ? 'L' : 'M'}${x} ${y}`; if (i % 5 === 2) { const [a, b] = pol(48.500, i * 9 + 5); d += `L${a} ${b}L${x} ${y}`; } }
      return `<path d="${d}" fill="none" stroke="#ff5a1f" stroke-width="3.600" opacity=".35" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#ffb02e" stroke-width="1.300" stroke-linejoin="round"/>`;
    })() + late(cuentas(5, 45, 1.800, '#ffd166', 12, '#c2262c'), 1.400),
  'aura-e-3': (k) => {
    let fuera = '';
    for (let a = 0; a < 360; a += 4) { const [x, y] = pol(49.500 + Math.sin(a * 9 * Math.PI / 180) * 2.800, a); fuera += `${a ? 'L' : 'M'}${x} ${y}`; }
    return `<path d="${fuera}ZM19 60a41 41 0 1 0 82 0a41 41 0 1 0-82 0Z" fill="${k.m('jade')}" fill-rule="evenodd" stroke="${TINTA}" stroke-width="1.400"/>` +
      trazoAro(44, '#d8ff8a', 1.200, 'stroke-dasharray="12 9 3 9" opacity=".8"') +
      [[62, 7, 1.2], [88, 11, 1.4], [115, 6, 1], [138, 5, 0.8]].map(([g, l, s]) => punto(g, 50, `<path d="M${-3 * s} -2C${-3 * s} ${l * 0.5} ${-4 * s} ${l} 0 ${l + 2}C${4 * s} ${l} ${3 * s} ${l * 0.5} ${3 * s} -2Z" fill="#8fd45f" stroke="${TINTA}" stroke-width="1"/><circle cx="${-s}" cy="${l * 0.8}" r="${s * 0.9}" fill="#eaffc8"/>`)).join('') +
      gira(rep(7, (g, i) => late(punto(g, 54, `<circle r="${2 + (i % 3)}" fill="#b6f27a" fill-opacity=".75" stroke="#2f6a2a" stroke-width=".9"/><circle cx="-1" cy="-1" r=".9" fill="#fff"/>`), 1.200 + i * 0.2)), 14) +
      `<g transform="translate(60 11)"><path d="M-9-2C-9-13 9-13 9-2C9 2 6 2 6 5V8H-6V5C-6 2-9 2-9-2Z" fill="#eaffd8" stroke="${TINTA}" stroke-width="1.200"/><circle cx="-3.600" cy="-2" r="2.600" fill="${TINTA}"/><circle cx="3.600" cy="-2" r="2.600" fill="${TINTA}"/><path d="M-1 3L0 1L1 3M-3 8V5.500M0 8V5.500M3 8V5.500" stroke="${TINTA}" stroke-width=".9" fill="none"/></g>`;
  },
  'aura-e-4': (k) => aro(k, 43.500, 4.400, 'zafiro') + late(olas(50, 2.800, 23, '#9fe7ff', 1.100), 0.500) + gira(rep(6, (g) => en(g, 51, rayo())), 8) +
    punto(146, 49, nube(1, '#aab6ee')) + punto(34, 49, nube(0.900, '#aab6ee')) + punto(270, 50, nube(1.150, '#d5ddff')),
  'aura-e-5': (k) => gira(rep(6, (g) => { const a = pol(61, g), b = pol(58, g + 62), c = pol(43, g + 118); return `<path d="M${a}Q${b} ${c}" fill="none" stroke="${k.m('amatista')}" stroke-width="3.200" stroke-linecap="round" opacity=".85"/>`; }), 9) +
    gira(`<ellipse cx="60" cy="60" rx="55" ry="43" fill="none" stroke="#5a6cff" stroke-width="2.400" stroke-dasharray="70 18 8 18"/>`, 6, true) + aro(k, 43, 5.500, 'obsidiana') + trazoAro(40.600, '#c9b0ff', 1) +
    gira(rep(7, (g, i) => en(g, 50 + (i % 3) * 3, `<g transform="scale(${0.700 + (i % 3) * 0.25})"><path d="M-3.500-2L0-5L4.500-2L3 3.500L-2 4.500L-4.500 1Z" fill="#6c689c" stroke="${TINTA}" stroke-width="1"/><path d="M-3.500-2L0-5L4.500-2L0 0Z" fill="#c9c6ee"/></g>`)), 13),

  // Legendarios
  'aura-l-1': (k) => gira(rep(20, (g) => en(g, 56, `<path d="M-3 0C-1-3 0-6 3-8C2-4 2-2 3 0Z" fill="#5a1024" stroke="${TINTA}" stroke-width=".8"/>`)), 44) +
    aro(k, 49.500, 12, 'obsidiana') + romanos(49.500, '#f3c356', 6.200) + aro(k, 42.500, 2.200, 'rubi') + aro(k, 56.500, 1.800, 'oro') +
    gira(aguja(19, 3, '#ff4d6d', 2.600), 9) + gira(`<path d="M60 101V111" stroke="${TINTA}" stroke-width="5.200" stroke-linecap="round"/><path d="M60 101V111" stroke="#f3c356" stroke-width="3.400" stroke-linecap="round"/><path d="M60 117L55 108H65Z" fill="#f3c356" stroke="${TINTA}" stroke-width=".9"/>`, 48) +
    punto(45, 55, gema('rubi', 0.900)) + punto(135, 55, gema('rubi', 0.900)) + punto(225, 55, gema('rubi', 0.900)) + punto(315, 55, gema('rubi', 0.900)),
  'aura-l-2': (k) => late(trazoAro(45, '#2ff3e0', 4.500, 'stroke-dasharray="34 6 8 12" transform="translate(-3 0)"'), 0.700) +
    late(trazoAro(45, '#ff3d7f', 4.500, 'stroke-dasharray="20 14 6 9" transform="translate(3 1)"'), 0.900, 0.2) + aro(k, 43.500, 2.600, 'plata') +
    gira(rep(12, (g, i) => en(g, 52 + (i % 3) * 2, `<rect x="-3" y="-2" width="${4 + (i % 3) * 3}" height="4" fill="${['#2ff3e0', '#ff3d7f', '#bb9af7'][i % 3]}" stroke="${TINTA}" stroke-width=".8"/><rect x="${5 + (i % 2) * 3}" y="1" width="2.500" height="2.500" fill="#fff" opacity=".8"/>`)), 10) +
    `<g transform="translate(60 9)"><path d="M-17 8V-9H-11V-3H-6V-13H6V-3H11V-9H17V8Z" fill="${k.mp('oro')}" stroke="${TINTA}" stroke-width="1.600"/><path d="M-13 2H-8V6H-13ZM-2.500-1H2.500V5H-2.500ZM8 2H13V6H8Z" fill="#ff3d7f" stroke="${TINTA}" stroke-width=".8"/><path d="M-4-10H-1V-7H-4Z" fill="#fff"/></g>`,
  'aura-l-3': (k) => {
    const pluma = (ang, largo, color, x = 97, y = 62) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0C${largo * 0.3} -5 ${largo * 0.8} -5 ${largo} 0C${largo * 0.8} 4 ${largo * 0.3} 4 0 0Z" fill="${color}" stroke="#a8842f" stroke-width=".9"/><path d="M2 0H${largo * 0.820}M${largo * 0.35} 0l5-2.500M${largo * 0.55} 0l5-2.500" stroke="#d9bd6c" stroke-width=".6" fill="none"/></g>`;
    const ala = [[-64, 30], [-46, 33], [-28, 31], [-11, 28], [6, 24], [23, 19]].map(([a, l]) => pluma(a, l, '#fffdf4')).join('') +
      [[-50, 20], [-30, 20], [-10, 18], [10, 15], [30, 12]].map(([a, l]) => pluma(a, l, '#ffeeb8')).join('') +
      [[-34, 11], [-8, 11], [18, 9]].map(([a, l]) => pluma(a, l, '#ffd970')).join('');
    return ala + `<g transform="translate(120 0) scale(-1 1)">${ala}</g>` + gira(rep(24, (g, i) => en(g, 48, `<path d="M-1.600 0L0 ${i % 2 ? -7 : -11}L1.600 0Z" fill="#ffe391" opacity=".85"/>`)), 40) +
      aro(k, 44, 5, 'oro') + cuentas(12, 44, 1.200, '#fffbe6', 15, '#9a6214') + late(`<g fill="none"><ellipse cx="60" cy="5" rx="20" ry="6" stroke="${TINTA}" stroke-width="5"/><ellipse cx="60" cy="5" rx="20" ry="6" stroke="${k.m('oro')}" stroke-width="3"/><ellipse cx="60" cy="5" rx="20" ry="6" stroke="#fff" stroke-width=".8" stroke-dasharray="14 50"/></g>`, 2.400) +
      punto(90, 47, gema('diamante', 1.150));
  },
  'aura-l-4': (k) => gira(rep(7, (g, i) => { const a = pol(62, g), b = pol(60, g + 74), c = pol(45, g + 138); return `<path d="M${a}Q${b} ${c}" fill="none" stroke="${k.m(i % 2 ? 'fuego' : 'amatista')}" stroke-width="${i % 2 ? 3.400 : 2}" stroke-linecap="round"/>`; }), 7) +
    trazoAro(46.500, '#ff8a3d', 13, 'opacity=".28"') + trazoAro(46, '#05040b', 10) + aro(k, 51.500, 2, 'fuego') + trazoAro(41.400, '#ffd9a0', 1.400) +
    arco(46.800, 196, 344, '#fff3d0', 1.500) + arco(44.500, 30, 150, '#ff8a3d', 1, 'opacity=".8"') + gira(rep(14, (g, i) => punto(g, 55 + (i * 5) % 8, `<circle r="${0.800 + (i % 3) * 0.5}" fill="${i % 3 ? '#ffd9a0' : '#fff'}"/>`)), 5),
  'aura-l-5': (k) => aro(k, 43.500, 5, 'rubi') + trazoAro(43.500, '#ffd86b', 1, 'stroke-dasharray="2 6"') +
    enroscado(-14, 292, 52, { ancho: 27, piel: 'oro', garras: true, escalaCabeza: 0.880 }) +
    late(punto(322, 56, `<circle r="7" fill="#fff6c9" opacity=".3"/><circle r="4.200" fill="#fff6c9" stroke="${TINTA}" stroke-width="1"/><circle cx="-1.300" cy="-1.300" r="1.300" fill="#fff"/><path d="M-6 2C-9-4-2-9 2-10C0-7 4-6 6-3" fill="none" stroke="#ffb45c" stroke-width="1.300" stroke-linecap="round"/>`), 1.800),

  // Secretos, de curso y de logro
  'aura-secret-time': (k) => gira(engranaje(60, 60, 20, 50, 56, 45, k.m('bronce')), 36) + aro(k, 43.500, 3.400, 'oro') + cuentas(12, 47.500, 1, '#ffe391') +
    `<g style="transform-origin:101px 99px;animation:girar 10s linear infinite reverse">${engranaje(101, 99, 10, 10, 14, 4, k.mp('oro'))}</g><g style="transform-origin:18px 22px;animation:girar 8s linear infinite">${engranaje(18, 22, 8, 7, 10.500, 3, k.mp('bronce'))}</g>` +
    gira(aguja(19, 4, '#ffe391', 2.400), 12) +
    `<g transform="translate(60 107)"><path d="M-10-11H10M-10 11H10" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/><path d="M-10-11H10M-10 11H10" stroke="${k.mp('oro')}" stroke-width="3" stroke-linecap="round"/><path d="M-7-9C-7-3-1-2-1 0C-1 2-7 3-7 9H7C7 3 1 2 1 0C1-2 7-3 7-9Z" fill="#dff4ff" fill-opacity=".85" stroke="${TINTA}" stroke-width="1"/><path d="M-4-5H4L1-2H-1ZM-6 9C-4 4 4 4 6 9Z" fill="#f3c356"/><path d="M0-2V6" stroke="#f3c356" stroke-width="1"/></g>`,
  'aura-course-web': (k) => aro(k, 45, 7, 'zafiro') + trazoAro(45, '#cfeaff', 0.700, 'stroke-dasharray="1 6"') +
    `<g fill="none" stroke="#7dcfff" stroke-width=".9" opacity=".75">${arco(52, 200, 340, '#7dcfff', 0.900)}${arco(52, 20, 160, '#7dcfff', 0.900)}<ellipse cx="60" cy="60" rx="56" ry="20"/><ellipse cx="60" cy="60" rx="20" ry="56"/></g>` + aro(k, 45, 6, 'zafiro') +
    ['&lt;/&gt;', '{ }', '#', '=&gt;'].map((t, i) => punto(i * 90 - 90, 51, `<rect x="-10.500" y="-7" width="21" height="14" rx="4" fill="#10182f" stroke="${k.mp('acero')}" stroke-width="1.600"/><text y="3" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="800" font-size="8" fill="#7dcfff">${t}</text>`)).join('') +
    gira(rep(4, (g) => punto(g + 45, 55, '<circle r="2.600" fill="#9ff0d4" stroke="#17112b" stroke-width=".9"/>')), 22),
  'aura-course-py': (k) => aro(k, 43, 3.600, 'jade') + enroscado(96, 396, 51, { ancho: 24, piel: 'jade', escalaCabeza: 0.800 }) +
    punto(250, 52, flor(5)) + punto(232, 50, flor(3.400)) + late(punto(20, 58, destello(0.700, '#ffe391')), 2),
  'aura-course-ruby': (k) => aro(k, 44, 5.500, 'oroRosa') + cuentas(24, 44, 0.900, '#fff0e8', 7.500, '#98485a') +
    rep(8, (g, i) => en(g + 270, 49.500, `<path d="M-6 3C-6-2-3-5 0-5C3-5 6-2 6 3" fill="${k.mp('oroRosa')}" stroke="${TINTA}" stroke-width="1"/>${gema('rubi', i % 2 ? 0.800 : 1.200)}`)) +
    rep(4, (g, i) => late(en(g + 22, 56, destello(0.5, '#ffd2c2')), 2, i * 0.4)),
  'aura-course-db': (k) => aro(k, 44, 4.500, 'oro') + rep(3, (g, i) => trazoAro(49 + i * 3.500, '#e8bd6f', 1.100, `stroke-dasharray="${14 + i * 6} ${8 + i * 3}" opacity="${n(0.900 - i * 0.22)}"`)) +
    rep(4, (g) => punto(g - 90, 51, `<path d="M-8-6V7C-8 11.500 8 11.500 8 7V-6Z" fill="${k.mp('oro')}" stroke="${TINTA}" stroke-width="1.100"/><ellipse cy="-6" rx="8" ry="3.400" fill="#fff4cc" stroke="${TINTA}" stroke-width="1"/><path d="M-8-1.500C-8 2.500 8 2.500 8-1.500M-8 3C-8 7 8 7 8 3" fill="none" stroke="#7a4c10" stroke-width=".9"/><circle cx="4.500" cy="6" r="1.100" fill="#5ff0a0"/><path d="M-5.500-3.500V7.500" stroke="#fff" stroke-width="1" opacity=".6"/>`)) +
    gira(rep(8, (g) => punto(g + 22, 45, '<circle r="1.300" fill="#5ff0a0"/>')), 7),
  'aura-course-logic': (k) => aro(k, 44.500, 6.500, 'amatista') + trazoAro(44.500, '#e6d6ff', 0.800, 'stroke-dasharray="9 4 2 4"') +
    gira(rep(8, (g, i) => en(g, 48, `<path d="M0 0V-5H${i % 2 ? 6 : -6}V-9" fill="none" stroke="#7dcfff" stroke-width="1.300"/>${i % 2 ? '<rect x="3" y="-13" width="6" height="6" rx="1.200" fill="#bb9af7" stroke="#17112b" stroke-width=".9"/>' : '<circle cx="-6" cy="-10" r="3" fill="#7dcfff" stroke="#17112b" stroke-width=".9"/>'}`)), 26) +
    `<g transform="translate(60 10)"><path d="M0-10C-4-13-11-11-11-6C-15-5-15 2-11 3C-12 8-5 11 0 8C5 11 12 8 11 3C15 2 15-5 11-6C11-11 4-13 0-10Z" fill="#f3b6e0" stroke="${TINTA}" stroke-width="1.200"/><path d="M0-10V8M-7-5C-4-6-3-3-5-1C-8-1-8 3-5 4M7-5C4-6 3-3 5-1C8-1 8 3 5 4" fill="none" stroke="#8a3a72" stroke-width="1" stroke-linecap="round"/></g>`,
  'aura-ach-hunter': (k) => aro(k, 43, 3.200, 'oro') + [1, -1].map((lado) => Array.from({ length: 9 }, (_, i) => {
      const g = 90 + lado * (17 + i * 15), s = 1 - i * 0.045;
      return en(g, 47, `<g transform="rotate(${lado > 0 ? -38 : 218}) translate(5 0) scale(${n(s)})">${hoja('#ffe391', '#b97f1f')}</g>`) +
        en(g, 52, `<g transform="rotate(${lado > 0 ? 24 : 156}) translate(4 0) scale(${n(s * 0.85)})">${hoja('#fff0b8', '#c98a20')}</g>`);
    }).join('')).join('') +
    `<g transform="translate(60 106)"><path d="M-8-8H8C8 0 4 3 0 3C-4 3-8 0-8-8ZM-8-6C-14-6-13 1-6 0M8-6C14-6 13 1 6 0M0 3V7M-6 11H6L4 7H-4Z" fill="${k.mp('oro')}" stroke="${TINTA}" stroke-width="1.200" stroke-linejoin="round"/><path d="M-4.500-6C-4.500-2-3 0-1.500 1" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/></g>` +
    punto(270, 52, destello(1.100, '#ffe391')) + late(punto(244, 54, destello(0.600, '#fff0b8')), 2) + late(punto(296, 54, destello(0.600, '#fff0b8')), 2, 0.6),
  'aura-ach-perfect': (k) => aro(k, 44, 4.400, 'platino') + aro(k, 52, 1.600, 'platino') + rep(60, (g, i) => en(g, 48.500, `<path d="M0 ${i % 5 ? -1.200 : -2.600}V1.400" stroke="${i % 5 ? '#9fc4de' : '#fff'}" stroke-width="${i % 5 ? 0.600 : 1.100}"/>`)) +
    rep(4, (g) => en(g + 270, 49, gema('diamante', 1.200))) + rep(4, (g, i) => late(en(g + 315, 55, destello(0.750)), 1.600, i * 0.4)),

  'aura-founder-steven': (k) => rep(72, (g, i) => en(g, 52, `<path d="M0 ${i % 6 ? -1.200 : -3}V1" stroke="#7dcfff" stroke-width=".7"/>`)) + trazoAro(54.500, '#7aa2f7', 0.800) +
    gira(`<path d="M60 6L106.800 87H13.200Z" fill="none" stroke="#7aa2f7" stroke-width="1.100" opacity=".75"/>` + rep(3, (g) => punto(g - 90, 54, '<circle r="2.400" fill="#10182f" stroke="#9fe7ff" stroke-width="1.200"/>')), 40, true) +
    gira(`<rect x="22" y="22" width="76" height="76" fill="none" stroke="#bb9af7" stroke-width=".9" stroke-dasharray="5 4" opacity=".8"/>`, 30) +
    aro(k, 43.500, 5.500, 'zafiro') + cuentas(4, 43.500, 2.200, k.mp('oro'), 45) +
    `<g transform="translate(60 8)" stroke-linecap="round"><path d="M0-6L-13 22M0-6L13 22" stroke="${TINTA}" stroke-width="5.500"/><path d="M0-6L-13 22M0-6L13 22" stroke="${k.mp('acero')}" stroke-width="3.200"/><path d="M-7.500 10Q0 15 7.500 10" fill="none" stroke="#f3c356" stroke-width="1.600"/><circle cy="-6" r="5" fill="${k.mp('oro')}" stroke="${TINTA}" stroke-width="1.200"/><circle cy="-6" r="1.600" fill="${TINTA}"/><path d="M0-11V-15" stroke="${k.mp('oro')}" stroke-width="3"/></g>`,
  'aura-founder-amelia': (k) => gira(olas(52, 6, 6, '#3d2670', 6), 20) + gira(olas(50, 5, 8, '#8a5fd0', 2.600), 13, true) + gira(olas(47.500, 3, 11, '#d0b0ff', 1), 9) +
    aro(k, 43, 4.600, 'obsidiana') + trazoAro(43, '#c2455f', 0.900, 'stroke-dasharray="2 7"') +
    [1, -1].map((s) => `<g transform="translate(60 0) scale(${s} 1)"><path d="M10 104C28 112 44 104 49 92C52 84 46 80 43 85C41 89 46 91 47 88M22 108C34 116 50 112 56 100" fill="none" stroke="${TINTA}" stroke-width="5.500" stroke-linecap="round"/><path d="M10 104C28 112 44 104 49 92C52 84 46 80 43 85C41 89 46 91 47 88M22 108C34 116 50 112 56 100" fill="none" stroke="#7a4cc0" stroke-width="3" stroke-linecap="round"/></g>`).join('') +
    `<g transform="translate(60 8)"><path d="M-3-12A12 12 0 1 0 12 3A10 10 0 0 1-3-12Z" fill="#e8485c" stroke="${TINTA}" stroke-width="1.300"/><circle cx="-4" cy="3" r="1.600" fill="#ffb4bc"/></g>` +
    rep(6, (g, i) => late(en(g + 30, 56, destello(0.400, i % 2 ? '#ff8a9a' : '#e2d0ff')), 2, i * 0.35)),
  'aura-secret-nature': (k) => olas(46, 1.600, 9, TINTA, 4.600) + olas(46, 1.600, 9, '#7a5230', 2.800) + olas(46, 2.600, 7, '#5f9a3f', 1.400) +
    gira(rep(14, (g, i) => en(g, 47 + (i % 2) * 4, `<g transform="rotate(${i % 2 ? 34 : -146})">${hoja(i % 3 ? '#a8e06a' : '#73daca', i % 3 ? '#4f8f46' : '#2a8a82', 0.900)}</g>`)), 60) +
    punto(150, 50, `<path d="M0-7C5-4 5 3 0 5C-5 3-5-4 0-7Z" fill="#ff9ec4" stroke="${TINTA}" stroke-width="1"/><path d="M-5 1C-2 6 2 6 5 1C3 7-3 7-5 1Z" fill="#5f9a3f" stroke="${TINTA}" stroke-width=".8"/>`) +
    punto(270, 49, flor(8.500)) + punto(30, 50, flor(6.200, '#fff0f6', '#b06a90')) + punto(52, 52, flor(3.600)) +
    [[68, 58, 20], [84, 60, -30], [112, 57, 55]].map(([g, r, a], i) => late(punto(g, r, `<path transform="rotate(${a})" d="M0 4C-5 1-4-5 0-3C4-5 5 1 0 4Z" fill="#ffc4dd" stroke="#a8366a" stroke-width=".7"/>`), 2.400, i * 0.4)).join('') +
    late(`<g transform="translate(17 25) rotate(-24)"><path d="M0 0C-4-10-15-9-12-1C-15 5-6 9 0 2C6 9 15 5 12-1C15-9 4-10 0 0Z" fill="#7dcfff" stroke="${TINTA}" stroke-width="1.100"/><path d="M-8-3C-6-5-4-4-3-2M8-3C6-5 4-4 3-2" fill="none" stroke="#fff" stroke-width="1.100"/><path d="M0-3V6M0-3L-3-8M0-3L3-8" stroke="${TINTA}" stroke-width="1.400" fill="none" stroke-linecap="round"/></g>`, 1.400),
  'aura-secret-fire': (k) => rep(18, (g, i) => late(en(g, 46, `<g transform="scale(${n(1.150 + (i % 3) * 0.24)})">${llama(i % 2 ? '#d8324a' : '#e2541f', '#ffa23a', '#fff0a8')}</g>`), 0.700 + (i % 4) * 0.22, i * 0.07)) +
    aro(k, 43.500, 4.200, 'fuego') + gira(rep(12, (g, i) => late(punto(g, 58 + (i * 3) % 7, `<circle r="${1 + (i % 3) * 0.6}" fill="#ffd166"/>`), 1.100, i * 0.13)), 16),
  'aura-secret-hacker': (k) => trazoAro(50.500, TINTA, 12.400) + trazoAro(50.500, '#08170e', 10) + trazoAro(56, '#4be38a', 0.800) + aro(k, 43, 3, 'jade') +
    gira(rep(30, (g, i) => en(g, 50.500, `<text y="2.800" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="800" font-size="7.500" fill="${i % 7 ? '#4be38a' : '#eafff1'}" opacity="${n(0.500 + (i % 5) * 0.12)}">${'418{01;<>/'[i % 10]}</text>`)), 24) +
    rep(4, (g) => punto(g + 45, 62, `<g transform="rotate(${g})"><path d="M-7 0H0V7" fill="none" stroke="#4be38a" stroke-width="2.400" stroke-linecap="square"/></g>`)) +
    `<g transform="translate(60 8)"><path d="M-10-5L-5-2M10-5L5-2M-11 3H-6M11 3H6M-9 11L-5 7M9 11L5 7M-3-8L-5-12M3-8L5-12" stroke="#4be38a" stroke-width="1.700" stroke-linecap="round"/><ellipse cy="3" rx="6.500" ry="8" fill="#0d2416" stroke="#4be38a" stroke-width="1.800"/><circle cy="-6" r="3.400" fill="#4be38a"/><path d="M0-3V11M-6 2H6" stroke="#4be38a" stroke-width="1"/></g>`,
  'aura-secret-void': (k) => trazoAro(48, '#bb9af7', 17, 'opacity=".16"') + trazoAro(47, '#05040b', 13) +
    gira(rep(5, (g) => arco(52, g, g + 46, '#6c4ab8', 2.400, 'opacity=".9"') + arco(48, g + 30, g + 62, '#bb9af7', 1, 'opacity=".75"')), 11) +
    gira(rep(22, (g, i) => punto(g, 43 + (i * 7) % 14, `<circle r="${n(0.500 + (i % 3) * 0.45)}" fill="#f4f0ff"/>`)), 18, true) + late(trazoAro(55.500, '#bb9af7', 1.100, 'stroke-dasharray="40 30"'), 3) +
    aro(k, 41.500, 1.600, 'amatista') +
    `<g transform="translate(60 9)"><path d="M-14 0Q0-13 14 0Q0 13-14 0Z" fill="#05040b" stroke="${TINTA}" stroke-width="3"/><path d="M-14 0Q0-13 14 0Q0 13-14 0Z" fill="#140d28" stroke="#c9a8ff" stroke-width="1.300"/><circle r="5.200" fill="${k.mp('amatista')}"/><ellipse rx="1.500" ry="4.600" fill="#05040b"/><circle cx="1.800" cy="-2" r="1.200" fill="#fff"/></g>`,
  'aura-divine-moon': (k) => late(trazoAro(50, '#f1ecff', 11, 'opacity=".18"'), 4) + aro(k, 43.500, 3.400, 'plata') + trazoAro(49, '#d6dcf5', 0.800, 'stroke-dasharray="1 4"') +
    `<g transform="translate(96 24)"><path d="M5-18A18 18 0 1 0 19 7A15 15 0 0 1 5-18Z" fill="#fff3c4" stroke="${TINTA}" stroke-width="1.400"/><circle cx="-6" cy="4" r="2.600" fill="#e8d69a"/><circle cx="0" cy="11" r="1.600" fill="#e8d69a"/><circle cx="-9" cy="-5" r="1.200" fill="#e8d69a"/></g>` +
    [[150, 'M0-4A4 4 0 0 0 0 4A2 4 0 0 0 0-4Z'], [168, 'M0-4A4 4 0 0 0 0 4Z'], [192, 'M0-4A4 4 0 0 0 0 4A2 4 0 0 1 0-4Z'], [212, 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4Z']].map(([g, d]) => punto(g, 52, `<circle r="4" fill="#3a3566" stroke="#d6dcf5" stroke-width=".8"/><path d="${d}" fill="#fff3c4"/>`)).join('') +
    `<g transform="translate(60 106)">${[[-56, '#d9c8ff'], [56, '#d9c8ff'], [-28, '#eee4ff'], [28, '#eee4ff'], [0, '#fff']].map(([a, c]) => `<path d="M0 4C-6 0-6-9 0-14C6-9 6 0 0 4Z" fill="${c}" stroke="#6a52a8" stroke-width=".9" transform="rotate(${a})"/>`).join('')}<path d="M-14 4Q0 11 14 4Z" fill="#5fb89a" stroke="${TINTA}" stroke-width=".9"/></g>` +
    rep(6, (g, i) => late(en(g + 8, 57, destello(0.450 + (i % 2) * 0.3)), 2.200, i * 0.35)),
  'aura-bride-time': (k) => rep(30, (g) => en(g, 49.500, '<circle r="5.400" fill="#fff" fill-opacity=".8" stroke="#c9b8d8" stroke-width=".7"/><circle r="1.500" fill="none" stroke="#b79ac8" stroke-width=".7"/>')) +
    trazoAro(46.500, '#fff', 6) + aro(k, 43, 3.400, 'oroRosa') + romanos(47.800, '#8c2040', 4.600) +
    [[150, 1.150], [30, 1.150], [270, 1.300]].map(([g, s]) => punto(g, 50, `<g transform="scale(${s})"><g transform="translate(-9 3) rotate(196)">${hoja('#8cc455', '#3f7a3a', 0.800)}</g><g transform="translate(9 3) rotate(-16)">${hoja('#8cc455', '#3f7a3a', 0.800)}</g><circle r="7.500" fill="#b3203f" stroke="${TINTA}" stroke-width="1"/><path d="M-6 1C-6-5 4-7 6-1C7 4 1 7-3 4C-5 1-2-3 2-2C4 0 2 3 0 2C-1 1 0 0 1 0" fill="none" stroke="#ff9aae" stroke-width="1.100" stroke-linecap="round"/></g>`)).join('') +
    `<g transform="translate(60 108)" fill="none"><circle cx="-5" r="7" stroke="${TINTA}" stroke-width="4.400"/><circle cx="5" r="7" stroke="${TINTA}" stroke-width="4.400"/><circle cx="-5" r="7" stroke="${k.mp('oro')}" stroke-width="2.400"/><circle cx="5" r="7" stroke="${k.mp('plata')}" stroke-width="2.400"/></g>` + `<g transform="translate(55 99)">${gema('diamante', 0.700)}</g>` +
    gira(rep(6, (g, i) => punto(g + 10, 58 + (i % 2) * 3, `<path transform="rotate(${g})" d="M0 4C-5 1-4-5 0-3C4-5 5 1 0 4Z" fill="#e5455f" stroke="#7a0f2c" stroke-width=".7"/>`)), 22)
};

export function marco(id) {
  const dibujo = DIBUJOS[id];
  if (!dibujo) return '';
  const k = kit();
  const cuerpo = dibujo(k);
  return `<svg class="marco-svg" viewBox="0 0 120 120" overflow="visible" aria-hidden="true">${k.defs()}${cuerpo}</svg>`;
}

export const tieneMarco = (id) => Boolean(DIBUJOS[id]);
export const idsDeMarcos = Object.keys(DIBUJOS);

// ---------- Retratos ----------

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function urlSegura(url) {
  const u = String(url || '').trim();
  if (!u) return '';
  if (/^data:image\/(png|jpe?g|gif|webp|bmp);base64,[a-z0-9+/=\s]+$/i.test(u)) return u;
  if (/^https?:\/\//i.test(u)) return u;
  if (/^(\.\/)?assets\/[\w\-./ %]+\.(png|jpe?g|gif|webp|svg)$/i.test(u)) return u;
  return '';
}

function huella(texto) {
  let h = 2166136261;
  for (const c of String(texto)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
}

// Retrato por defecto: un paisaje distinto para cada nombre, con su inicial.
export function retratoPorDefecto(nombre = '?') {
  const h = huella(nombre);
  const id = `rd${++serie}`;
  const [alto, bajo] = [['#171b48', '#7a52a8'], ['#2a1648', '#c4587e'], ['#0c2a40', '#38998e'], ['#341233', '#cf6a50'], ['#13224a', '#5088c4'], ['#221a3c', '#8a63ad']][h % 6];
  const astro = ['#ffd98a', '#ff8f6e', '#f6f2ff', '#ffc9da', '#a8f4da'][(h >> 3) % 5];
  const inicial = [...String(nombre).trim()][0]?.toUpperCase() || '?';
  const x = 20 + ((h >> 4) % 40), y = 17 + ((h >> 9) % 10), r = 9 + ((h >> 13) % 5);
  const estrellas = Array.from({ length: 12 }, (_, i) => `<circle cx="${((h >> (i % 17)) + i * 29) % 80}" cy="${((h >> (i % 11)) + i * 13) % 36}" r="${0.500 + (i % 3) * 0.25}" fill="#fff" opacity=".8"/>`).join('');
  const lugar = (h >> 7) % 2
    ? '<path d="M50 68V54M66 68V54M46 54H70M48 58H68M44 50Q58 54 72 50" stroke="#e8485c" stroke-width="2.400" fill="none" stroke-linecap="round"/>'
    : '<g fill="#1a1636" stroke="#ffd27a" stroke-width=".5"><path d="M52 68V60H64V68ZM47 60Q58 57 69 60L65 56H51ZM53 56V50H63V56ZM49 50Q58 47 67 50L63 46H53ZM55 46V41H61V46ZM52 41Q58 39 64 41L58 36Z"/></g>';
  return `<svg viewBox="0 0 80 80" aria-hidden="true">
<defs><linearGradient id="${id}-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${alto}"/><stop offset=".85" stop-color="${bajo}"/></linearGradient></defs>
<rect width="80" height="80" fill="url(#${id}-c)"/>${estrellas}
<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="${astro}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${astro}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.25}" r="${r * 0.22}" fill="#000" opacity=".08"/>
<path d="M-6 66L26 34Q30 31 34 34L68 66Z" fill="#3b3c7c" stroke="#8f93d0" stroke-width=".7"/><path d="M20 40L26 34Q30 31 34 34L41 41L37 39L34 44L30 39L26 45L24 39Z" fill="#f4f6ff"/>
<path d="M-4 62Q14 48 32 60T62 56T84 52V84H-4Z" fill="#262558"/>${lugar}
<path d="M-4 68Q22 62 44 68T84 66V84H-4Z" fill="#141334"/><path d="M8 72h18M40 75h24M20 78h14M58 70h12" stroke="${astro}" stroke-width=".9" opacity=".5" stroke-linecap="round"/>
<path d="M82 6Q64 8 54 18M68 10Q66 18 60 24" stroke="#3a1c30" stroke-width="2.200" fill="none" stroke-linecap="round"/>${[[55, 18, 3.6], [64, 11, 4.2], [74, 8, 3.2], [60, 24, 2.8]].map(([fx, fy, fr]) => `<g transform="translate(${fx} ${fy})">${flor(fr)}</g>`).join('')}
<text x="40" y="54" text-anchor="middle" font-family="'Zen Kaku Gothic New',system-ui,sans-serif" font-size="31" font-weight="900" fill="#fff" stroke="${TINTA}" stroke-width="4.500" stroke-linejoin="round" paint-order="stroke">${esc(inicial)}</text></svg>`;
}

/** HTML de un retrato con su marco. `talla` en px. */
export function retrato(usuario, talla = 56, { conMarco = true, aura } = {}) {
  const nombre = usuario?.name || usuario?.userName || '?';
  const src = urlSegura(usuario?.avatar || usuario?.userAvatar);
  const id = aura !== undefined ? aura : usuario?.equippedAura;
  const cara = src
    ? `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">`
    : retratoPorDefecto(nombre);
  return `<span class="retrato" style="--talla:${talla}px"><span class="retrato-cara">${cara}</span>${conMarco && id ? marco(id) : ''}</span>`;
}
