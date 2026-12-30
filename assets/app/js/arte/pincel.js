// Herramientas de dibujo y paletas de las estampas.
// Todo el paisaje usa clases (.f-teja, .s-linea, .t-c1) que apuntan a variables CSS,
// asi cada lugar tiene su paleta y el mismo dibujo sirve de noche y de dia.

export function azar(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const n = (v) => Math.round(v * 10) / 10;
export const P = ([x, y]) => `${n(x)} ${n(y)}`;
export const entre = (r, a, b) => a + r() * (b - a);
export const elige = (r, lista) => lista[Math.floor(r() * lista.length)];

export const circulo = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0z`;
export const elipse = (x, y, rx, ry) => `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0z`;
// Todas las formas cerradas giran en el mismo sentido que los circulos: asi se unen sin huecos.
export const caja = (x, y, w, h) => `M${n(x)} ${n(y)}v${n(h)}h${n(w)}v${n(-h)}z`;
export const poli = (pts) => `M${pts.map(P).join('L')}Z`;
export const linea = (pts) => `M${pts.map(P).join('L')}`;

/** Punto de una curva de Bezier cubica. */
export function bez([a, b, c, d], t) {
  const u = 1 - t;
  return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]);
}

/** Normal unitaria de la curva en t. */
export function normal([a, b, c, d], t) {
  const u = 1 - t;
  const [dx, dy] = [0, 1].map((i) => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]));
  const k = Math.hypot(dx, dy) || 1;
  return [-dy / k, dx / k];
}

/** Trazo que cambia de grosor (ramas, cuerpos): contorno relleno. */
export function afinado(curva, ancho, pasos = 14) {
  const izq = [], der = [];
  for (let i = 0; i <= pasos; i++) {
    const t = i / pasos;
    const [x, y] = bez(curva, t);
    const [nx, ny] = normal(curva, t);
    const w = ancho(t) / 2;
    izq.push([x + nx * w, y + ny * w]);
    der.push([x - nx * w, y - ny * w]);
  }
  return { d: poli(izq.concat(der.slice().reverse())), izq, der };
}

/** Curva suave que pasa por los puntos (Catmull-Rom). */
export function suave(pts, cerrar = false) {
  const en = (i) => (cerrar ? pts[(i + pts.length) % pts.length] : pts[Math.max(0, Math.min(pts.length - 1, i))]);
  let d = `M${P(pts[0])}`;
  for (let i = 0; i < (cerrar ? pts.length : pts.length - 1); i++) {
    const [a, b, c, e] = [en(i - 1), en(i), en(i + 1), en(i + 2)];
    d += `C${P([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${P([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${P(c)}`;
  }
  return d + (cerrar ? 'Z' : '');
}

/**
 * Junta muchas formas del mismo color en un solo <path>. El orden de las
 * claves declara el orden de pintado.
 */
export function lote(...orden) {
  const m = new Map(orden.map((c) => [c, '']));
  return {
    pon(clase, d) { m.set(clase, (m.get(clase) || '') + d); },
    sacar() {
      return [...m].filter(([, d]) => d).map(([c, d]) => {
        const [clases, ancho, opacidad] = c.split('|');
        return `<path class="${clases}" d="${d}"${ancho ? ` stroke-width="${ancho}"` : ''}${opacidad ? ` opacity="${opacidad}"` : ''}/>`;
      }).join('');
    }
  };
}

// ---------------------------------------------------------------- Paletas

const NOCHE = {
  c1: '#070c26', c2: '#14205a', c3: '#3f348a', c4: '#b0568e', brillo: '#ff9d76',
  luna: '#fff7e2', 'luna-m': '#e6d3ae', estrella: '#fdf6ff', niebla: '#9a8fe0',
  lejos: '#47509a', 'lejos-luz': '#7079c6', 'lejos-sombra': '#333a78',
  medio: '#2b2f6e', 'medio-luz': '#484f9c', cerca: '#1b1c4a', 'cerca-luz': '#30336f', bosque: '#14163c',
  nieve: '#f1f2ff', 'nieve-s': '#a6b0e8',
  muro: '#33274f', 'muro-luz': '#4b3a6c', 'muro-sombra': '#1b1433', madera: '#6a3550', 'madera-luz': '#a15668',
  teja: '#23265a', 'teja-luz': '#4f569f', 'teja-sombra': '#0f102c',
  luz: '#ffd27a', 'luz-2': '#ff8b4d', hueco: '#241f47',
  torii: '#e2474d', 'torii-luz': '#ff8570', 'torii-sombra': '#8c2240',
  agua1: '#2b3178', agua2: '#0b0e2e', reflejo: '#b3bbff',
  flor1: '#ffd3e6', flor2: '#f58bbb', flor3: '#a9428a', 'flor-c': '#ffd86b',
  tronco: '#2a1830', 'tronco-luz': '#74425a',
  hoja: '#1d5a57', 'hoja-luz': '#45ad8c', 'hoja-sombra': '#0d2c37',
  piedra: '#4f5388', 'piedra-luz': '#868cc2', 'piedra-sombra': '#282a54',
  oro: '#f2c35c', 'oro-luz': '#ffeaab', 'oro-sombra': '#9d661b',
  linea: '#090819'
};

const DIA = {
  c1: '#4f83da', c2: '#8db9f2', c3: '#d5d3f2', c4: '#ffd7bd', brillo: '#fff0c4',
  luna: '#ff8f61', 'luna-m': '#f4704a', estrella: '#ffffff00', niebla: '#fff5ec',
  lejos: '#7d90d2', 'lejos-luz': '#aab9ec', 'lejos-sombra': '#6274b8',
  medio: '#5a78bc', 'medio-luz': '#86a3dc', cerca: '#43609b', 'cerca-luz': '#668bc1', bosque: '#314d84',
  nieve: '#ffffff', 'nieve-s': '#c2cef4',
  muro: '#ecdccb', 'muro-luz': '#fff5e8', 'muro-sombra': '#bfa391', madera: '#8a4643', 'madera-luz': '#bd6c58',
  teja: '#3c4a83', 'teja-luz': '#7182bf', 'teja-sombra': '#232c57',
  luz: '#fff2c2', 'luz-2': '#ffc26b', hueco: '#666a9b',
  torii: '#dd3f37', 'torii-luz': '#ff7a63', 'torii-sombra': '#9c272f',
  agua1: '#93baf0', agua2: '#416aae', reflejo: '#ffffff',
  flor1: '#fff0f6', flor2: '#ff9fc6', flor3: '#da5f95', 'flor-c': '#ffb22c',
  tronco: '#48293a', 'tronco-luz': '#90605e',
  hoja: '#37845c', 'hoja-luz': '#82c682', 'hoja-sombra': '#1f5946',
  piedra: '#98a0c3', 'piedra-luz': '#d2d8ec', 'piedra-sombra': '#696f98',
  oro: '#e2a22b', 'oro-luz': '#ffdc80', 'oro-sombra': '#935e0f',
  linea: '#222449'
};

// Cada lugar del mundo tiene su propia hora y sus propios colores.
const LUGARES_NOCHE = {
  intro: { c1: '#1c1650', c2: '#57307a', c3: '#c9557a', c4: '#ffb070', brillo: '#ffe29a', niebla: '#ffb9a8', lejos: '#7a4a86', 'lejos-luz': '#b56c94', 'lejos-sombra': '#573270', medio: '#56305f', 'medio-luz': '#8a4a74', cerca: '#351c45', 'cerca-luz': '#5b2f5c', bosque: '#27133a', agua1: '#8a4273', agua2: '#1f0f33', nieve: '#fff0ea', 'nieve-s': '#f3a9a4', flor1: '#ffc08a', flor2: '#f2653f', flor3: '#a62a38' },
  ia: { c1: '#040a1f', c2: '#0b2350', c3: '#14606f', c4: '#6a55b4', brillo: '#7dffe0', niebla: '#7ad6d8', lejos: '#1f4d78', 'lejos-luz': '#3f86a8', 'lejos-sombra': '#15345a', medio: '#143358', 'medio-luz': '#2a5f80', cerca: '#0c1f3c', 'cerca-luz': '#184060', bosque: '#08162d', agua1: '#145066', agua2: '#050c22', reflejo: '#8cf5e6', hoja: '#1b6a62', 'hoja-luz': '#5fd8b4' },
  web: { c1: '#161544', c2: '#4a2d70', c3: '#c25562', c4: '#ffba63', brillo: '#ffe08a', niebla: '#ffc59a', lejos: '#6f4a80', 'lejos-luz': '#a86a8c', 'lejos-sombra': '#503265', medio: '#4a2f5c', 'medio-luz': '#764668', cerca: '#2c1c42', 'cerca-luz': '#4a2b54', bosque: '#1f1232', agua1: '#7a3f6a', agua2: '#1a0e2c', muro: '#4a2c42', 'muro-luz': '#6d4152', hoja: '#2f6b4a', 'hoja-luz': '#8fc457', 'hoja-sombra': '#153828' },
  python: { c1: '#031a24', c2: '#08414c', c3: '#19806f', c4: '#a9dfa0', brillo: '#e8ffb0', luna: '#f4ffe2', 'luna-m': '#cbe6b4', niebla: '#a8eccb', lejos: '#1d6a70', 'lejos-luz': '#45a095', 'lejos-sombra': '#124950', medio: '#104750', 'medio-luz': '#24756e', cerca: '#092c36', 'cerca-luz': '#135052', bosque: '#061f28', teja: '#0f3b47', 'teja-luz': '#2f8a83', 'teja-sombra': '#05191f', agua1: '#12676a', agua2: '#041419', reflejo: '#aaffe2', piedra: '#3f7a78', 'piedra-luz': '#86c4b0', 'piedra-sombra': '#1d4248', muro: '#2b6a68', 'muro-luz': '#3f8a82', 'muro-sombra': '#12363c', madera: '#7a3f3a', 'madera-luz': '#a86250' },
  ruby: { c1: '#13041a', c2: '#46092f', c3: '#a61f49', c4: '#ff8257', brillo: '#ffc06a', luna: '#ffe6d6', 'luna-m': '#f4bda6', niebla: '#ff8d8d', lejos: '#6c1c45', 'lejos-luz': '#a83655', 'lejos-sombra': '#4a1036', medio: '#451033', 'medio-luz': '#731f46', cerca: '#270a24', 'cerca-luz': '#471536', bosque: '#1b061a', piedra: '#5a2748', 'piedra-luz': '#94456a', 'piedra-sombra': '#2f102c', agua1: '#7e1f46', agua2: '#160516', reflejo: '#ffb0b8' },
  sql: { c1: '#030720', c2: '#0b1746', c3: '#21367a', c4: '#8f6f7c', brillo: '#ffd68a', niebla: '#7f96e0', muro: '#232a56', 'muro-luz': '#37427a', 'muro-sombra': '#111536', madera: '#5a3f34', 'madera-luz': '#94694a', teja: '#17234e', 'teja-luz': '#3b5296' },
  historia: { c1: '#0e0618', c2: '#37103c', c3: '#8c2344', c4: '#f09a4c', brillo: '#ffd27a', luna: '#ffe9c2', 'luna-m': '#f2c48a', niebla: '#ff9a80', lejos: '#62214e', 'lejos-luz': '#9c3a60', 'lejos-sombra': '#43143e', medio: '#3f1338', 'medio-luz': '#6a224a', cerca: '#220a28', 'cerca-luz': '#3e1238', bosque: '#18061e', agua1: '#6e2146', agua2: '#12051a', teja: '#2c0f34', 'teja-luz': '#6b2a55', 'teja-sombra': '#14061a', muro: '#3c1536', 'muro-luz': '#5a2245', 'muro-sombra': '#1d0920' }
};

const LUGARES_DIA = {
  intro: { c1: '#8b7fd8', c2: '#f0a3b6', c3: '#ffcfa3', c4: '#fff0c2', lejos: '#b586b8', 'lejos-luz': '#dcb0d0', 'lejos-sombra': '#946aa0', medio: '#9a6c9c', 'medio-luz': '#c394b8', cerca: '#7a4f80', 'cerca-luz': '#a4749c', bosque: '#62396a', flor1: '#ffd0a0', flor2: '#f4724a', flor3: '#c03c40', agua1: '#e7a9b4', agua2: '#8a5f96' },
  ia: { c1: '#3f7fc4', c2: '#7fc6dc', c3: '#c6f0e2', c4: '#e8d8fa', lejos: '#5f9ec0', medio: '#44809f', cerca: '#2f627f', bosque: '#224c66', agua1: '#8fd3d8', agua2: '#2f7a92' },
  web: { c1: '#5b86d8', c2: '#b9b6ee', c3: '#ffcbb0', c4: '#ffe8ab', muro: '#f0d9c0', 'muro-luz': '#fff0dc', hoja: '#4a8c4c', 'hoja-luz': '#a8d464' },
  python: { c1: '#3f9ab0', c2: '#8fd4c4', c3: '#d3f2c8', c4: '#fdf6c8', lejos: '#62aa9a', 'lejos-luz': '#98d2bc', 'lejos-sombra': '#478b82', medio: '#438d7d', 'medio-luz': '#70b89c', cerca: '#2c6d62', 'cerca-luz': '#4a9580', bosque: '#1f574e', teja: '#1f6a70', 'teja-luz': '#4fa8a0', agua1: '#8ed8c6', agua2: '#2b7f78', muro: '#e6f0dc', 'muro-luz': '#f8fff0', 'muro-sombra': '#9fbcae' },
  ruby: { c1: '#a4508a', c2: '#ea7f90', c3: '#ffb49c', c4: '#ffe2b8', lejos: '#b15a7c', 'lejos-luz': '#d98aa0', medio: '#94416a', 'medio-luz': '#bc6486', cerca: '#733054', 'cerca-luz': '#9a4a6c', bosque: '#5a2242', piedra: '#9b5578', 'piedra-luz': '#cf8fa8', 'piedra-sombra': '#6d3458', agua1: '#f29aa0', agua2: '#8f3a62' },
  sql: { c1: '#3a62b8', c2: '#7d9fe0', c3: '#c3cdf2', c4: '#ffe4bd', muro: '#e6dcc8', 'muro-luz': '#fbf4e4', 'muro-sombra': '#b6a98e' },
  historia: { c1: '#86519c', c2: '#e2748a', c3: '#ffb07c', c4: '#ffe6a8', lejos: '#a5567e', 'lejos-luz': '#cc86a0', medio: '#88406a', 'medio-luz': '#b06086', cerca: '#6a2e56', 'cerca-luz': '#8e456e', bosque: '#522246', teja: '#5a2a5e', 'teja-luz': '#8a4f88', muro: '#f0d4c0', 'muro-luz': '#ffeadb', 'muro-sombra': '#bd948c', agua1: '#f0a0a0', agua2: '#8a3a68' }
};

// Ruido de papel: un unico mosaico que el navegador dibuja una vez.
const PAPEL = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .96 0 0 0 0 .9 0 0 0 .9 -.34'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\")";

export function inyectarEstilos() {
  if (typeof document === 'undefined' || document.getElementById('arte-css')) return;
  const vars = (o) => Object.entries(o).map(([k, v]) => `--a-${k}:${v}`).join(';');
  let css = `.escena-arte{${vars(NOCHE)}}`;
  for (const [k, v] of Object.entries(LUGARES_NOCHE)) css += `.escena-arte.p-${k}{${vars(v)}}`;
  css += `:root[data-tema='dia'] .escena-arte{${vars(DIA)}}`;
  for (const [k, v] of Object.entries(LUGARES_DIA)) css += `:root[data-tema='dia'] .escena-arte.p-${k}{${vars(v)}}`;
  for (const k of Object.keys(NOCHE)) css += `.escena-arte .f-${k}{fill:var(--a-${k})}.escena-arte .s-${k}{stroke:var(--a-${k})}.escena-arte .t-${k}{stop-color:var(--a-${k})}`;
  css += `
.escena-arte{position:relative;width:100%;height:100%;overflow:hidden;background:var(--a-c2)}
.escena-arte>svg{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block}
.escena-arte .nf{fill:none}
.escena-arte path,.escena-arte use{stroke-linecap:round;stroke-linejoin:round}
.escena-arte.viva-capas>svg[data-prof]{left:-14px;top:-8px;width:calc(100% + 28px);height:calc(100% + 16px);will-change:transform}
.escena-arte::after{content:'';position:absolute;inset:0;background:${PAPEL};opacity:.13;pointer-events:none}
:root[data-tema='dia'] .escena-arte::after{opacity:.22}
.escena-arte .mece{animation:mecer 5.5s ease-in-out infinite;transform-origin:0 0}
.escena-arte .late{animation:latir 3.2s ease-in-out infinite}
.escena-arte .flota{animation:flotar 6s ease-in-out infinite}
.escena-arte .vuela{animation:planear 17s ease-in-out infinite}
.escena-arte .luciernaga{animation:errar 9s ease-in-out infinite,latir 2.3s ease-in-out infinite}
.escena-arte .sube{animation:ascender 22s linear infinite}
.escena-arte.quieta *{animation:none!important}
@keyframes planear{50%{transform:translate(-42px,-16px)}}
@keyframes errar{25%{transform:translate(18px,-14px)}50%{transform:translate(-6px,-26px)}75%{transform:translate(-20px,-8px)}}
@keyframes ascender{from{transform:translateY(40px);opacity:0}12%{opacity:1}80%{opacity:.9}to{transform:translateY(-240px);opacity:0}}`;
  const hoja = document.createElement('style');
  hoja.id = 'arte-css';
  hoja.textContent = css;
  document.head.appendChild(hoja);
}
