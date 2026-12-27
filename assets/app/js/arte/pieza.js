// Coloca las piezas sueltas (assets/app/piezas/*.svg) dentro de un dibujo.
// Para cambiar como se ve algo se edita su .svg; aqui solo se decide donde va.
import { PIEZAS } from './piezas.js';
import { n } from './pincel.js';

// Una pieza puede llevar otras dentro: <use href="otra.svg#pieza" transform="..."/>
const ANIDADA = /<use href="([\w-]+)\.svg#pieza"([^>]*?)(?:\/>|><\/use>)/g;
const abiertas = new Map();

function abrir(nombre) {
  if (!abiertas.has(nombre)) {
    if (PIEZAS[nombre] === undefined) console.warn(`No existe la pieza "${nombre}"`);
    abiertas.set(nombre, ''); // corta las piezas que se contengan a si mismas
    abiertas.set(nombre, (PIEZAS[nombre] || '').replace(ANIDADA, (_, hija, atributos) => `<g${atributos}>${abrir(hija)}</g>`));
  }
  return abiertas.get(nombre);
}

let veces = 0;
const f = (v) => +v.toFixed(3);

/**
 * @param {string} nombre  archivo de la pieza, sin .svg
 * @param {object} donde   `x`, `y`: donde va su punto de apoyo; `s` (o `sx`, `sy`): tamano, negativo = espejo;
 *   `giro` en grados; `escena`: id del dibujo, para sus degradados; `anima` y `retraso`: movimiento;
 *   `estilo`: CSS del envoltorio, para cambiar colores; `tono`: color de las gemas.
 */
export function pieza(nombre, { x = 0, y = 0, s = 1, sx = s, sy = s, giro = 0, escena = '', anima = '', retraso = 0, duracion = 0, estilo = '', tono = 'rubi' } = {}) {
  let dibujo = abrir(nombre);
  if (escena) dibujo = dibujo.replaceAll('url(#g-gema)', `url(#g-gema-${tono})`).replaceAll('url(#g-', `url(#${escena}-`);
  if (dibujo.includes('local-')) {
    // Mascaras y recortes propios de la pieza: cada copia necesita los suyos.
    const marca = `p${++veces}`;
    dibujo = dibujo.replaceAll('id="local-', `id="${marca}-`).replaceAll('url(#local-', `url(#${marca}-`);
  }
  // El movimiento va en un grupo aparte para que no pise la posicion.
  if (anima) dibujo = `<g class="${anima}" style="animation-delay:${n(retraso)}s${duracion ? `;animation-duration:${n(duracion)}s` : ''}">${dibujo}</g>`;
  const donde = `translate(${n(x)} ${n(y)})${giro ? ` rotate(${n(giro)})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${f(sx)} ${f(sy)})` : ''}`;
  return `<g transform="${donde}"${estilo ? ` style="${estilo}"` : ''}>${dibujo}</g>`;
}
