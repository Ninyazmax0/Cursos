// Los paisajes del mundo. Cada uno se compone por capas (cielo, lejania, centro,
// primer plano y lo que se mueve) para tener profundidad y paralaje.
import { azar, n, P, caja, poli, suave, inyectarEstilos } from './pincel.js';
import { pieza } from './pieza.js';
import { cielo, estrellas, titileo, destello, luna as lunaLlena, sol, kumo, bruma, aurora, fuegos, fuji, sierra, cerezo, ramaFlorida, pino, bambu, juncos, rocas, agua, reflejos, loto, luciernagas, petalos } from './naturaleza.js';
import { pagoda, casa, casaTe, torii, puente, farol, ristra, toro, biblioteca, espejo, puertaLunar, cristal, racimoCristales, gema, tejado, GEMAS } from './arquitectura.js';
import { perla, grulla, koi, gato } from './fauna.js';
import { quieto } from '../movimiento.js';

export { azar };

let contador = 0;

function definiciones(id) {
  const radial = (nombre, paradas, extra = '') => `<radialGradient id="${id}-${nombre}" ${extra}>${paradas}</radialGradient>`;
  const lineal = (nombre, paradas, extra = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}-${nombre}" ${extra}>${paradas}</linearGradient>`;
  const p = (en, clase, op = 1) => `<stop offset="${en}" class="t-${clase}" stop-opacity="${op}"/>`;
  const c = (en, color, op = 1) => `<stop offset="${en}" stop-color="${color}" stop-opacity="${op}"/>`;
  return '<defs>' +
    lineal('cielo', p(0, 'c1') + p(0.4, 'c2') + p(0.72, 'c3') + p(0.93, 'c4')) +
    lineal('bokashi', p(0, 'linea', 0.55) + p(1, 'linea', 0)) +
    radial('horizonte', p(0, 'brillo', 0.62) + p(0.55, 'brillo', 0.18) + p(1, 'brillo', 0)) +
    radial('luna', p(0.35, 'luna') + p(1, 'luna-m'), 'cx=".4" cy=".36" r=".66"') +
    radial('halolun', p(0.3, 'luna', 0.34) + p(0.6, 'luna', 0.1) + p(1, 'luna', 0)) +
    radial('halo', p(0, 'luz-2', 0.55) + p(0.55, 'luz-2', 0.16) + p(1, 'luz-2', 0)) +
    radial('farol', c(0, '#fff6c8') + c(0.34, '#ffc25c') + c(0.68, '#f2643c') + c(1, '#a3222f'), 'cx=".5" cy=".5" r=".58"') +
    lineal('sol', c(0, '#fff6c2') + c(0.45, '#ffb04f') + c(1, '#e8404b')) +
    lineal('agua', p(0, 'agua1') + p(1, 'agua2')) +
    lineal('monte', p(0, 'lejos-luz') + p(0.75, 'lejos') + p(1, 'lejos-sombra')) +
    radial('luciernaga', c(0, '#fff4a8', 0.85) + c(0.45, '#ffd96b', 0.28) + c(1, '#ffd96b', 0)) +
    lineal('metal', p(0, 'oro-luz') + p(0.3, 'oro') + p(0.55, 'oro-sombra') + p(0.78, 'oro') + p(1, 'oro-luz'), 'x1="0" y1="0" x2="1" y2="1"') +
    lineal('espejo', c(0, '#8fe8dc') + c(0.3, '#2a7f9a') + c(0.62, '#1b2a62') + c(1, '#6d4bb0'), 'x1="0" y1="0" x2="1" y2="1"') +
    lineal('aurora0', p(0, 'brillo', 0.9) + p(1, 'brillo', 0)) +
    lineal('aurora1', c(0, '#b48cff', 0.9) + c(1, '#b48cff', 0)) +
    Object.entries(GEMAS).map(([k, g]) => radial(`gema-${k}`, c(0, g[2], 0.6) + c(0.5, g[1], 0.2) + c(1, g[1], 0))).join('') +
    `<pattern id="${id}-olas" width="64" height="32" patternUnits="userSpaceOnUse"><g class="s-reflejo nf" stroke-width="1" opacity=".3">${[[32, 32], [0, 16], [64, 16], [32, 0]].map(([x, y]) => [30, 21, 12].map((r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')).join('')}</g></pattern>` +
    '</defs>';
}

// ---------------------------------------------------------------- Piezas sueltas

