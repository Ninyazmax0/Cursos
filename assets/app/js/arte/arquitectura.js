// Edificios y demas obra humana de las estampas, armados con las piezas sueltas
// de assets/app/piezas. Aqui solo se decide donde va cada una y de que tamano.
import { n, P, entre, caja, bez } from './pincel.js';
import { pieza } from './pieza.js';

// ---------------------------------------------------------------- Partes

/** Tejado japones. `y` es el alero, `w` el ancho y `h` el alto. */
export function tejado(x, y, w, h, { campanas = false, remate = true } = {}) {
  const [nombre, ancho, alto] = w > 300 ? ['tejado-grande', 420, 64] : ['tejado', 200, 40];
  const donde = { x, y, sx: w / ancho, sy: h / alto };
  let out = pieza(nombre, donde);
  if (remate) {
    out += pieza(`${nombre}-remate`, donde);
    if (campanas) for (const lado of [-1, 1]) out += pieza('campana', { x: x + lado * (w / 2) * 0.93, y: y - h * 0.34 * 0.7, anima: 'mece', retraso: lado });
  }
  return out;
}

/** Ventana con celosia; algunas estan apagadas. `x`, `y` son su esquina. */
function ventana(rnd, x, y, w, h, apagada = rnd() < 0.14) {
  const [nombre, ancho, alto] = apagada ? ['ventana-apagada', 30, 40] : w < 22 ? ['ventana-chica', 16, 18] : ['ventana', 30, 40];
  return pieza(nombre, { x, y, sx: w / ancho, sy: h / alto });
}

const basamento = (x, base, ancho, alto) => pieza('basamento', { x, y: base, sx: ancho / 150, sy: alto / 26 });
const pared = (x, base, ancho, alto) => pieza('pared', { x, y: base, sx: ancho / 120, sy: alto / 56 });
const barandal = (x, y, ancho, s) => pieza('barandal', { x, y, sx: ancho / 200, sy: s });

// ---------------------------------------------------------------- Edificios

export function pagoda(rnd, x, base, s = 1, pisos = 4) {
  let out = basamento(x, base, 132 * s, 26 * s);
  let y = base - 26 * s, w = 102 * s;
  for (let i = 0; i < pisos; i++) {
    const h = 46 * s;
    out += pieza('pagoda-piso', { x, y, sx: w / 100, sy: s }) +
      ventana(rnd, x - w * 0.13, y - h + 9 * s, w * 0.26, h - 14 * s, false) +
      ventana(rnd, x - w * 0.39, y - h + 13 * s, w * 0.17, h * 0.42) + ventana(rnd, x + w * 0.22, y - h + 13 * s, w * 0.17, h * 0.42);
    if (i > 0) out += barandal(x, y, w * 1.34, s);
    y -= h;
    out += tejado(x, y, w * 2.02, 31 * s, { campanas: i < 2, remate: i === pisos - 1 });
    y -= 25 * s;
    w *= 0.85;
  }
  return out + pieza('pagoda-remate', { x, y, s });
}

/** Casa de fondo: entramado de madera, celosias y cortina. */
export function casa(rnd, x, base, w, h) {
  const tope = base - h, piso = base - h * 0.14, alto = piso - tope;
  let out = basamento(x, base, w + 6, h * 0.14) + pared(x, piso, w, alto);
  const num = Math.max(2, Math.round(w / 36)), paso = (w - 8) / num;
  const puerta = Math.floor(rnd() * num);
  let trama = '';
  for (let i = 0; i < num; i++) {
    const vx = x - w / 2 + 4 + i * paso;
    if (i === puerta) {
      out += ventana(rnd, vx + 4, tope + alto * 0.3, paso - 8, alto * 0.7, false) +
        pieza('cortina-puerta', { x: vx + 3, y: tope + alto * 0.28, sx: (paso - 6) / 25, sy: (alto * 0.3) / 17 });
    } else out += ventana(rnd, vx + 5, tope + alto * 0.36, paso - 10, alto * 0.4);
  }
  // Las vigas dependen del tamano de cada casa, asi que se trazan aqui.
  for (let i = 0; i <= num; i++) trama += `M${n(x - w / 2 + 4 + i * paso)} ${n(tope)}v${n(alto)}`;
  trama += `M${n(x - w / 2)} ${n(tope + alto * 0.24)}h${n(w)}M${n(x - w / 2)} ${n(piso - 2)}h${n(w)}`;
  return out + `<path class="s-madera nf" stroke-width="3" d="${trama}"/>` + tejado(x, tope + h * 0.08, w * 1.42, h * 0.52);
}

