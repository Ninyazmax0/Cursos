// Logros como medallas esmaltadas: cada rareza tiene su propia forma, metal y esmalte.
// Aqui vive tambien la marca de la academia.
import { trazo } from './iconos.js';

export const RAREZAS = {
  common: { nombre: 'Común', tinta: '#73daca', fondo: '#163038' },
  rare: { nombre: 'Raro', tinta: '#7aa2f7', fondo: '#1c2650' },
  epic: { nombre: 'Épico', tinta: '#bb9af7', fondo: '#2f2350' },
  legendary: { nombre: 'Legendario', tinta: '#f06a82', fondo: '#431c2e' },
  secret: { nombre: 'Secreto', tinta: '#e8bd6f', fondo: '#3d2f18' }
};

const ICONO_POR_LOGRO = {
  first_login: 'puerta', first_blood: 'bicho', profile_updated: 'editar', explorer: 'brujula', polyglot_starter: 'globo',
  novice_dev: 'codigo', half_way: 'mapa', bug_master: 'bicho', arcade_master: 'mando', web_expert: 'codigo', web_master: 'globo',
  python_master: 'serpiente', ruby_expert: 'gema', ruby_master: 'gema', db_expert: 'base', db_master: 'base', quiz_genius: 'pista',
  sandbox_explorer: 'terminal', buyer: 'tienda', collector: 'estrella', social_butterfly: 'gente', secret_void: 'ojo',
  secret_nature: 'fuego', streak_3: 'fuego', streak_7: 'calendario', steven_moon: 'luna', marriage_contract: 'corazon',
  founder_stalker: 'buscar', pixel_perfect: 'diana', dream_architect: 'certificado', coffee_overdose: 'taza', bug_lord: 'bicho',
  frontend_god: 'espejo', backend_queen: 'terminal', database_keeper: 'base', logic_master: 'diana', server_whisperer: 'mensaje',
  security_protocol: 'escudo'
};

const TINTA = '#17112b';
let serie = 0;

const n = (v) => Math.round(v * 10) / 10;
const pol = (r, g, cy = 50) => [n(50 + r * Math.cos(g * Math.PI / 180)), n(cy + r * Math.sin(g * Math.PI / 180))];
const rep = (veces, fn) => Array.from({ length: veces }, (_, i) => fn((360 / veces) * i, i)).join('');

/** Silueta de flor o estrella: `puntas` salientes entre los radios r1 (valle) y r2 (punta). */
function silueta(puntas, r1, r2, redonda = true, cy = 46) {
  const paso = 360 / puntas;
  let d = `M${pol(r1, -90 - paso / 2, cy)}`;
  for (let i = 0; i < puntas; i++) {
    const a = -90 + i * paso;
    d += redonda
      ? `C${pol(r2 * 1.04, a - paso * 0.36, cy)} ${pol(r2 * 1.04, a + paso * 0.36, cy)} ${pol(r1, a + paso / 2, cy)}`
      : `L${pol(r2, a, cy)}L${pol(r1, a + paso / 2, cy)}`;
  }
  return d + 'Z';
}

// Forma exterior, metal y esmalte de cada rareza.
const ESTILOS = {
  common: { forma: () => silueta(8, 40, 41.500, true), metal: ['#ffe9c8', '#d79a55', '#7a461c', '#f3bd80'], esmalte: ['#59c3ae', '#1b6f70', '#0c3040'], pipas: 1 },
  rare: { forma: () => silueta(12, 39, 43, true), metal: ['#ffffff', '#b9c6ea', '#515d8e', '#e9eeff'], esmalte: ['#72a6ff', '#2c4cb4', '#111c56'], pipas: 2 },
  epic: { forma: () => silueta(8, 36, 46, true), metal: ['#fff4d6', '#e7b4f4', '#5a2e8c', '#ffd99a'], esmalte: ['#b183ff', '#5b2fa6', '#1f0e48'], pipas: 3, cintas: ['#7a45c8', '#4c2590'] },
  legendary: { forma: () => silueta(20, 37, 47, false), metal: ['#fffbe0', '#f7c64c', '#93590c', '#ffe793'], esmalte: ['#ff6b7e', '#b01f45', '#4a0a24'], pipas: 4, cintas: ['#d63a52', '#8c1533'] },
  secret: { forma: () => silueta(6, 39, 45, false), metal: ['#fff2c4', '#d9a945', '#6e4a0c', '#ffdf8c'], esmalte: ['#4a3a78', '#1a1233', '#07040f'], pipas: 0, cintas: ['#2a2348', '#140f28'] }
};