/** Colina rellena con su bosque en la cresta. */
function colina(rnd, puntos, tono = 'cerca', fondo = 640) {
  const d = suave(puntos);
  let arboles = '';
  for (let i = 0; i < puntos.length - 1; i++) {
    const [x0, y0] = puntos[i], [x1, y1] = puntos[i + 1];
    for (let x = x0; x < x1; x += 13 + rnd() * 9) {
      const y = y0 + ((x - x0) / (x1 - x0)) * (y1 - y0), h = 14 + rnd() * 20;
      arboles += `M${n(x)} ${n(y - h * 0.7)}l${n(-h * 0.3)} ${n(h * 0.6)}h${n(h * 0.1)}l${n(-h * 0.26)} ${n(h * 0.4)}h${n(h * 0.92)}l${n(-h * 0.26)} ${n(-h * 0.4)}h${n(h * 0.1)}Z`;
    }
  }
  return `<path class="f-bosque" d="${arboles}"/><path class="f-${tono}" d="${d}L${puntos[puntos.length - 1][0]} ${fondo}L${puntos[0][0]} ${fondo}Z"/><path class="s-${tono}-luz nf" stroke-width="3" d="${d}"/>`;
}

/** Escalinata que sube en perspectiva. */
function escalinata(x0, y0, w0, x1, y1, w1, peldanos = 17) {
  let caras = '', cantos = '', huellas = '';
  for (let i = 0; i < peldanos; i++) {
    const a = i / peldanos, b = (i + 1) / peldanos;
    const xa = x0 + (x1 - x0) * a, ya = y0 + (y1 - y0) * a, wa = w0 + (w1 - w0) * a;
    const xb = x0 + (x1 - x0) * b, yb = y0 + (y1 - y0) * b, wb = w0 + (w1 - w0) * b;
    huellas += poli([[xa - wa / 2, ya], [xa + wa / 2, ya], [xb + wb / 2, yb], [xb - wb / 2, yb]]);
    caras += poli([[xa - wa / 2, ya], [xa + wa / 2, ya], [xa + wa / 2, ya + (ya - yb) * 0.42], [xa - wa / 2, ya + (ya - yb) * 0.42]]);
    cantos += `M${n(xa - wa / 2)} ${n(ya)}h${n(wa)}`;
  }
  return `<path class="f-piedra" d="${huellas}"/><path class="f-piedra-sombra" d="${caras}"/><path class="s-piedra-luz nf" stroke-width="1.8" d="${cantos}"/>`;
}

const muro = (x0, x1, base, alto) => pieza('muro', { x: (x0 + x1) / 2, y: base, sx: (x1 - x0) / 120, sy: alto / 90 });

const pergamino = (x, y, s, giro, retraso) => pieza('pergamino', { x, y, s, giro, anima: 'flota', retraso });

/** Linternas de papel que suben: las 418 de la leyenda. */
function voladoras(rnd, id, cuantas) {
  let out = '';
  for (let i = 0; i < cuantas; i++) {
    const x = 60 + rnd() * 1480, y = 230 + rnd() * 320, s = 0.35 + Math.pow(rnd(), 2) * 0.95;
    out += pieza('linterna-voladora', { x, y, s, escena: id, anima: 'sube', retraso: -rnd() * 22, duracion: 18 + rnd() * 14 });
  }
  return out;
}

function chispas(rnd, cuantas, [x0, y0, x1, y1], clase = 'f-nieve') {
  let out = '';
  for (let i = 0; i < cuantas; i++) out += `<path class="${clase} late" style="animation-delay:${n(-rnd() * 3)}s" d="${destello(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 4 + rnd() * 8)}"/>`;
  return out;
}

// ---------------------------------------------------------------- Lugares

