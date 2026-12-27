// Cielo, montes, arboles y agua de las estampas. Lo que tiene forma propia es una pieza
// de assets/app/piezas; aqui se colocan, y se traza lo que cubre todo el paisaje.
import { n, P, circulo, poli, linea, lote } from './pincel.js';
import { pieza } from './pieza.js';

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- Cielo

export function cielo(id) {
  return `<rect x="-40" y="-40" width="1680" height="680" fill="url(#${id}-cielo)"/>` +
    `<ellipse cx="820" cy="500" rx="900" ry="240" fill="url(#${id}-horizonte)"/>` +
    `<rect x="-40" y="-40" width="1680" height="120" fill="url(#${id}-bokashi)"/>`;
}

export function estrellas(rnd, cuantas = 150, altoMax = 330) {
  const l = lote('f-estrella||.45', 'f-estrella||.75', 'f-estrella');
  for (let i = 0; i < cuantas; i++) {
    const x = rnd() * 1600, y = Math.pow(rnd(), 1.4) * altoMax, k = rnd();
    l.pon(k < 0.6 ? 'f-estrella||.45' : k < 0.9 ? 'f-estrella||.75' : 'f-estrella', circulo(x, y, k < 0.6 ? 0.9 : k < 0.9 ? 1.3 : 1.9));
  }
  return l.sacar();
}

/** Destello de cuatro puntas. */
export const destello = (x, y, r) => `M${n(x)} ${n(y - r)}Q${n(x + r * 0.12)} ${n(y - r * 0.12)} ${n(x + r)} ${n(y)}Q${n(x + r * 0.12)} ${n(y + r * 0.12)} ${n(x)} ${n(y + r)}Q${n(x - r * 0.12)} ${n(y + r * 0.12)} ${n(x - r)} ${n(y)}Q${n(x - r * 0.12)} ${n(y - r * 0.12)} ${n(x)} ${n(y - r)}Z`;

export function titileo(rnd, cuantas = 14, altoMax = 260) {
  let out = '';
  for (let i = 0; i < cuantas; i++) {
    out += `<path class="f-estrella late" style="animation-delay:${n(-rnd() * 3)}s" d="${destello(rnd() * 1600, 10 + rnd() * altoMax, 3 + rnd() * 6)}"/>`;
  }
  return out;
}

export const luna = (x, y, r, id) => pieza('luna', { x, y, s: r / 58, escena: id });

/** Sol de estampa: disco grande cortado por franjas de nube. */
export const sol = (x, y, r, id) => pieza('sol', { x, y, s: r / 122, escena: id });

/** Nube "kumo". Unas salen en espejo para que no parezcan calcadas. */
export const kumo = (rnd, x, y, s = 1, opacidad = 0.9) => `<g opacity="${opacidad}">${pieza('nube', { x, y, sx: rnd() < 0.5 ? -s : s, sy: s })}</g>`;

/** Banda de bruma (suyari-gasumi). */
export function bruma(x, y, largo, grueso = 16, opacidad = 0.5) {
  const r = grueso / 2;
  const barra = (bx, by, bw) => `M${n(bx + r)} ${n(by)}a${r} ${r} 0 0 0 0 ${grueso}h${n(bw - grueso)}a${r} ${r} 0 0 0 0 ${-grueso}z`;
  const tramos = [[x, y, largo], [x + largo * 0.18, y + grueso - 3, largo * 0.72], [x + largo * 0.4, y - grueso + 3, largo * 0.42]];
  return `<g opacity="${opacidad}"><path class="f-niebla" d="${tramos.map((t) => barra(...t)).join('')}"/>` +
    `<path class="s-luna nf" stroke-width="1.2" opacity=".55" d="${tramos.map(([bx, by, bw]) => `M${n(bx + r)} ${n(by + 2)}h${n(bw - grueso)}`).join('')}"/></g>`;
}

export function aurora(rnd, id) {
  let out = '';
  [[50, 90, 0.008, 0.42], [112, 70, 0.0062, 0.26], [30, 46, 0.012, 0.2]].forEach(([y0, amp, f, op], banda) => {
    let rayos = '', hebras = '', borde = [];
    const fase = rnd() * TAU;
    for (let x = -40; x <= 1640; x += 7) {
      const y = y0 + Math.sin(x * f + fase) * amp * 0.5 + Math.sin(x * f * 2.7) * 14;
      rayos += `M${x} ${n(y)}v${n(110 + Math.sin(x * 0.013 + fase) * 46 + Math.sin(x * 0.041) * 18 + rnd() * 10)}`;
      borde.push([x, y]);
      if (rnd() < 0.2) hebras += `M${x + 3} ${n(y + rnd() * 20)}v${n(60 + rnd() * 90)}`;
    }
    out += `<path d="${hebras}" fill="none" stroke="url(#${id}-aurora${banda % 2})" stroke-width="2.2" opacity="${op * 1.7}"/>`;
    out += `<path d="${rayos}" fill="none" stroke="url(#${id}-aurora${banda % 2})" stroke-width="9" style="stroke-linecap:butt" opacity="${op}"/>` +
      `<path class="s-brillo nf" d="${linea(borde)}" stroke-width="2" opacity="${op * 1.6}"/>`;
  });
  return out;
}