/** La casa de te: el edificio con mas detalle. */
export function casaTe(rnd, x, base, s = 1, { letrero = true, gato = '' } = {}) {
  const w = 310 * s, alto = 104 * s, piso = base - 30 * s, tope = piso - alto;
  let out = basamento(x, base, w * 0.98, 30 * s) + pared(x, piso, w, alto);
  const paneles = 5, paso = w / paneles;
  for (let i = 0; i < paneles; i++) {
    const px = x - w / 2 + i * paso;
    out += ventana(rnd, px + 8 * s, tope + 24 * s, paso - 16 * s, alto - 28 * s, false);
    // Sombras a contraluz detras del papel
    if (i === 1) out += pieza('silueta-sirviendo', { x: px + paso * 0.5, y: piso - 4 * s, s });
    if (i === 3) out += pieza('silueta-gato', { x: px + paso * 0.5, y: piso - 4 * s, s });
  }
  out += pieza('cortina-te', { x, y: tope, s }) + pieza('casa-te-armazon', { x, y: piso, s }) +
    tejado(x, tope + 6 * s, w * 1.3, 62 * s, { campanas: true, remate: false });
  // Piso alto
  const w2 = w * 0.5, t2 = tope - 52 * s;
  out += pared(x, t2 + 8 * s, w2, 46 * s);
  for (let i = 0; i < 4; i++) out += ventana(rnd, x - w2 / 2 + 8 * s + i * (w2 - 10 * s) / 4, t2 - 30 * s, (w2 - 10 * s) / 4 - 7 * s, 28 * s);
  out += barandal(x, t2 + 6 * s, w2 * 1.16, s * (11 / 12)) + tejado(x, t2 - 34 * s, w2 * 1.55, 52 * s, { campanas: true });
  if (letrero) out += pieza('letrero-418', { x, y: tope, s });
  return out + gato;
}

export function torii(x, base, s = 1, { placa = true, cuerda = true } = {}) {
  const donde = { x, y: base, s };
  return pieza('torii-pilares', donde) + (placa ? pieza('torii-placa', donde) : '') + pieza('torii-dintel', donde) + (cuerda ? pieza('torii-soga', donde) : '');
}

export const puente = (x1, x2, base, alto) => pieza('puente', { x: (x1 + x2) / 2, y: base, sx: (x2 - x1) / 328, sy: alto / 64 });

// ---------------------------------------------------------------- Faroles