const LUGARES = {
  pueblo(rnd, id, o) {
    const [lx, ly] = o.luna;
    return {
      cielo: cielo(id) + estrellas(rnd, 190) + fuegos(rnd, 955, 128, 78, 'flor2') + fuegos(rnd, 1248, 86, 58, 'oro-luz', 1.2) + fuegos(rnd, 822, 70, 40, 'reflejo', 2.1) +
        lunaLlena(lx, ly, 58, id) + kumo(rnd, lx + 74, ly + 44, 0.78) + kumo(rnd, 1330, 196, 0.62, 0.6) + bruma(360, 236, 300, 13, 0.3),
      lejos: fuji(800, 524, 800, 318, id) + bruma(560, 402, 470, 17, 0.55) + bruma(960, 344, 360, 14, 0.4) +
        sierra(rnd, { base: 505, alto: 92, paso: 170, tono: 'medio', bosque: 9, pino: 14 }) + bruma(60, 462, 380, 15, 0.38),
      centro: sierra(rnd, { base: 552, alto: 46, paso: 130, tono: 'cerca', bosque: 11, pino: 20 }) +
        casa(rnd, 146, 548, 132, 70) + casa(rnd, 304, 552, 98, 56) + torii(474, 562, 0.86) + ristra(196, 462, 424, 468, 7, 0.55, id, 30) +
        casaTe(rnd, 1348, 556, 0.72) + casa(rnd, 1522, 560, 104, 60) + pagoda(rnd, 1100, 556, 1.02, 4) + ristra(1158, 440, 1246, 452, 4, 0.6, id, 26) +
        toro(rnd, 960, 560, 0.82, id) + toro(rnd, 548, 562, 0.7, id),
      suelo: agua(rnd, 556, id) + reflejos(rnd, [[146, 'luz-2', 70, 50], [304, 'luz-2', 50, 40], [474, 'torii', 70, 46], [1100, 'luz', 66, 60], [1348, 'luz-2', 170, 56], [960, 'luz', 18, 46], [lx, 'luna', 70, 62]], 558) +
        puente(578, 906, 572, 64) + reflejos(rnd, [[742, 'torii', 190, 34]], 590) + loto(1006, 588, 0.9, true) + loto(1052, 596, 0.7, false) + loto(440, 590, 0.8, false),
      frente: ramaFlorida([-70, 30], [318, 150]) + pino(1576, 646, 1.02, 1) +
        rocas(rnd, 64, 608, 1.2) + juncos(rnd, 210, 612, 0.85) +
        farol(1532, -8, 1.18, id, { cuerda: 66, retraso: 0.5 }) + farol(1454, -8, 0.82, id, { cuerda: 34, retraso: 1.4, marca: '418' }) + farol(1592, -8, 0.7, id, { cuerda: 16, retraso: 2 }),
      vivo: petalos(rnd, o.petalos) + luciernagas(rnd, id, 7, [20, 420, 520, 588]) + luciernagas(rnd, id, 6, [920, 440, 1520, 580]) + titileo(rnd, 12)
    };
  },

  intro(rnd, id, o) {
    const puertas = Array.from({ length: 7 }, (_, i) => {
      const t = i / 6, e = 1 - Math.pow(1 - t, 1.5);
      return { x: 926 + 158 * e + Math.sin(e * 3.3) * 22, y: 596 - 196 * e, s: 1.38 - 1.08 * e };
    });
    return {
      cielo: cielo(id) + estrellas(rnd, 40, 150) + sol(1062, 232, 122, id) + kumo(rnd, 884, 262, 0.92, 0.85) + kumo(rnd, 1262, 318, 0.7, 0.75) + bruma(240, 196, 400, 14, 0.42) + bruma(1180, 132, 300, 12, 0.34),
      lejos: fuji(598, 524, 720, 288, id) + bruma(420, 420, 520, 18, 0.62) +
        sierra(rnd, { base: 508, alto: 84, paso: 180, tono: 'medio', bosque: 10, pino: 15 }) + bruma(40, 470, 420, 16, 0.5) + bruma(700, 492, 330, 14, 0.45),
      centro: colina(rnd, [[-60, 556], [160, 528], [360, 560], [620, 574]], 'cerca') +
        pagoda(rnd, 236, 546, 0.66, 3) + colina(rnd, [[700, 600], [840, 540], [948, 444], [1064, 392], [1190, 384], [1330, 432], [1490, 500], [1660, 540]], 'cerca') +
        casa(rnd, 1094, 400, 138, 64) + tejado(1094, 330, 130, 38, { campanas: true }) + cerezo(1330, 470, 0.62, -0.1) +
        escalinata(918, 640, 250, 1084, 398, 40, 21) +
        puertas.slice().reverse().map((p) => torii(p.x, p.y, p.s, { placa: p.s > 0.7, cuerda: p.s > 0.55 })).join('') +
        toro(rnd, 806, 590, 1.05, id) + toro(rnd, 1108, 560, 0.82, id) + toro(rnd, 960, 472, 0.5, id) + toro(rnd, 1134, 452, 0.4, id),
      suelo: agua(rnd, 566, id) + reflejos(rnd, [[236, 'luz', 60, 40], [806, 'luz-2', 24, 46], [1062, 'oro-luz', 90, 42]], 568) + escalinata(918, 648, 250, 938, 590, 224, 4) +
        rocas(rnd, 760, 612, 0.9) + rocas(rnd, 1120, 608, 1) + juncos(rnd, 700, 608, 0.44),
      frente: pieza('rama-arce') + pino(1560, 648, 1.1, 1) + juncos(rnd, 90, 614, 1.27) +
        farol(1540, -8, 1.05, id, { cuerda: 50 }) + farol(1470, -8, 0.72, id, { cuerda: 28, retraso: 1.1, marca: '418' }),
      vivo: grulla(726, 196, 0.92, 1, 0) + grulla(866, 128, 0.6, 1, -4) + grulla(596, 262, 0.42, 1, -8) + petalos(rnd, o.petalos) + luciernagas(rnd, id, 5, [760, 440, 1200, 590])
    };
  },

  ia(rnd, id, o) {
    const [lx, ly] = o.luna;
    return {
      cielo: cielo(id) + estrellas(rnd, 240, 360) + aurora(rnd, id) + lunaLlena(lx, ly, 40, id) + kumo(rnd, lx + 60, ly + 32, 0.56, 0.55),
      lejos: sierra(rnd, { base: 486, alto: 150, paso: 220, tono: 'lejos', bosque: 11, pino: 13 }) + bruma(300, 420, 500, 17, 0.45) +
        sierra(rnd, { base: 522, alto: 70, paso: 150, tono: 'medio', bosque: 10, pino: 17 }) + bruma(1180, 484, 380, 15, 0.4),
      centro: agua(rnd, 522, id) + reflejos(rnd, [[lx, 'luna', 60, 90], [1100, 'reflejo', 210, 96], [756, 'torii', 76, 70], [930, 'luz', 22, 66], [1272, 'luz', 22, 66]], 540) +
        torii(756, 566, 0.82) + rocas(rnd, 1124, 560, 1.7) +
        espejo(id, 1100, 318, 128) + toro(rnd, 928, 548, 0.95, id) + toro(rnd, 1272, 548, 0.95, id),
      suelo: loto(640, 588, 1.1, true) + loto(696, 598, 0.8, false) + loto(1360, 582, 1, true) + loto(1420, 596, 0.8, false) + loto(486, 570, 0.6, true),
      frente: pieza('sauce', { x: 1488 }) + ramaFlorida([-70, 60], [236, 156]) + rocas(rnd, 100, 608, 1.3) + juncos(rnd, 130, 612, 1.39) + juncos(rnd, 1540, 612, 0.71),
      vivo: koi(612, 572, 0.9, 8, 'naranja') + koi(846, 592, 0.72, 188, 'oro', -2) + koi(1330, 562, 0.6, 172, 'rojo', -3) + luciernagas(rnd, id, 14, [780, 180, 1440, 540]) + titileo(rnd, 16) + petalos(rnd, Math.round(o.petalos / 2))
    };
  },

  web(rnd, id, o) {
    const [lx, ly] = o.luna;
    return {
      cielo: cielo(id) + estrellas(rnd, 60, 180) + lunaLlena(lx, ly, 42, id) + kumo(rnd, lx + 66, ly + 34, 0.66, 0.8) + kumo(rnd, 830, 130, 0.56, 0.6) + kumo(rnd, 1366, 214, 0.74, 0.7),
      lejos: fuji(500, 524, 660, 252, id) + bruma(330, 426, 480, 17, 0.6) +
        sierra(rnd, { base: 510, alto: 72, paso: 165, tono: 'medio', bosque: 10, pino: 15 }) + bruma(1300, 462, 320, 14, 0.4),
      centro: sierra(rnd, { base: 550, alto: 42, paso: 120, tono: 'cerca', bosque: 12, pino: 19 }) +
        bambu(rnd, 1496, 562, 0.95) + bambu(rnd, 790, 562, 0.56) +
        casa(rnd, 644, 556, 108, 58) + casaTe(rnd, 1094, 552, 1.08, { gato: gato(1250, 392, 0.95) }) +
        ristra(838, 404, 930, 426, 3, 0.62, id, 24) + ristra(1262, 424, 1420, 398, 5, 0.62, id, 34) +
        toro(rnd, 868, 562, 0.95, id) + toro(rnd, 1318, 562, 0.8, id),
      suelo: agua(rnd, 558, id) + reflejos(rnd, [[1094, 'luz', 320, 56], [644, 'luz-2', 70, 40], [868, 'luz-2', 22, 48], [1318, 'luz-2', 20, 44]], 560) +
        loto(766, 586, 1, true) + loto(814, 598, 0.7, false) + loto(1388, 588, 0.95, true) + rocas(rnd, 930, 610, 0.8) + rocas(rnd, 1262, 612, 0.9),
      frente: bambu(rnd, 16, 660, 1.1) + rocas(rnd, 110, 610, 1.2) + juncos(rnd, 250, 612, 0.72) +
        farol(1540, -8, 1.1, id, { cuerda: 58, retraso: 0.4 }) + farol(1462, -8, 0.76, id, { cuerda: 26, retraso: 1.6, marca: '418' }),
      vivo: luciernagas(rnd, id, 9, [700, 430, 1500, 590]) + petalos(rnd, o.petalos) +
        [0, 1, 2].map((i) => `<path class="s-nieve nf late" style="animation-delay:-${i}s" stroke-width="${5 - i}" opacity=".4" d="M${1002 - i * 9} ${318 - i * 4}c-14-14 12-22 0-38s-4-22 4-30"/>`).join('')
    };
  },

  python(rnd, id, o) {
    const [lx, ly] = o.luna;
    return {
      cielo: cielo(id) + estrellas(rnd, 80, 220) + lunaLlena(lx, ly, 52, id) + kumo(rnd, lx + 70, ly + 40, 0.72) + kumo(rnd, 1372, 132, 0.66, 0.6) + bruma(640, 116, 300, 12, 0.3),
      lejos: sierra(rnd, { base: 462, alto: 190, paso: 250, tono: 'lejos', bosque: 11, pino: 13 }) + bruma(420, 388, 520, 19, 0.55) + bruma(1180, 344, 360, 14, 0.45) +
        sierra(rnd, { base: 522, alto: 92, paso: 170, tono: 'medio', bosque: 10, pino: 17 }) + bruma(120, 468, 420, 16, 0.42),
      centro: sierra(rnd, { base: 556, alto: 36, paso: 120, tono: 'cerca', bosque: 13, pino: 18 }) +
        bambu(rnd, 706, 562, 0.6) + pagoda(rnd, 440, 552, 0.62, 3) + cerezo(1420, 562, 1.02, -0.22) +
        muro(850, 966, 550, 90) + muro(1204, 1330, 550, 90) + puertaLunar(1085, 392, 122) +
        pieza('serpiente', { x: 940, y: 420 }),
      suelo: agua(rnd, 550, id) + reflejos(rnd, [[1085, 'piedra-luz', 250, 44], [440, 'luz', 56, 42], [lx, 'luna', 60, 60]], 560) +
        loto(826, 590, 1.1, true) + loto(884, 600, 0.75, false) + loto(1296, 584, 1, true) + loto(1350, 598, 0.8, false) + loto(560, 582, 0.8, true) + rocas(rnd, 1006, 612, 0.85),
      frente: ramaFlorida([-70, 36], [290, 140]) + pino(30, 648, 0.95, -1) + rocas(rnd, 170, 610, 1) + juncos(rnd, 1540, 612, 1) +
        farol(1540, -8, 1.02, id, { cuerda: 56 }) + farol(1466, -8, 0.72, id, { cuerda: 24, retraso: 1.2, marca: '418' }),
      vivo: perla(id, 1226, 318, 13) + koi(720, 590, 0.8, 4, 'oro') + koi(1180, 596, 0.7, 186, 'naranja', -3) + luciernagas(rnd, id, 11, [760, 220, 1400, 560]) + petalos(rnd, o.petalos)
    };
  },

  ruby(rnd, id, o) {
    const [lx, ly] = o.luna;
    let techo = 'M-60 -60H1660V40';
    for (let x = 1660; x > -60; x -= 46 + rnd() * 54) {
      const h = 22 + Math.pow(rnd(), 2.4) * 140 * (x < 420 || x > 1280 ? 1 : 0.34);
      techo += `L${n(x)} ${n(30 + rnd() * 20)}L${n(x - 9)} ${n(30 + h)}L${n(x - 21)} ${n(34 + rnd() * 18)}`;
    }
    techo += 'L-60 40Z';
    return {
      cielo: cielo(id) + estrellas(rnd, 90, 240) + lunaLlena(lx, ly, 56, id) + kumo(rnd, lx + 72, ly + 46, 0.74) + bruma(420, 186, 340, 13, 0.35),
      lejos: sierra(rnd, { base: 470, alto: 200, paso: 240, tono: 'lejos' }) + bruma(380, 390, 500, 18, 0.5) + sierra(rnd, { base: 524, alto: 100, paso: 170, tono: 'medio', bosque: 13, pino: 15 }) + bruma(80, 462, 420, 16, 0.42),
      centro: sierra(rnd, { base: 558, alto: 30, paso: 130, tono: 'cerca', bosque: 14, pino: 17 }) +
        pieza('cueva', { x: 1135, y: 590, escena: id }) +
        torii(1100, 588, 1.04) + racimoCristales(rnd, id, 884, 566, 1.12, 'rubi') + racimoCristales(rnd, id, 1334, 568, 1.26, 'amatista') +
        racimoCristales(rnd, id, 1254, 402, 0.5, 'rubi') + racimoCristales(rnd, id, 954, 420, 0.46, 'ambar') + racimoCristales(rnd, id, 1466, 556, 0.72, 'rubi') + racimoCristales(rnd, id, 716, 576, 0.62, 'amatista') +
        toro(rnd, 996, 588, 0.7, id) + toro(rnd, 1206, 588, 0.7, id),
      suelo: agua(rnd, 576, id) + reflejos(rnd, [[884, 'torii-luz', 110, 46], [1100, 'torii-luz', 130, 42], [1334, 'flor2', 120, 46], [716, 'flor2', 60, 30]], 578) + rocas(rnd, 640, 614, 0.9),
      frente: `<path class="f-cerca" d="${techo}"/><path class="s-cerca-luz nf" stroke-width="3" d="${techo}"/>` +
        cristal(70, 624, 46, 170, -22, 'rubi') + cristal(128, 628, 56, 214, 2, 'rubi') + cristal(188, 626, 36, 130, 24, 'amatista') + rocas(rnd, 130, 622, 1.5) +
        cristal(1520, 626, 42, 150, -20, 'amatista') + cristal(1574, 630, 54, 196, 6, 'rubi') + rocas(rnd, 1540, 624, 1.3) +
        farol(1484, 44, 0.9, id, { cuerda: 36 }) + farol(268, 40, 0.74, id, { cuerda: 24, retraso: 1.3, marca: '418' }),
      vivo: gema(id, 884, 320, 1.05, 'rubi', 0) + gema(id, 1346, 254, 0.82, 'amatista', -2) + gema(id, 746, 398, 0.5, 'zafiro', -3) + gema(id, 1262, 150, 0.52, 'ambar', -4) +
        chispas(rnd, 18, [740, 180, 1500, 560]) + luciernagas(rnd, id, 8, [860, 400, 1400, 580])
    };
  },

  sql(rnd, id, o) {
    const [lx, ly] = o.luna;
    const tabla = (x, y, filas) => {
      let d = caja(x - 30, y - 8, 60, 14 + filas * 11);
      for (let i = 0; i < filas; i++) d += `M${x - 30} ${y + 6 + i * 11}h60`;
      return `<path class="s-oro-luz nf" stroke-width="1.3" opacity=".6" d="${d}M${x - 8} ${y + 6}v${filas * 11}"/><path class="f-oro-luz" opacity=".3" d="${caja(x - 30, y - 8, 60, 14)}"/>`;
    };
    const enlaces = [[[660, 96], [790, 170]], [[850, 170], [890, 80]], [[950, 80], [1310, 84]], [[1370, 90], [1404, 214]]];
    return {
      cielo: cielo(id) + estrellas(rnd, 260, 380) + enlaces.map(([a, b]) => `<path class="s-oro-luz nf" stroke-width="1" opacity=".45" stroke-dasharray="3 6" d="M${P(a)}L${P(b)}"/>`).join('') +
        tabla(628, 82, 3) + tabla(820, 164, 4) + tabla(920, 62, 2) + tabla(1340, 70, 3) + tabla(1420, 224, 3) +
        enlaces.map(([a, b]) => `<path class="f-oro-luz" d="${destello(a[0], a[1], 8)}${destello(b[0], b[1], 8)}"/>`).join('') +
        lunaLlena(lx, ly, 46, id) + kumo(rnd, lx + 66, ly + 38, 0.66, 0.55),
      lejos: fuji(520, 524, 700, 262, id) + bruma(360, 424, 480, 17, 0.5) + sierra(rnd, { base: 508, alto: 80, paso: 170, tono: 'medio', bosque: 10, pino: 15 }) + bruma(1280, 460, 360, 15, 0.38),
      centro: sierra(rnd, { base: 552, alto: 40, paso: 125, tono: 'cerca', bosque: 11, pino: 19 }) +
        casa(rnd, 776, 558, 132, 74) + casa(rnd, 1458, 562, 116, 68) + pino(1372, 564, 0.82, 1) + biblioteca(1100, 558, 1) +
        toro(rnd, 884, 562, 0.86, id) + toro(rnd, 1320, 562, 0.86, id),
      suelo: agua(rnd, 560, id) + reflejos(rnd, [[1100, 'luz', 390, 54], [776, 'luz-2', 70, 42], [1458, 'luz-2', 64, 40], [884, 'luz', 20, 46], [1320, 'luz', 20, 46], [lx, 'luna', 60, 60]], 562) + loto(690, 590, 0.9, true) + loto(1496, 592, 0.8, false),
      frente: ramaFlorida([-70, 30], [300, 132]) + rocas(rnd, 90, 610, 1.2) + juncos(rnd, 240, 612, 0.81) +
        farol(1544, -8, 1.04, id, { cuerda: 60 }) + farol(1470, -8, 0.74, id, { cuerda: 30, retraso: 1.3, marca: '418' }),
      vivo: pergamino(850, 330, 0.9, -12, 0) + pergamino(1366, 300, 0.74, 14, -2) + pergamino(760, 210, 0.52, 8, -4) + titileo(rnd, 18) + luciernagas(rnd, id, 8, [760, 420, 1480, 590]) + petalos(rnd, o.petalos)
    };
  },

  historia(rnd, id, o) {
    const [lx, ly] = o.luna;
    return {
      cielo: cielo(id) + estrellas(rnd, 130, 300) + lunaLlena(lx, ly, 92, id) + bruma(lx - 250, ly + 40, 300, 14, 0.55) + bruma(lx + 30, ly - 34, 240, 11, 0.4) +
        kumo(rnd, 250, 270, 0.9, 0.65) + kumo(rnd, 1350, 170, 1, 0.7) + kumo(rnd, 1130, 292, 0.6, 0.6),
      lejos: fuji(720, 528, 860, 316, id) + bruma(500, 410, 520, 18, 0.6) + bruma(1120, 372, 360, 14, 0.4) +
        pieza('dragon', { x: 580, y: 170 }) +
        sierra(rnd, { base: 510, alto: 90, paso: 180, tono: 'medio', bosque: 10, pino: 15 }) + bruma(80, 470, 420, 16, 0.45),
      centro: sierra(rnd, { base: 552, alto: 46, paso: 120, tono: 'cerca', bosque: 12, pino: 20 }) +
        casa(rnd, 250, 558, 120, 66) + torii(636, 566, 0.86) + casa(rnd, 830, 556, 134, 76) + casaTe(rnd, 1350, 560, 0.74) + pagoda(rnd, 1090, 558, 1.02, 5) +
        cerezo(1506, 572, 0.92, -0.3) + ristra(892, 456, 1030, 470, 5, 0.55, id, 30) + toro(rnd, 960, 564, 0.8, id),
      suelo: agua(rnd, 560, id) + reflejos(rnd, [[1090, 'luz', 80, 60], [830, 'luz-2', 80, 44], [250, 'luz-2', 70, 40], [1350, 'luz', 180, 50], [636, 'torii', 70, 40], [lx, 'luna', 96, 62]], 562),
      frente: ramaFlorida([-70, 40], [300, 110]) + rocas(rnd, 80, 610, 1.3) + juncos(rnd, 230, 612, 0.95) +
        farol(1540, -8, 1.12, id, { cuerda: 62 }) + farol(1460, -8, 0.78, id, { cuerda: 30, retraso: 1.2, marca: '418' }),
      vivo: voladoras(rnd, id, 26) + petalos(rnd, o.petalos) + titileo(rnd, 10) + luciernagas(rnd, id, 6, [100, 450, 700, 590])
    };
  }
};