/** `color` es el nombre de un color de la paleta. */
export const fuegos = (rnd, x, y, r, color = 'oro-luz', retraso = 0) =>
  pieza('fuego-artificial', { x, y, s: r / 80, giro: rnd() * 360, anima: 'late', retraso, estilo: `color:var(--a-${color})` });

// ---------------------------------------------------------------- Montes

export const fuji = (x, base, ancho, alto, id) => pieza('monte-fuji', { x, y: base, sx: ancho / 800, sy: alto / 318, escena: id });

const pinito = (x, y, h) => `M${n(x)} ${n(y - h)}l${n(-h * 0.2)} ${n(h * 0.42)}h${n(h * 0.09)}l${n(-h * 0.22)} ${n(h * 0.36)}h${n(h * 0.1)}l${n(-h * 0.2)} ${n(h * 0.34)}h${n(h * 0.86)}l${n(-h * 0.2)} ${n(-h * 0.34)}h${n(h * 0.1)}l${n(-h * 0.22)} ${n(-h * 0.36)}h${n(h * 0.09)}Z`;

/** Sierra quebrada, con caras iluminadas y bosque en la cresta. */
export function sierra(rnd, { base, alto, paso, tono = 'medio', bosque = 0, pino = 16, fondo = 640 }) {
  let pts = [];
  for (let x = -60; x <= 1660; x += paso) pts.push([x, base - rnd() * alto]);
  for (let vuelta = 0, j = alto * 0.16; vuelta < 3; vuelta++, j *= 0.55) {
    const nuevo = [];
    pts.forEach((p, i) => {
      nuevo.push(p);
      const q = pts[i + 1];
      if (q) nuevo.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (rnd() - 0.5) * j]);
    });
    pts = nuevo;
  }
  const d = `M-60 ${fondo}${pts.map((p) => `L${P(p)}`).join('')}L1660 ${fondo}Z`;
  let caras = '', surcos = '';
  for (let i = 8; i < pts.length - 8; i++) {
    const [x, y] = pts[i];
    if (pts.slice(i - 7, i + 8).every((q) => q[1] >= y)) {
      const cara = [[x, y]];
      for (let k = 1; k <= 7; k++) cara.push([pts[i - k][0], pts[i - k][1] + 1]);
      cara.push([x - paso * 0.34, y + alto * 0.95], [x - paso * 0.12, y + alto * 0.55], [x - paso * 0.2, y + alto * 0.35], [x - 4, y + alto * 0.2]);
      caras += poli(cara);
      for (let k = 0; k < 4; k++) surcos += `M${P([x + k * 9, y + 6 + k * 7])}q${n(10 + k * 4)} ${n(16 + rnd() * 20)} ${n(8 + rnd() * 30)} ${n(36 + rnd() * alto * 0.6)}`;
    }
  }
  let arboles = '';
  if (bosque) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      for (let x = x0; x < x1; x += bosque * (0.7 + rnd() * 0.8)) {
        if (Math.sin(x * 0.021) + Math.sin(x * 0.0067) < -0.35) continue;
        const y = y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
        const h = pino * (0.55 + rnd() * 0.75);
        arboles += pinito(x, y + h * 0.3 + rnd() * 5, h);
      }
    }
  }
  return `<path class="f-${tono}" d="${d}"/>` +
    `<path class="f-${tono}-luz" opacity=".55" d="${caras}"/>` +
    `<path class="s-${tono}-luz nf" stroke-width="1.6" opacity=".5" d="${surcos}"/>` +
    `<path class="f-bosque" d="${arboles}"/>` +
    `<path class="s-brillo nf" stroke-width="1.3" opacity=".28" d="${linea(pts)}"/>`;
}

// ---------------------------------------------------------------- Flores y arboles

export const cerezo = (x, base, s = 1, inclina = 0) =>
  pieza('cerezo', { x, y: base, s, giro: ((inclina + 0.2) * 180) / Math.PI });

/** Rama en flor que nace en `desde` y cuya punta llega a `hasta`: el tamano y el giro salen solos. */
export function ramaFlorida([x, y], [fx, fy]) {
  const largo = Math.hypot(fx - x, fy - y) / Math.hypot(388, 120);
  const giro = ((Math.atan2(fy - y, fx - x) - Math.atan2(120, 388)) * 180) / Math.PI;
  return pieza('rama-cerezo', { x, y, s: largo, giro });
}

