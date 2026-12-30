// Animales: la serpiente del jardin, el dragon de la leyenda, grullas, carpas y un gato.
import { n, P, circulo, elipse, poli, linea, suave } from './pincel.js';
import { pieza } from './pieza.js';

const TAU = Math.PI * 2;
const hacia = (x, y, ang, r) => [x + Math.cos(ang) * r, y + Math.sin(ang) * r];

export const PIELES = {
  jade: { cuerpo: '#1fa184', luz: '#78e8bf', sombra: '#0b5c55', vientre: '#ffe9a6', vientre2: '#c99a3c', linea: '#052b2b', cresta: '#ff7a59', asta: '#f6d27a' },
  oro: { cuerpo: '#d99a2b', luz: '#ffe38a', sombra: '#8a4d12', vientre: '#fff1c2', vientre2: '#d9a441', linea: '#3a1405', cresta: '#e0484f', asta: '#fff0c0' }
};

/** Recorre la columna y devuelve puntos equidistantes con su normal. */
function muestrear(puntos, cuantos) {
  const denso = [];
  const en = (i) => puntos[Math.max(0, Math.min(puntos.length - 1, i))];
  for (let i = 0; i < puntos.length - 1; i++) {
    const [a, b, c, d] = [en(i - 1), en(i), en(i + 1), en(i + 2)];
    for (let k = 0; k < 24; k++) {
      const t = k / 24, t2 = t * t, t3 = t2 * t;
      denso.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
    }
  }
  denso.push(puntos[puntos.length - 1]);
  const largo = [0];
  for (let i = 1; i < denso.length; i++) largo.push(largo[i - 1] + Math.hypot(denso[i][0] - denso[i - 1][0], denso[i][1] - denso[i - 1][1]));
  const total = largo[largo.length - 1];
  const out = [];
  for (let i = 0, j = 0; i <= cuantos; i++) {
    const s = (total * i) / cuantos;
    while (j < denso.length - 2 && largo[j + 1] < s) j++;
    const a = denso[j], b = denso[j + 1], k = (s - largo[j]) / (largo[j + 1] - largo[j] || 1);
    const tx = b[0] - a[0], ty = b[1] - a[1], m = Math.hypot(tx, ty) || 1;
    out.push({ x: a[0] + tx * k, y: a[1] + ty * k, tx: tx / m, ty: ty / m, nx: -ty / m, ny: tx / m });
  }
  return { pts: out, total };
}

function cabeza(x, y, ang, s, p) {
  const espejado = Math.cos(ang) < 0;
  const giro = (ang * 180) / Math.PI;
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(giro)}) scale(${n(s)} ${n(espejado ? -s : s)})">` +
    // melena
    `<path d="M-4-14C-22-30-40-22-52-34C-44-18-34-16-30-10C-46-12-54-6-66-10C-52 2-38 0-28 2C-40 8-44 18-58 20C-38 24-22 18-8 12Z" fill="${p.cresta}" stroke="${p.linea}" stroke-width="2"/>` +
    // astas
    `<path d="M2-17C-6-32-18-38-32-46M-12-35C-12-44-18-50-24-52M10-18C8-30 0-40-8-48" fill="none" stroke="${p.asta}" stroke-width="4.500" stroke-linecap="round"/>` +
    // craneo y hocico
    `<path d="M-10-16C6-24 24-18 34-12C46-12 56-8 56 0C56 6 50 8 42 7L14 8C4 10-2 16-12 14C-20 6-20-8-10-16Z" fill="${p.cuerpo}" stroke="${p.linea}" stroke-width="2.200"/>` +
    // mandibula abierta
    `<path d="M14 8L40 9L50 15C42 22 26 24 12 20C4 18-4 16-10 13C0 14 6 12 14 8Z" fill="${p.vientre}" stroke="${p.linea}" stroke-width="2"/>` +
    `<path d="M16 9L38 10L36 15L18 15Z" fill="#5a0f22"/>` +
    `<path d="M20 8l3 6 3-6M32 8l3 6 3-6M44 7l2 5 3-5" fill="#fff" stroke="${p.linea}" stroke-width="0.800"/>` +
    // lengua
    `<path d="M26 14C44 18 54 14 62 18M62 18l9-3M62 18l8 6" fill="none" stroke="#ff4d6d" stroke-width="2.200" stroke-linecap="round"/>` +
    // brillo, ojo, ceja y nariz
    `<path d="M-6-13C8-19 22-14 32-9" fill="none" stroke="${p.luz}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M6-6Q16-14 27-6Q16 2 6-6Z" fill="#fff3a6" stroke="${p.linea}" stroke-width="1.800"/><ellipse cx="18" cy="-6" rx="2" ry="4.500" fill="#12060a"/><circle cx="20" cy="-8" r="1.300" fill="#fff"/>` +
    `<path d="M1-12Q16-22 31-10" fill="none" stroke="${p.linea}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="48" cy="-4" r="2.200" fill="${p.linea}"/>` +
    // bigotes
    `<path d="M50 0C70 2 72-18 90-22M46 4C60 20 58 38 76 46" fill="none" stroke="${p.asta}" stroke-width="2.200" stroke-linecap="round"/>` +
    `</g>`;
}