export const nombresLugares = Object.keys(LUGARES);

// Donde esta lo mas importante de cada lugar, para recortar en pantallas estrechas.
export const FOCO = { pueblo: 1060, intro: 1040, ia: 1100, web: 1095, python: 1085, ruby: 1100, sql: 1100, historia: 1070 };

const CAPAS = [['cielo', 3], ['lejos', 7], ['centro', 14], ['suelo', 17], ['frente', 26], ['vivo', 26]];

function armar(partes, id, { viewBox, encuadre, quieta, clase, titulo }) {
  inyectarEstilos();
  const svg = (dentro, prof, extra = '') => `<svg ${extra}data-prof="${prof}" viewBox="${viewBox}" preserveAspectRatio="${encuadre} slice" aria-hidden="true">${dentro}</svg>`;
  // Las miniaturas van en un solo dibujo y sin movimiento, que es mas ligero.
  const cuerpo = quieta
    ? `<svg viewBox="${viewBox}" preserveAspectRatio="${encuadre} slice" aria-hidden="true">${definiciones(id)}${CAPAS.filter(([k]) => k !== 'vivo').map(([k]) => partes[k] || '').join('')}</svg>`
    : CAPAS.filter(([k]) => partes[k]).map(([k, prof], i) => svg((i === 0 ? definiciones(id) : '') + partes[k], prof)).join('');
  return `<div class="paisaje escena-arte ${quieta ? 'quieta' : 'viva-capas'} ${clase}" ${titulo ? `role="img" aria-label="${titulo}"` : 'aria-hidden="true"'}>${cuerpo}</div>`;
}