/** Farol de papel (chochin) colgado de (x, y). */
export function farol(x, y, s, id, { cuerda = 30, mece = true, retraso = 0, marca = 'tetera' } = {}) {
  const c = cuerda;
  const sello = marca === '418'
    ? `<text class="f-torii-sombra" x="0" y="${c + 35}" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-weight="800" font-size="13">418</text>`
    : pieza('emblema', { y: c + 30, s: 0.95, estilo: 'color:var(--a-torii-sombra)' });
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><g${mece ? ` class="mece" style="animation-delay:${retraso}s"` : ''}>` +
    `<path class="s-linea nf" stroke-width="2" d="M0 0V${c}"/>` +
    pieza('farol', { y: c, escena: id }) + sello +
    `</g></g>`;
}

/** Guirnalda de farolillos entre dos puntos. */
export function ristra(x1, y1, x2, y2, cuantos, s, id, caida = 34) {
  const pts = [[x1, y1], [x1 + (x2 - x1) * 0.3, y1 + caida], [x1 + (x2 - x1) * 0.7, y2 + caida], [x2, y2]];
  let out = `<path class="s-linea nf" stroke-width="1.8" d="M${P(pts[0])}C${P(pts[1])} ${P(pts[2])} ${P(pts[3])}"/>`;
  for (let i = 1; i <= cuantos; i++) {
    const [x, y] = bez(pts, i / (cuantos + 1));
    out += pieza('farolillo', { x, y, s, escena: id, anima: 'mece', retraso: i * 0.37 });
  }
  return out;
}

/** Linterna de piedra. Unas van en espejo para que no parezcan calcadas. */
export const toro = (rnd, x, base, s, id) => pieza('linterna-piedra', { x, y: base, sx: rnd() < 0.5 ? -s : s, sy: s, escena: id });

// ---------------------------------------------------------------- Lugares singulares

export function biblioteca(x, base, s = 1) {
  let out = pieza('gradas', { x, y: base, s });
  let y = base - 45 * s;
  for (const [ancho, alto, huecos] of [[430, 108, 7], [316, 74, 5], [202, 62, 3]]) {
    const w = ancho * s, h = alto * s, paso = w / huecos;
    out += pared(x, y, w, h);
    for (let i = 0; i < huecos; i++) {
      if (ancho === 430 && i === 3) continue; // ahi va la puerta
      out += pieza('estanteria', { x: x - w / 2 + i * paso + 10 * s, y: y - h + 16 * s, sx: (paso - 20 * s) / 42, sy: (h - 24 * s) / 84 });
    }
    let cols = '', luz = '';
    for (let i = 0; i <= huecos; i++) { const px = x - w / 2 + i * paso; cols += caja(px - 5 * s, y - h, 10 * s, h); luz += caja(px - 5 * s, y - h, 2.4 * s, h); }
    out += `<path class="f-madera" d="${cols}${caja(x - w / 2 - 6 * s, y - h, w + 12 * s, 9 * s)}"/><path class="f-madera-luz" d="${luz}"/>`;
    if (ancho === 430) out += pieza('puerta-arco', { x, y, s });
    y -= h;
    out += tejado(x, y + 8 * s, w * 1.2, (ancho === 202 ? 70 : 44) * s, { campanas: ancho !== 316, remate: ancho === 202 });
    y -= 28 * s;
  }
  return out;
}

export const espejo = (id, x, y, r) => pieza('espejo', { x, y, s: r / 128, escena: id });

/** Puerta de luna: anillo de dovelas de piedra. */
export const puertaLunar = (x, y, r) => pieza('puerta-luna', { x, y, s: r / 122 });

// ---------------------------------------------------------------- Cristales

export const GEMAS = {
  rubi: ['#7a0f35', '#d0244f', '#ff6f86', '#ffd0d8'],
  amatista: ['#3a1670', '#7a3fd0', '#b98cff', '#ecdcff'],
  zafiro: ['#10307a', '#2c66d8', '#6fb4ff', '#d6ecff'],
  jade: ['#0b4d46', '#1b9a7e', '#6fe0b8', '#d8fff0'],
  ambar: ['#7a3a06', '#d8821a', '#ffc04d', '#fff0c8']
};

// Las piezas de cristal y gema se pintan con el color del tono que se pida.
const pintarGema = (tono) => GEMAS[tono].map((color, i) => `--gema-${i + 1}:${color}`).join(';');

export const cristal = (x, base, ancho, alto, giro, tono = 'rubi') =>
  pieza('cristal', { x, y: base, giro, sx: ancho / 40, sy: alto / 150, estilo: pintarGema(tono) });

export function racimoCristales(rnd, id, x, base, s = 1, tono = 'rubi') {
  let out = `<ellipse cx="${n(x)}" cy="${n(base - 30 * s)}" rx="${n(96 * s)}" ry="${n(80 * s)}" fill="url(#${id}-gema-${tono})"/>`;
  for (const [dx, a, h, g] of [[-38, 22, 58, -30], [34, 24, 70, 26], [-16, 28, 100, -10], [14, 24, 84, 12], [-2, 30, 128, 1], [-52, 16, 34, -48], [52, 16, 38, 46]]) {
    out += cristal(x + dx * s, base + entre(rnd, -2, 4), a * s, h * s * entre(rnd, 0.85, 1.12), g + entre(rnd, -4, 4), tono);
  }
  return out;
}

/** Gema tallada que flota. */
export const gema = (id, x, y, s = 1, tono = 'rubi', retraso = 0) =>
  pieza('gema', { x, y, s, escena: id, tono, estilo: pintarGema(tono), anima: 'flota', retraso });