const cinta = ([claro, oscuro]) => [1, -1].map((s) => `<g transform="translate(50 0) scale(${s} 1)">` +
  `<path d="M4 64L26 68L30 97L21 91L14 98L2 70Z" fill="${claro}" stroke="${TINTA}" stroke-width="1.600" stroke-linejoin="round"/>` +
  `<path d="M9 68L18 92M20 70L24 88" stroke="${oscuro}" stroke-width="3.200" fill="none"/></g>`).join('');

const laurel = (color, borde) => [1, -1].map((s) => `<g transform="translate(50 46) scale(${s} 1)">` +
  [[20, 0], [38, 1], [56, 2], [74, 3]].map(([g, i]) => `<g transform="rotate(${g}) translate(0 33.500) rotate(${-24 - i * 3})"><path d="M-5.500 0C-2-4 3-4 6.500 0C3 4-2 4-5.500 0Z" fill="${color}" stroke="${borde}" stroke-width=".8"/><path d="M-4.500 0H5" stroke="${borde}" stroke-width=".5"/></g>`).join('') + '</g>').join('');

const joya = (x, y, r, claro, medio) => `<g transform="translate(${x} ${y})"><circle r="${r + 1.200}" fill="#ffe391" stroke="${TINTA}" stroke-width=".9"/><circle r="${r}" fill="${medio}"/><path d="M${-r} 0L0 ${-r}L${r} 0Z" fill="${claro}" opacity=".75"/><circle cx="${-r * 0.3}" cy="${-r * 0.4}" r="${r * 0.28}" fill="#fff"/></g>`;