/**
 * Devuelve el HTML de un paisaje.
 * @param {string} lugar  clave de LUGARES
 * @param {object} opciones  `quieta` para miniaturas; `recorte` = ancho visible centrado en lo importante
 */
export function paisaje(lugar = 'pueblo', { semilla = 418, luna = [330, 150], petalosN = 14, clase = '', titulo = '', encuadre = 'xMidYMax', quieta = false, recorte = 0 } = {}) {
  const clave = LUGARES[lugar] ? lugar : 'pueblo';
  const rnd = azar(semilla + clave.length * 97);
  const id = `e${++contador}`;
  if (!recorte && !quieta && typeof innerWidth === 'number' && innerWidth < 700) recorte = 640;
  const partes = LUGARES[clave](rnd, id, { luna: recorte ? [FOCO[clave] - recorte * 0.28, luna[1]] : luna, petalos: petalosN });
  const viewBox = recorte ? `${FOCO[clave] - recorte / 2} 0 ${recorte} 626` : '0 0 1600 626';
  return armar(partes, id, { viewBox, encuadre: recorte ? 'xMidYMax' : encuadre, quieta, clase: `p-${clave} ${clase}`, titulo });
}

/** La entrada de la academia: una composicion alta para la pantalla de acceso. */
export function portal({ semilla = 418 } = {}) {
  const rnd = azar(semilla);
  const id = `e${++contador}`;
  const partes = {
    cielo: `<rect width="900" height="1000" fill="url(#${id}-cielo)"/><ellipse cx="450" cy="800" rx="640" ry="330" fill="url(#${id}-horizonte)"/><rect width="900" height="200" fill="url(#${id}-bokashi)"/>` +
      `<g transform="scale(.56 1.9)">${estrellas(rnd, 220, 300)}</g>` +
      fuegos(rnd, 196, 306, 88, 'flor2') + fuegos(rnd, 330, 208, 56, 'oro-luz', 1.3) + fuegos(rnd, 108, 196, 42, 'reflejo', 2.2) +
      lunaLlena(612, 290, 104, id) + kumo(rnd, 716, 372, 1.15) + kumo(rnd, 196, 436, 0.82, 0.6) + bruma(70, 500, 330, 16, 0.4) + bruma(560, 218, 300, 13, 0.3),
    lejos: fuji(372, 852, 960, 392, id) + bruma(80, 706, 520, 22, 0.55) + bruma(470, 620, 400, 17, 0.42) +
      sierra(rnd, { base: 816, alto: 120, paso: 180, tono: 'medio', bosque: 9, pino: 17, fondo: 1040 }) + bruma(420, 762, 420, 18, 0.45),
    centro: sierra(rnd, { base: 876, alto: 56, paso: 130, tono: 'cerca', bosque: 11, pino: 23, fondo: 1040 }) +
      casa(rnd, 108, 884, 140, 78) + casa(rnd, 866, 884, 130, 82) + pagoda(rnd, 700, 884, 1.12, 5) + torii(288, 894, 1.18) +
      ristra(150, 784, 262, 746, 4, 0.66, id, 40) + ristra(352, 748, 610, 764, 9, 0.66, id, 58) + toro(rnd, 506, 894, 0.95, id),
    suelo: agua(rnd, 876, id, 1000) +
      reflejos(rnd, [[612, 'luna', 130, 110], [700, 'luz', 84, 100], [288, 'torii', 110, 90], [108, 'luz-2', 80, 70], [506, 'luz', 24, 80]], 884) +
      puente(372, 620, 918, 58) + loto(150, 944, 1.2, true) + loto(216, 960, 0.85, false) + loto(806, 950, 1.1, true),
    frente: ramaFlorida([-150, 30], [250, 76]) + ramaFlorida([-80, 96], [430, 118]) + ramaFlorida([-130, 285], [230, 420]) +
      farol(846, -10, 1.55, id, { cuerda: 84, retraso: 0.3 }) + farol(750, -10, 1.05, id, { cuerda: 40, retraso: 1.5, marca: '418' }) + farol(906, -10, 0.9, id, { cuerda: 16, retraso: 2.2 }) +
      rocas(rnd, 70, 1006, 1.6) + juncos(rnd, 846, 1010, 1.25),
    vivo: petalos(rnd, 30).replace(/translate\((\d+(?:\.\d+)?) -20\)/g, (_, x) => `translate(${n(Number(x) * 0.6)} -20)`) +
      grulla(442, 250, 0.8, 1) + grulla(520, 176, 0.5, 1, -5) + luciernagas(rnd, id, 14, [40, 640, 860, 900]) + titileo(rnd, 14, 420)
  };
  return armar(partes, id, { viewBox: '0 0 900 1000', encuadre: 'xMidYMax', quieta: false, clase: 'p-pueblo portal', titulo: 'La ciudad de las linternas de noche' });
}

// Movimiento de capas al mover el puntero (solo en el paisaje indicado).
export function paralaje(contenedor) {
  if (quieto()) return () => {};
  const capas = [...contenedor.querySelectorAll('.paisaje [data-prof]')];
  let pendiente = 0;
  const mover = (ev) => {
    if (pendiente) return;
    pendiente = requestAnimationFrame(() => {
      pendiente = 0;
      const r = contenedor.getBoundingClientRect();
      const dx = (ev.clientX - r.left) / r.width - 0.5, dy = (ev.clientY - r.top) / r.height - 0.5;
      for (const c of capas) {
        const p = Number(c.dataset.prof);
        c.style.transform = `translate(${n(-dx * p)}px, ${n(-dy * p * 0.3)}px)`;
      }
    });
  };
  contenedor.addEventListener('pointermove', mover, { passive: true });
  return () => contenedor.removeEventListener('pointermove', mover);
}
