// Como se escribe un ejercicio de «toca»: cada curso tiene un archivo en esta carpeta con
// { nivel: [un ejercicio por ficha] }. En los textos valen `codigo` y **negrita**.
//   T toca · M modifica · E escribe · R rompe · A arregla · Q elige
// Al final admiten { l: lenguaje, prueba: regla, bien: mensaje }. Las reglas estan en componentes/toca.js.
import { esc } from '../../js/ui.js';

const texto = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

const hacer = (verbo) => (idea, codigo, pedido, sol, extra = {}) => ({ verbo, idea: texto(idea), codigo, pedido: texto(pedido), sol, ...extra, ...(extra.bien ? { bien: texto(extra.bien) } : {}) });
export const T = hacer('toca'), M = hacer('modifica'), E = hacer('escribe'), R = hacer('rompe'), A = hacer('arregla');
export const Q = (idea, pedido, opciones, correcta, porque, codigo, extra = {}) => ({ verbo: 'elige', idea: texto(idea), pedido: texto(pedido), opciones: opciones.map(texto), correcta, porque: texto(porque), codigo, ...extra });

const ARCHIVOS = { intro: ['intro'], ia: ['ia'], web: ['web-1', 'web-2'], ruby: ['ruby'], database: ['database'], python: ['python', 'python-2', 'python-a', 'python-b', 'python-c', 'python-d'] };
const POR_DEFECTO = { intro: 'python', ia: 'python', web: 'html', ruby: 'ruby', database: 'sql', python: 'python' };
const PROPIOS = ['python', 'js', 'ruby', 'sql', 'html'];
const cache = new Map();

async function todos(curso) {
  if (!cache.has(curso)) {
    const partes = await Promise.all((ARCHIVOS[curso] || []).map((n) => import(`./${n}.js`).then((m) => m.default)));
    cache.set(curso, Object.assign({}, ...partes));
  }
  return cache.get(curso);
}

/** Los ejercicios de un nivel, con titulo y lenguaje; null si ese nivel no los tiene. */
export async function cargarToca(curso, nivel) {
  const lista = (await todos(curso).catch(() => ({})))[nivel.ruta || nivel.idx];
  if (!lista?.length) return null;
  return lista.map((ej, i) => {
    const ficha = nivel.fichas[i] || {};
    const suyo = ej.l || (PROPIOS.includes(ficha.lenguaje) ? ficha.lenguaje : POR_DEFECTO[curso]);
    return { ...ej, titulo: ficha.titulo || nivel.titulo, lenguaje: suyo };
  });
}