const brillo = (x, y, s, color = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-6C.6-2 2-.6 6 0C2 .6.6 2 0 6C-.6 2-2 .6-6 0C-2-.6-.6-2 0-6Z" fill="${color}"/>`;

const olasEsmalte = (() => {
  let d = '';
  for (let fila = 0; fila < 8; fila++) {
    const y = 26 + fila * 7.5, desfase = fila % 2 ? 6 : 0;
    for (let x = 18 + desfase; x <= 82; x += 12) d += `M${x - 6} ${y}a6 6 0 0 1 12 0M${x - 3.6} ${y}a3.6 3.6 0 0 1 7.2 0`;
  }
  return d;
})();

/** Medalla de un logro. `obtenido` false la muestra en piedra, con candado. */
export function sello(logro, obtenido = true, { clase = '' } = {}) {
  const rareza = ESTILOS[logro.rarity] ? logro.rarity : 'common';
  const e = ESTILOS[rareza];
  const forma = e.forma();
  if (!obtenido) {
    return `<svg class="sello apagado ${clase}" viewBox="0 0 100 100" aria-hidden="true">` +
      `<path d="${forma}" fill="var(--indigo)" stroke="var(--borde-fuerte)" stroke-width="2.400" stroke-linejoin="round"/>` +
      `<circle cx="50" cy="46" r="29" fill="none" stroke="var(--borde-fuerte)" stroke-width="1.600" stroke-dasharray="2 4" stroke-linecap="round"/>` +
      `<g transform="translate(29 25) scale(1.750)" fill="none" stroke="var(--borde-fuerte)" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="${trazo('candado')}"/></g></svg>`;
  }
  const id = `sl${++serie}`;
  const icono = trazo(ICONO_POR_LOGRO[logro.id] || 'estrella');
  const [m1, m2, m3, m4] = e.metal;
  const [c1, c2, c3] = e.esmalte;

  let detras = e.cintas ? cinta(e.cintas) : '';
  if (rareza === 'legendary') detras += `<g stroke="#ffe391" stroke-width="1.400" stroke-linecap="round" opacity=".85">${rep(20, (g) => `<path d="M${pol(45, g + 9, 46)}L${pol(50, g + 9, 46)}"/>`)}</g>`;

  let delante = '';
  if (rareza === 'common') delante = rep(20, (g) => { const [x, y] = pol(34, g, 46); return `<circle cx="${x}" cy="${y}" r="1.500" fill="${m1}" stroke="${m3}" stroke-width=".6"/>`; });
  if (rareza === 'rare') delante = rep(12, (g) => `<path d="M${pol(31.500, g - 90, 46)}L${pol(39, g - 90, 46)}" stroke="${m3}" stroke-width="1.200" stroke-linecap="round"/>`) + rep(4, (g) => joya(...pol(34.500, g - 45, 46), 2.200, '#cde9ff', '#3f7ef0'));
  if (rareza === 'epic') delante = rep(4, (g) => joya(...pol(36, g - 90, 46), 3.200, '#efe0ff', '#9a62e8')) + rep(4, (g) => joya(...pol(34, g - 45, 46), 1.600, '#ffd6ec', '#ff6ab0'));
  if (rareza === 'legendary') delante = laurel('#ffe391', '#93590c') + joya(50, 11, 4.200, '#ffd8d4', '#e5314f') + brillo(20, 20, 1) + brillo(83, 32, 0.700) + brillo(72, 9, 0.550);
  if (rareza === 'secret') delante = `<path d="M22 56c-2-6 6-8 8-4c1-7 11-6 10 0M62 30c0-6 9-7 10-2c5-2 8 3 5 6" fill="none" stroke="#e8bd6f" stroke-width="1.300" stroke-linecap="round"/>` +
    '<path d="M71 13A8 8 0 1 0 81 22A6.500 6.500 0 0 1 71 13Z" fill="#fff3c4"/>' + brillo(24, 24, 0.900, '#ffe391') + brillo(78, 66, 0.650, '#ffe391') + brillo(36, 14, 0.500, '#ffe391');

  let pipas = '';
  for (let i = 0; i < e.pipas; i++) pipas += `<path transform="translate(${n(50 + (i - (e.pipas - 1) / 2) * 8)} 83)" d="M0-3.600L3.400 0L0 3.600L-3.400 0Z" fill="url(#${id}-m)" stroke="${TINTA}" stroke-width="1"/>`;

  return `<svg class="sello ${clase}" viewBox="0 0 100 100" aria-hidden="true">
<defs><linearGradient id="${id}-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m1}"/><stop offset=".34" stop-color="${m2}"/><stop offset=".62" stop-color="${m3}"/><stop offset=".82" stop-color="${m4}"/><stop offset="1" stop-color="${m2}"/></linearGradient>
<radialGradient id="${id}-e" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>
<clipPath id="${id}-r"><circle cx="50" cy="46" r="27"/></clipPath></defs>
${detras}<path d="${forma}" fill="${TINTA}" opacity=".45" transform="translate(1.500 2.500)"/>
<path d="${forma}" fill="url(#${id}-m)" stroke="${TINTA}" stroke-width="2.200" stroke-linejoin="round"/>
<circle cx="50" cy="46" r="31" fill="url(#${id}-m)" stroke="${m3}" stroke-width="1"/>
<circle cx="50" cy="46" r="27" fill="url(#${id}-e)" stroke="${TINTA}" stroke-width="1.800"/>
<g clip-path="url(#${id}-r)"><path d="${olasEsmalte}" fill="none" stroke="${c1}" stroke-width=".8" opacity=".35"/></g>
<circle cx="50" cy="46" r="24.500" fill="none" stroke="${m4}" stroke-width=".8" opacity=".75"/>
<g transform="translate(32 28) scale(1.500)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${icono}" stroke="${TINTA}" stroke-width="3.800" transform="translate(.6 .9)"/><path d="${icono}" stroke="url(#${id}-e)" stroke-width="3.200"/><path d="${icono}" stroke="#fff6dc" stroke-width="1.900"/></g>
<path d="M29 40C31 28 41 22 52 22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/><circle cx="56.500" cy="22.800" r="1.400" fill="#fff" opacity=".55"/>
${delante}${pipas}</svg>`;
}

/** Marca de la academia: la tetera de porcelana sobre un sello de laca roja. */
export function marcaAcademia(clase = '') {
  const id = `mk${++serie}`;
  const pot = 'M28 49C31 42 39 40 52 40S73 42 76 49C82 55 83 65 78 72C72 80 63 82 52 82S32 80 26 72C21 65 22 55 28 49Z';
  const esquinas = [[14, 14, 0], [86, 14, 90], [86, 86, 180], [14, 86, 270]].map(([x, y, g]) => `<path transform="translate(${x} ${y}) rotate(${g})" d="M0 9V3Q0 0 3 0H9M3.500 7V5Q3.500 3.500 5 3.500H7" fill="none" stroke="#ffe391" stroke-width="1.600" stroke-linecap="round"/>`).join('');
  return `<svg class="marca ${clase}" viewBox="0 0 100 100" role="img" aria-label="Status Code 418">
<defs><linearGradient id="${id}-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7d8c"/><stop offset=".45" stop-color="#d9304f"/><stop offset="1" stop-color="#7c0f2e"/></linearGradient>
<linearGradient id="${id}-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset=".4" stop-color="#f3c356"/><stop offset=".7" stop-color="#a86d18"/><stop offset="1" stop-color="#ffe391"/></linearGradient>
<radialGradient id="${id}-p" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef0ff"/><stop offset="1" stop-color="#a9ade0"/></radialGradient></defs>
<rect x="3" y="3" width="94" height="94" rx="25" fill="url(#${id}-l)" stroke="${TINTA}" stroke-width="2.500"/>
<rect x="8.500" y="8.500" width="83" height="83" rx="20" fill="none" stroke="url(#${id}-o)" stroke-width="2.200"/>${esquinas}
<path d="M43 26C36 20 48 17 43 10M55 27C48 20 62 17 55 8M66 27C62 22 70 19 66 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
<path d="M29 54C16 48 9 57 14 66C17 73 24 73 30 70" fill="none" stroke="${TINTA}" stroke-width="8.500" stroke-linecap="round"/><path d="M29 54C16 48 9 57 14 66C17 73 24 73 30 70" fill="none" stroke="url(#${id}-o)" stroke-width="5" stroke-linecap="round"/>
<path d="M74 61C82 59 83 50 90 44L95 48C89 53 91 69 73 74Z" fill="url(#${id}-p)" stroke="${TINTA}" stroke-width="2.200" stroke-linejoin="round"/>
<path d="${pot}" fill="url(#${id}-p)" stroke="${TINTA}" stroke-width="2.400"/>
<path d="M25 70C33 66 41 69 52 70S72 68 79 70C73 78 64 81 52 81S31 78 25 70Z" fill="#33459c"/><path d="M31 74a4 4 0 0 1 8 0a4 4 0 0 1 8 0a4 4 0 0 1 8 0a4 4 0 0 1 8 0a4 4 0 0 1 8 0" fill="none" stroke="#dfe6ff" stroke-width="1"/>
<path d="M25 70C33 66 41 69 52 70S72 68 79 70" fill="none" stroke="url(#${id}-o)" stroke-width="2"/>
<path d="M34 42C39 35 65 35 70 42C60 45 44 45 34 42Z" fill="url(#${id}-p)" stroke="${TINTA}" stroke-width="2.200" stroke-linejoin="round"/>
<circle cx="52" cy="33" r="4.600" fill="url(#${id}-o)" stroke="${TINTA}" stroke-width="1.800"/>
<path d="M31 52C27 57 27 62 29 66" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<text x="52" y="65" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="800" font-size="16.500" fill="#b51d44">418</text></svg>`;
}
