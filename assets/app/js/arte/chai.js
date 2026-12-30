// Chai, la tetera de la academia (HTTP 418: "I'm a teapot"). Porcelana pintada a mano, en SVG.
let serie = 0;

const TINTA = '#231a3d';

// Ojo abierto: iris con degradado y dos brillos.
const ojo = (id, x, y, r = 8, dx = 0, dy = 0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.28}" fill="url(#${id}-ojo)" stroke="${TINTA}" stroke-width="1.6"/>` +
  `<circle cx="${x + r * 0.34 + dx}" cy="${y - r * 0.5 + dy}" r="${r * 0.4}" fill="#fff"/>` +
  `<circle cx="${x - r * 0.34 + dx}" cy="${y + r * 0.52 + dy}" r="${r * 0.19}" fill="#fff" opacity=".9"/>` +
  `<path d="M${x - r * 0.6} ${y + r * 0.82}q${r * 0.6} ${r * 0.34} ${r * 1.2} 0" fill="none" stroke="#b9a6ff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`;

const trazo = (d, ancho = 4.2) => `<path d="${d}" fill="none" stroke="${TINTA}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round"/>`;

// Pestanas en la comisura de cada ojo
const pestanas = trazo('M71 105l-6-3M139 105l6-3', 2.6);

const OJOS = {
  feliz: (id) => ojo(id, 81, 112) + ojo(id, 129, 112) + pestanas,
  guino: (id) => trazo('M72 113q9-11 18 0') + ojo(id, 129, 112) + trazo('M72 113l-5 1M139 105l6-3', 2.6),
  contento: () => trazo('M72 115q9-13 18 0M120 115q9-13 18 0'),
  dormido: () => trazo('M72 111q9 9 18 0M120 111q9 9 18 0') + trazo('M74 115l-3 4M81 116v4M136 115l3 4M129 116v4', 2),
  pensando: (id) => ojo(id, 82, 110, 7.6, -1, -1.5) + ojo(id, 130, 110, 7.6, -1, -1.5) + trazo('M69 96q11-7 23-2M121 90q11-4 21 5', 3.4),
  sorpresa: (id) => ojo(id, 80, 111, 10) + ojo(id, 130, 111, 10) + trazo('M70 90q10-6 19 0M121 90q10-6 19 0', 3),
  triste: (id) => ojo(id, 82, 115, 7) + ojo(id, 128, 115, 7) + trazo('M70 103l20-7M140 103l-20-7', 3.4) +
    '<path d="M71 124c-4 6-6 9-6 12a4.500 4.500 0 0 0 9 0c0-3-1-6-3-12z" fill="#9fd8ff" stroke="#3a6fb0" stroke-width="1.4"/>'
};

const BOCAS = {
  feliz: trazo('M97 128q8 8 16 0', 3.6),
  guino: `<path d="M95 126q10 16 21 0z" fill="#7a1d3a" stroke="${TINTA}" stroke-width="2.6" stroke-linejoin="round"/><path d="M100 133q5-4 11 0q-5 5-11 0z" fill="#ff8fa6"/>`,
  contento: `<path d="M94 124q11 23 23 0z" fill="#7a1d3a" stroke="${TINTA}" stroke-width="2.8" stroke-linejoin="round"/><path d="M99 135q7-6 13 0q-6 7-13 0z" fill="#ff8fa6"/>`,
  dormido: `<ellipse cx="105" cy="130" rx="4" ry="5" fill="#7a1d3a" stroke="${TINTA}" stroke-width="2"/><circle cx="116" cy="136" r="5.500" fill="#d6ecff" stroke="#6a9bd0" stroke-width="1.200" opacity=".85"/>`,
  pensando: trazo('M97 131q8-5 17-1', 3.6),
  sorpresa: `<ellipse cx="105" cy="132" rx="6.500" ry="8.500" fill="#7a1d3a" stroke="${TINTA}" stroke-width="2.600"/>`,
  triste: trazo('M96 134q9-10 18 0', 3.6)
};

function vapor(animo, id) {
  const hebra = (clase, d, ancho) => `<path class="${clase}" d="${d}" fill="none" stroke="url(#${id}-vapor)" stroke-width="${ancho}" stroke-linecap="round"/>`;
  if (animo === 'sorpresa') return `<g fill="#ff8b4d" stroke="${TINTA}" stroke-width="2"><path d="M146 14l12 2-9 26h-6z"/><circle cx="143" cy="52" r="5"/><path d="M164 30l10 4-13 18-4-3z"/><circle cx="154" cy="60" r="4"/></g>` + hebra('v2', 'M106 46c-8-10 8-16 0-30', 6);
  if (animo === 'dormido') return `<g fill="#bfc8ff" stroke="${TINTA}" stroke-width="1.600" stroke-linejoin="round"><path d="M138 40h18v5l-11 11h11v6h-19v-5l11-11h-10z"/><path d="M164 16h13v4l-8 8h8v4h-14v-4l8-8h-7z"/><path d="M182 2h9v3l-5 5h5v3h-10v-3l5-5h-4z"/></g>`;
  return hebra('v1', 'M86 50c-13-9 9-16 0-27c-6-8 3-13 5-16', 5.500) + hebra('v2', 'M106 44c-14-10 12-19 0-31c-7-7 1-11 6-11', 7) + hebra('v3', 'M126 50c-11-8 9-15 1-26c-5-7 2-11 6-13', 5) +
    '<path d="M70 34c-5-4 1-10 5-6M141 30c6-3 8 5 2 7" fill="none" stroke="#dfe4ff" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>';
}

const CUERPO = 'M51 84c5-12 26-18 54-18s49 6 54 18c14 15 19 34 13 55-7 24-28 38-67 38s-60-14-67-38c-6-21-1-40 13-55z';

export function chai(animo = 'feliz', { titulo = 'Chai, la tetera', clase = '' } = {}) {
  const a = OJOS[animo] ? animo : 'feliz';
  const id = `chai${++serie}`;
  let olas = '';
  for (const [y, desfase, r] of [[170, 0, 12], [158, 12, 12], [147, 0, 10]]) {
    for (let x = 30 + desfase; x <= 186; x += 24) olas += `M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0M${x - r * 0.62} ${y}a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 1.24} 0M${x - r * 0.25} ${y}a${r * 0.25} ${r * 0.25} 0 0 1 ${r * 0.5} 0`;
  }
  const flor = (x, y, r, c = '#ff9fc0') => [0, 72, 144, 216, 288].map((g) => `<ellipse cx="${x}" cy="${y - r * 0.62}" rx="${r * 0.44}" ry="${r * 0.66}" fill="${c}" stroke="#a8366a" stroke-width=".8" transform="rotate(${g} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * 0.28}" fill="#ffd86b"/>`;
  return `<svg class="chai ${clase}" viewBox="0 0 210 200" role="img" aria-label="${titulo}">
<defs>
  <radialGradient id="${id}-p" cx=".34" cy=".3" r=".86"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eef0ff"/><stop offset=".82" stop-color="#c3c8f2"/><stop offset="1" stop-color="#8f93d0"/></radialGradient>
  <linearGradient id="${id}-azul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a7ae0"/><stop offset="1" stop-color="#232a74"/></linearGradient>
  <linearGradient id="${id}-oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#f0bc4e"/><stop offset=".75" stop-color="#a86d18"/><stop offset="1" stop-color="#ffd978"/></linearGradient>
  <linearGradient id="${id}-ojo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140b26"/><stop offset=".55" stop-color="#2b1b55"/><stop offset="1" stop-color="#6a52d6"/></linearGradient>
  <linearGradient id="${id}-vapor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8ebff" stop-opacity=".95"/><stop offset="1" stop-color="#e8ebff" stop-opacity=".1"/></linearGradient>
  <clipPath id="${id}-r"><path d="${CUERPO}"/></clipPath>
</defs>
<ellipse cx="105" cy="184" rx="80" ry="13" fill="#7a1f36"/>
<ellipse cx="105" cy="182" rx="80" ry="12" fill="#b4304c" stroke="${TINTA}" stroke-width="2.500"/>
<ellipse cx="105" cy="181" rx="70" ry="9" fill="none" stroke="url(#${id}-oro)" stroke-width="2"/>
<ellipse cx="105" cy="178" rx="58" ry="7" fill="#3a0f24" opacity=".45"/>
<g class="chai-cuerpo">
  <g opacity=".95">${vapor(a, id)}</g>
  <path d="M52 93c-22-6-40 4-42 25-1 17 12 31 36 34" fill="none" stroke="${TINTA}" stroke-width="17" stroke-linecap="round"/>
  <path d="M52 93c-22-6-40 4-42 25-1 17 12 31 36 34" fill="none" stroke="#d9a55c" stroke-width="12" stroke-linecap="round"/>
  <path d="M52 93c-22-6-40 4-42 25-1 17 12 31 36 34" fill="none" stroke="#8a5a26" stroke-width="12" stroke-dasharray="2 7"/>
  <path d="M46 89c-18-3-31 6-34 21" fill="none" stroke="#ffe0a8" stroke-width="2.500" stroke-linecap="round" opacity=".8"/>
  <path d="M156 122c14-3 18-18 27-30 5-7 13-8 19-4-9 7-9 18-13 31-5 18-18 29-36 29z" fill="url(#${id}-p)" stroke="${TINTA}" stroke-width="3.500" stroke-linejoin="round"/>
  <path d="M183 92c5-7 13-8 19-4-6 4-13 6-19 4z" fill="url(#${id}-oro)" stroke="${TINTA}" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M165 135c10-6 13-20 21-31" fill="none" stroke="#5a7ae0" stroke-width="2" stroke-linecap="round" opacity=".75"/>
  <g stroke="${TINTA}" stroke-width="2.800" fill="#c9cdf2"><path d="M70 170c-6 2-9 7-6 11h17c2-4 1-8-2-9z"/><path d="M140 170c6 2 9 7 6 11h-17c-2-4-1-8 2-9z"/></g>
  <path d="${CUERPO}" fill="url(#${id}-p)"/>
  <g clip-path="url(#${id}-r)">
    <path d="M20 150c22-12 44-8 66-2 30 9 62 8 104-8v50H20z" fill="url(#${id}-azul)"/>
    <path d="${olas}" fill="none" stroke="#dfe6ff" stroke-width="1.700" opacity=".85"/>
    <path d="M20 150c22-12 44-8 66-2 30 9 62 8 104-8" fill="none" stroke="url(#${id}-oro)" stroke-width="3.500"/>
    <path d="M168 76c16 26 14 70-14 108h40V76z" fill="#4a4a9a" opacity=".22"/>
    <path d="M52 94c-10 14-13 33-7 50" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>
    <path d="M61 86l3-2" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>
  </g>
  <path d="M148 98c8 8 16 10 20 22M156 104c4-6 8-6 12-4" fill="none" stroke="#3a4aa8" stroke-width="2.200" stroke-linecap="round"/>
  ${flor(158, 103, 7)}${flor(167, 124, 5.500)}${flor(47, 143, 5)}
  <path d="${CUERPO}" fill="none" stroke="${TINTA}" stroke-width="4"/>
  <path d="M57 80c14 8 82 8 96 0" fill="none" stroke="url(#${id}-oro)" stroke-width="3.500" stroke-linecap="round"/>
  <path d="M61 75c8-16 25-21 44-21s36 5 44 21c-13 7-75 7-88 0z" fill="url(#${id}-p)" stroke="${TINTA}" stroke-width="3.500" stroke-linejoin="round"/>
  <path d="M70 70c8 4 62 4 70 0" fill="none" stroke="url(#${id}-azul)" stroke-width="5" stroke-linecap="round"/>
  <path d="M74 70h62" stroke="#dfe6ff" stroke-width="1.600" stroke-dasharray="1 6" stroke-linecap="round"/>
  <path d="M76 63c6-4 12-5 18-5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".9"/>
  <ellipse cx="105" cy="55" rx="14" ry="4.500" fill="url(#${id}-oro)" stroke="${TINTA}" stroke-width="2.500"/>
  <g transform="translate(105 45)">${[0, 72, 144, 216, 288].map((g) => `<path d="M0 0C-9-3-10-13-4-13L0-10L4-13C10-13 9-3 0 0Z" fill="#ff7f9c" stroke="${TINTA}" stroke-width="2" stroke-linejoin="round" transform="rotate(${g})"/>`).join('')}<circle r="4" fill="url(#${id}-oro)" stroke="${TINTA}" stroke-width="1.600"/></g>
  <g class="chai-ojos">${OJOS[a](id)}</g>${BOCAS[a]}
  <g fill="#ff7f9c" opacity=".55"><ellipse cx="65" cy="128" rx="11" ry="6.500"/><ellipse cx="145" cy="128" rx="11" ry="6.500"/></g>
  <path d="M60 130l3-5M66 131l3-5M72 130l2-4M140 130l3-5M146 131l3-5M152 130l2-4" stroke="#d83f68" stroke-width="1.600" stroke-linecap="round" opacity=".7"/>
  <path d="M30 92c-7 3-10 9-8 15" fill="none" stroke="#d4344e" stroke-width="3" stroke-linecap="round"/>
  <g class="chai-borla" stroke="${TINTA}" stroke-width="1.600"><path d="M22 105c-6 0-8 7-4 10s10 1 10-4-2-6-6-6z" fill="#e8475f"/><path d="M18 114l-8 24c5 4 11 5 17 1l-4-25z" fill="#d4344e"/><path d="M14 137l3-14M20 140v-16" fill="none" stroke="#ffb0bd" stroke-width="1.200"/></g>
</g>
</svg>`;
}

export const animosChai = Object.keys(OJOS);
