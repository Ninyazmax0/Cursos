// JavaScript aislado en un Worker: ejecutar, comprobar y trazar.
import { instrumentar } from './instrumentar.js';

const ACORN = 'https://cdn.jsdelivr.net/npm/acorn@8.14.0/+esm';

function mostrar(v, hondo = 0, vistos = new Set()) {
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'string') return hondo ? JSON.stringify(v) : v;
  if (typeof v === 'function') return `ƒ ${v.name || ''}()`;
  if (typeof v !== 'object') return String(v);
  if (vistos.has(v)) return '[circular]';
  vistos.add(v);
  let r;
  if (v instanceof Error) r = `${v.name}: ${v.message}`;
  else if (v instanceof Map) r = `Map(${v.size}) {${[...v].slice(0, 8).map(([k, x]) => `${mostrar(k, 1, vistos)} => ${mostrar(x, 1, vistos)}`).join(', ')}}`;
  else if (v instanceof Set) r = `Set(${v.size}) {${[...v].slice(0, 12).map((x) => mostrar(x, 1, vistos)).join(', ')}}`;
  else if (hondo > 2) r = Array.isArray(v) ? '[…]' : '{…}';
  else if (Array.isArray(v)) r = `[${v.slice(0, 30).map((x) => mostrar(x, hondo + 1, vistos)).join(', ')}${v.length > 30 ? ', …' : ''}]`;
  else r = `{ ${Object.keys(v).slice(0, 20).map((k) => `${k}: ${mostrar(v[k], hondo + 1, vistos)}`).join(', ')} }`;
  vistos.delete(v);
  return r;
}

const EXPLICA = {
  ReferenceError: 'Usaste un nombre que no existe en este punto.',
  TypeError: 'Intentaste usar un valor como si fuera otra cosa (por ejemplo, llamar algo que no es función).',
  SyntaxError: 'El código está mal escrito: revisa llaves, paréntesis y comillas.',
  RangeError: 'Un número o tamaño se salió de lo permitido; suele pasar con recursión sin fin.'
};

function describir(e, desfase) {
  const m = /<anonymous>:(\d+):\d+/.exec(e?.stack || '') || /Function:(\d+):\d+/.exec(e?.stack || '');
  const linea = m ? Number(m[1]) - desfase : null;
  return { nombre: e?.name || 'Error', mensaje: e?.message || String(e), linea: linea > 0 ? linea : null, explicacion: EXPLICA[e?.name] || 'Lee el mensaje y revisa la zona indicada.' };
}

function consolaEn(lineas) {
  const escribir = (...a) => { if (lineas.length < 500) lineas.push(a.map((x) => mostrar(x)).join(' ')); };
  return { log: escribir, info: escribir, warn: escribir, error: escribir, debug: escribir, table: (t) => escribir(t) };
}

async function correr({ codigo, pruebas }) {
  const salida = [], resultados = [];
  const prueba = (nombre, ok, detalle = '') => resultados.push({ label: nombre, ok: Boolean(ok), detail: detalle });
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  let error = null;
  try {
    const fn = new Function('console', 'prueba', 'igual', 'salida', 'fuente', `${codigo}\n;return (async () => {\n${pruebas || ''}\n})();`);
    await fn(consolaEn(salida), prueba, igual, salida, codigo);
    await new Promise((r) => setTimeout(r, 30));
  } catch (e) { error = describir(e, 2); }
  return { salida: salida.join('\n'), error, pruebas: resultados };
}

async function trazar({ codigo }) {
  let acorn;
  try { acorn = await import(ACORN); } catch { throw new Error('No se pudo descargar el analizador de JavaScript. Revisa tu conexión.'); }
  let programa;
  try { programa = instrumentar(codigo, acorn); }
  catch (e) { return { pasos: [], error: { nombre: 'SyntaxError', mensaje: e.message, linea: e.loc?.line || null, explicacion: EXPLICA.SyntaxError }, salida: '', cortado: false }; }

  const salida = [], pasos = [], pila = ['programa'];
  const CORTE = Symbol('corte');
  let cortado = false, ultima = 1;
  const foto = (linea, lectores, evento = 'linea') => {
    const vars = [];
    for (const [nombre, leer] of lectores) {
      try {
        const v = leer();
        if (typeof v === 'function') continue;
        const tipo = v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v;
        const txt = mostrar(v, 1);
        vars.push([nombre, txt.length > 90 ? txt.slice(0, 87) + '…' : txt, tipo]);
      } catch { /* todavia no existe */ }
    }
    pasos.push({ linea, evento, vars, pila: [...pila], salida: salida.join('\n').slice(-4000) });
    if (pasos.length >= 700) { cortado = true; throw CORTE; }
  };
  const __t = (linea, lectores) => { ultima = linea; foto(linea, lectores); };
  const __f = (lectores) => foto(ultima, lectores, 'fin');
  let error = null;
  try {
    new Function('console', '__t', '__e', '__s', '__f', programa)(consolaEn(salida), __t, (n) => { pila.push(n); }, () => { pila.pop(); }, __f);
  } catch (e) {
    if (e !== CORTE) { error = describir(e, 2); error.linea = ultima; }
  }
  return { pasos, error, salida: salida.join('\n'), cortado };
}

self.onmessage = async ({ data }) => {
  const { id, accion } = data;
  try {
    if (accion === 'preparar') { self.postMessage({ id, ok: true, resultado: {} }); return; }
    self.postMessage({ id, fase: 'corriendo' });
    self.postMessage({ id, ok: true, resultado: await (accion === 'trazar' ? trazar(data) : correr(data)) });
  } catch (e) {
    self.postMessage({ id, ok: false, mensaje: e?.message || String(e) });
  }
};
