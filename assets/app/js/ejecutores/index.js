// Fachada comun: ejecutar / trazar / preparar para python, js y ruby.
const FABRICA = {
  python: () => new Worker(new URL('./py.worker.js', import.meta.url), { type: 'module' }),
  js: () => new Worker(new URL('./js.worker.js', import.meta.url), { type: 'module' }),
  ruby: () => new Worker(new URL('./ruby.worker.js', import.meta.url), { type: 'module' })
};
const LIMITE_CARGA = { python: 60000, js: 15000, ruby: 120000 };
const LIMITE_CORRER = { python: 10000, js: 5000, ruby: 12000 };

const motores = new Map();
let serie = 0;

function motor(lenguaje) {
  let m = motores.get(lenguaje);
  if (m) return m;
  const w = FABRICA[lenguaje]();
  m = { w, pendientes: new Map(), listo: false };
  w.onmessage = ({ data }) => {
    const p = m.pendientes.get(data.id);
    if (!p) return;
    if (data.fase === 'corriendo') {
      // A partir de aqui ya cargo: manda el limite corto contra bucles infinitos.
      m.listo = true;
      clearTimeout(p.reloj);
      p.reloj = setTimeout(() => cortar(lenguaje, 'tiempo'), LIMITE_CORRER[lenguaje]);
      return;
    }
    clearTimeout(p.reloj);
    m.pendientes.delete(data.id);
    if (data.ok) { m.listo = true; p.ok(data.resultado); } else p.mal(new Error(data.mensaje));
  };
  w.onerror = (e) => cortar(lenguaje, e.message || 'fallo');
  motores.set(lenguaje, m);
  return m;
}

function cortar(lenguaje, motivo) {
  const m = motores.get(lenguaje);
  if (!m) return;
  m.w.terminate();
  motores.delete(lenguaje);
  for (const p of m.pendientes.values()) {
    clearTimeout(p.reloj);
    if (motivo === 'tiempo') {
      p.ok({ salida: '', pruebas: [], pasos: [], cortado: true, error: { nombre: 'TimeoutError', mensaje: 'La ejecución tardó demasiado.', linea: null, explicacion: 'Casi siempre es un bucle cuya condición nunca deja de cumplirse.' } });
    } else p.mal(new Error('El intérprete se detuvo: ' + motivo));
  }
}

function pedir(lenguaje, accion, extra = {}) {
  if (!FABRICA[lenguaje]) return Promise.reject(new Error(`No hay intérprete para ${lenguaje}.`));
  const m = motor(lenguaje);
  const id = ++serie;
  return new Promise((ok, mal) => {
    const reloj = setTimeout(() => { cortar(lenguaje, 'no respondió a tiempo'); }, LIMITE_CARGA[lenguaje]);
    m.pendientes.set(id, { ok, mal, reloj });
    m.w.postMessage({ id, accion, ...extra });
  });
}

export const puedeCorrer = (l) => Boolean(FABRICA[l]);
export const estaListo = (l) => Boolean(motores.get(l)?.listo);
export const preparar = (l) => pedir(l, 'preparar').catch(() => {});
export const ejecutar = (l, codigo, opciones = {}) => pedir(l, 'correr', { codigo, ...opciones });
export const trazar = (l, codigo, opciones = {}) => pedir(l, 'trazar', { codigo, ...opciones });
// Solo Python: explicar un fallo, y ensayar un programa sobre una carpeta de practica.
export const leerFallo = (codigo, opciones) => pedir('python', 'leer', { codigo, ...opciones });
export const ensayar = (codigo, opciones) => pedir('python', 'escena', { codigo, ...opciones });