/** Pino japones; con `lado` -1 mira al otro lado. */
export const pino = (x, base, s = 1, lado = 1) => pieza('pino', { x, y: base, sx: s * lado, sy: s });

export const bambu = (rnd, x, base, s = 1) => pieza('bambu', { x, y: base, sx: rnd() < 0.5 ? -s : s, sy: s });

export const juncos = (rnd, x, base, s = 1) => pieza('juncos', { x, y: base, sx: rnd() < 0.5 ? -s : s, sy: s });

export const rocas = (rnd, x, base, s = 1) => pieza('rocas', { x, y: base, sx: rnd() < 0.5 ? -s : s, sy: s });

// ---------------------------------------------------------------- Agua

export function agua(rnd, y, id, fondo = 626) {
  const l = lote('s-reflejo nf|1.6|.22', 's-reflejo nf|2|.42', 's-reflejo nf|1.2|.6', 's-linea nf|3|.3');
  for (let i = 0; i < 130; i++) {
    const yy = y + 5 + Math.pow(rnd(), 1.3) * (fondo - 6 - y), lejos = (yy - y) / (fondo - y);
    const w = 8 + rnd() * 30 + lejos * 70, x = rnd() * 1640 - 20;
    const k = rnd();
    l.pon(k < 0.5 ? 's-reflejo nf|1.6|.22' : k < 0.78 ? 's-reflejo nf|2|.42' : k < 0.88 ? 's-reflejo nf|1.2|.6' : 's-linea nf|3|.3', `M${n(x)} ${n(yy)}q${n(w / 4)} ${n(-1.5 - lejos * 2)} ${n(w / 2)} 0t${n(w / 2)} 0`);
  }
  return `<rect x="-40" y="${y}" width="1680" height="${fondo + 40 - y}" fill="url(#${id}-agua)"/>` +
    `<rect x="-40" y="${y + 22}" width="1680" height="${fondo + 20 - y}" fill="url(#${id}-olas)" opacity=".5"/>` +
    `<path class="s-reflejo nf" stroke-width="1.4" opacity=".7" d="M-40 ${y + 0.5}H1640"/>` + l.sacar();
}

/** Columnas de luz en el agua bajo cada ventana, farol o la luna. */
export function reflejos(rnd, fuentes, y) {
  return fuentes.map(([x, tono, ancho = 24, hondo = 60]) => {
    let d = '';
    for (let k = 0, yy = y + 5; yy < y + hondo; k++, yy += 4.5 + k * 0.35) {
      const w = ancho * (1 - (k * 4.5) / (hondo * 1.7)) * (0.45 + rnd() * 0.75);
      const cx = x + (rnd() - 0.5) * (5 + k * 1.5);
      d += `M${n(cx - w / 2)} ${n(yy)}h${n(w)}`;
    }
    return `<path class="s-${tono} nf late" style="animation-delay:${n(-rnd() * 3)}s" stroke-width="2.4" opacity=".68" d="${d}"/>`;
  }).join('');
}

export const loto = (x, y, s = 1, conFlor = true) => pieza(conFlor ? 'loto' : 'loto-hoja', { x, y, s });

// ---------------------------------------------------------------- Vida

export function luciernagas(rnd, id, cuantas, [x0, y0, x1, y1]) {
  let out = '';
  for (let i = 0; i < cuantas; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
    out += `<g class="luciernaga" style="animation-delay:${n(-rnd() * 9)}s,${n(-rnd() * 3)}s"><circle cx="${n(x)}" cy="${n(y)}" r="${n(7 + rnd() * 5)}" fill="url(#${id}-luciernaga)"/><circle class="f-oro-luz" cx="${n(x)}" cy="${n(y)}" r="${n(1.4 + rnd())}"/></g>`;
  }
  return out;
}

export function petalos(rnd, cuantos) {
  let out = '';
  for (let i = 0; i < cuantos; i++) {
    const x = n(rnd() * 1750), dur = n(10 + rnd() * 11), ret = n(-rnd() * 20), s = n(0.55 + rnd() * 0.85);
    out += `<g transform="translate(${x} -20) scale(${s})"><g class="petalo" style="animation:caer ${dur}s linear ${ret}s infinite"><path class="f-flor${rnd() < 0.5 ? 1 : 2}" d="M0 0C3-7 11-8 13-2L10-1 13 2C11 8 3 7 0 0Z"/><path class="s-flor3 nf" stroke-width=".8" d="M1 0H8"/></g></g>`;
  }
  return out;
}