/**
 * Cuerpo escamado a lo largo de una columna de puntos.
 * `ancho` es el grosor mayor; la cola se afina sola.
 */
export function serpiente(puntos, { ancho = 34, piel = 'jade', conCabeza = true, cola = true, garras = false, escalaCabeza } = {}) {
  const p = PIELES[piel];
  const { pts, total } = muestrear(puntos, Math.max(40, Math.round(muestrear(puntos, 20).total / 7)));
  const N = pts.length - 1;
  const w = (i) => {
    const t = i / N;
    if (cola && t < 0.34) return ancho * (0.1 + 0.9 * Math.pow(t / 0.34, 0.8));
    return t > 0.88 ? ancho * (1 - (t - 0.88) * 1.6) : ancho;
  };
  const lado = (i, k) => [pts[i].x + pts[i].nx * w(i) * k, pts[i].y + pts[i].ny * w(i) * k];
  // El vientre mira hacia abajo en la mayor parte del recorrido.
  const abajo = pts.reduce((a, q) => a + q.ny, 0) >= 0 ? 1 : -1;
  const a = pts.map((_, i) => lado(i, 0.5 * abajo)), b = pts.map((_, i) => lado(i, -0.5 * abajo));
  const contorno = poli(a.concat(b.slice().reverse()));

  let espinas = '', escamas = '', luces = '', placas = '';
  for (let i = 3; i < N - 3; i += 3) {
    const q = pts[i], base = w(i);
    const [ex, ey] = lado(i, -0.47 * abajo);
    espinas += `M${n(ex - q.tx * base * 0.22)} ${n(ey - q.ty * base * 0.22)}Q${P([ex - q.nx * abajo * base * 0.34, ey - q.ny * abajo * base * 0.34])} ${P([ex - q.nx * abajo * base * 0.42 - q.tx * base * 0.34, ey - q.ny * abajo * base * 0.42 - q.ty * base * 0.34])}Q${P([ex, ey])} ${P([ex + q.tx * base * 0.2, ey + q.ty * base * 0.2])}Z`;
  }
  for (let i = 1; i < N - 1; i++) {
    const q = pts[i], base = w(i);
    if (base < 6) continue;
    for (const [k, desfase] of [[-0.3, 0], [-0.1, 0.5], [0.08, 0]]) {
      if ((i + (desfase ? 1 : 0)) % 2) continue;
      const [cx, cy] = lado(i, k * abajo);
      const r = base * 0.13;
      escamas += `M${P([cx + q.nx * r, cy + q.ny * r])}Q${P([cx - q.tx * r * 1.7, cy - q.ty * r * 1.7])} ${P([cx - q.nx * r, cy - q.ny * r])}`;
      if (k < -0.2) luces += `M${P([cx + q.nx * r * 0.6 + q.tx * 2, cy + q.ny * r * 0.6 + q.ty * 2])}Q${P([cx - q.tx * r, cy - q.ty * r])} ${P([cx - q.nx * r * 0.6 + q.tx * 2, cy - q.ny * r * 0.6 + q.ty * 2])}`;
    }
    if (i % 2 === 0) placas += `M${P(lado(i, 0.19 * abajo))}L${P(lado(i, 0.48 * abajo))}`;
  }
  const vientre = poli(pts.map((_, i) => lado(i, 0.18 * abajo)).concat(a.slice().reverse()));

  let patas = '';
  if (garras) {
    for (const t of [0.42, 0.74]) {
      const i = Math.round(N * t), q = pts[i];
      const h = lado(i, 0.3 * abajo);
      const codo = [h[0] + q.nx * abajo * ancho * 0.8 - q.tx * ancho * 0.4, h[1] + q.ny * abajo * ancho * 0.8 - q.ty * ancho * 0.4];
      const mano = [codo[0] + q.tx * ancho * 0.75, codo[1] + q.ty * ancho * 0.75 + ancho * 0.28];
      const ang = Math.atan2(mano[1] - codo[1], mano[0] - codo[0]);
      let unas = '';
      for (const g of [-0.8, 0, 0.8]) { const fin = hacia(mano[0], mano[1], ang + g, ancho * 0.45); unas += `M${P(mano)}Q${P(hacia(mano[0], mano[1], ang + g * 1.5, ancho * 0.34))} ${P(fin)}`; }
      patas += `<path d="M${P(h)}L${P(codo)}L${P(mano)}" fill="none" stroke="${p.linea}" stroke-width="${n(ancho * 0.34)}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${P(h)}L${P(codo)}L${P(mano)}" fill="none" stroke="${p.cuerpo}" stroke-width="${n(ancho * 0.24)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${unas}" fill="none" stroke="${p.asta}" stroke-width="${n(ancho * 0.09)}" stroke-linecap="round"/>`;
    }
  }

  let out = `<path d="${espinas}" fill="${p.cresta}" stroke="${p.linea}" stroke-width="1.400" stroke-linejoin="round"/>` + patas +
    `<path d="${contorno}" fill="${p.cuerpo}"/>` +
    `<path d="${linea(pts.map((_, i) => lado(i, -0.26 * abajo)))}" fill="none" stroke="${p.luz}" stroke-width="${n(ancho * 0.2)}" opacity=".45" stroke-linecap="round"/>` +
    `<path d="${vientre}" fill="${p.vientre}"/>` +
    `<path d="${linea(pts.map((_, i) => lado(i, 0.16 * abajo)))}" fill="none" stroke="${p.sombra}" stroke-width="${n(ancho * 0.12)}" opacity=".6"/>` +
    `<path d="${placas}" stroke="${p.vientre2}" stroke-width="1.600" fill="none"/>` +
    `<path d="${escamas}" stroke="${p.sombra}" stroke-width="1.500" fill="none"/>` +
    `<path d="${luces}" stroke="${p.luz}" stroke-width="1" fill="none" opacity=".8"/>` +
    `<path d="${linea(a)}${linea(b)}" fill="none" stroke="${p.linea}" stroke-width="2.200" stroke-linejoin="round"/>`;
  if (conCabeza) {
    const fin = pts[N];
    out += cabeza(fin.x, fin.y, Math.atan2(fin.ty, fin.tx), escalaCabeza ?? ancho / 30, p);
  }
  return out;
}

// Los demas animales son piezas sueltas de assets/app/piezas.
export const perla = (id, x, y, r) => pieza('perla', { x, y, s: r / 13, escena: id });

export const grulla = (x, y, s = 1, sentido = 1, retraso = 0) => pieza('grulla', { x, y, sx: s * sentido, sy: s, anima: 'vuela', retraso });

const KOI = { naranja: ['#fff4e8', '#f2603a'], rojo: ['#ffe9e9', '#d3263f'], oro: ['#ffd66b', '#f59a2a'], negro: ['#e9e9f4', '#2a2a48'] };
export const koi = (x, y, s = 1, giro = 0, tono = 'naranja', retraso = 0) =>
  pieza('koi', { x, y, s, giro, anima: 'flota', retraso, estilo: `--koi-cuerpo:${KOI[tono][0]};--koi-mancha:${KOI[tono][1]}` });

export const gato = (x, y, s = 1) => pieza('gato', { x, y, s });
