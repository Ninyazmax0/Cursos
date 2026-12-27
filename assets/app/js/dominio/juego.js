// Estado del alumno y reglas: progreso, puntos, monedas, logros y racha.
import LOGROS from '../../contenido/logros.js';
import { datos } from '../datos/index.js';
import { CURSOS, cursoPorId } from './catalogo.js';
import { aviso } from '../ui.js';
import { sello, RAREZAS } from '../arte/sellos.js';

export { LOGROS };
export const PREMIO = { common: 100, rare: 300, epic: 500, legendary: 1000 };
export const MONEDAS = { nivel: 40, dominado: 60, reto: 30 };

let usuario = null;
const suscriptores = new Set();

export const yo = () => usuario;
export const alCambiar = (fn) => { suscriptores.add(fn); return () => suscriptores.delete(fn); };
const avisarCambio = () => suscriptores.forEach((f) => f(usuario));

export const esFundador = (u) => u?.id === 'steven' || u?.id === 'amelia';

export async function iniciarSesion() {
  const d = await datos();
  const id = await d.sesionId();
  if (!id) return null;
  let remoto = null;
  try { remoto = await d.leerUsuario(id); } catch (e) { console.warn('Sin conexión con la base', e); }
  if (!remoto) {
    // Sin red: se usa la copia que dejo el inicio de sesion.
    try { remoto = JSON.parse(localStorage.getItem('currentUser')); } catch { remoto = null; }
    // Sin ficha que mostrar se cierra la sesión, para no rebotar entre la portada y el login.
    if (!remoto || remoto.id !== id) { await d.cerrarSesion(); return null; }
    delete remoto.password;
  }
  usuario = remoto;
  d.recordarSesion(usuario);
  if (d.modo === 'nube') await traerCursoDeLumen();
  return usuario;
}

// El curso de Python con Lumen guardaba el avance solo en el navegador. Se pasa a la cuenta
// una única vez (quien entre primero en este equipo), sin borrar la copia antigua.
async function traerCursoDeLumen() {
  try {
    if (localStorage.getItem('sc418:lumen-traido')) return;
    const hechosAntes = JSON.parse(localStorage.getItem('academia:python-duo:v1') || 'null')?.completedLevelIds;
    if (!Array.isArray(hechosAntes) || !hechosAntes.length) return;
    const p = progreso(usuario, 'python');
    for (const id of hechosAntes) {
      const base = /^core-(\d+)$/.exec(id);
      if (base) p.completedLevels.push(Number(base[1]) - 1);
      else if (/^[A-D]-\d\d$/.test(id)) p.routes.push(id);
    }
    p.completedLevels = [...new Set(p.completedLevels)].sort((a, b) => a - b);
    p.routes = [...new Set(p.routes)];
    p.unlockedLevel = Math.max(p.unlockedLevel, ...p.completedLevels.map((i) => i + 2));
    const llave = cursoPorId('python').llave;
    if (await guardar({ [llave]: { ...usuario[llave], ...p } }, { silencio: true })) localStorage.setItem('sc418:lumen-traido', usuario.id);
  } catch (e) { console.warn('No se pudo traer el avance anterior de Python', e); }
}

export async function guardar(cambios, { silencio = false } = {}) {
  Object.assign(usuario, cambios);
  const d = await datos();
  d.recordarSesion(usuario);
  avisarCambio();
  try {
    await d.guardarUsuario(usuario.id, cambios);
    return true;
  } catch (e) {
    console.error(e);
    if (!silencio) aviso('No se pudo guardar', 'Tu cambio quedó en este navegador. Revisa tu conexión.', 'error');
    return false;
  }
}

// ---------- Progreso ----------
export function progreso(u, cursoId) {
  const curso = cursoPorId(cursoId);
  const p = u?.[curso.llave] || {};
  return {
    completedLevels: [...(p.completedLevels || [])].map(Number),
    unlockedLevel: p.unlockedLevel || 1,
    quizScores: { ...(p.quizScores || {}) },
    steps: { ...(p.steps || {}) },
    routes: [...(p.routes || [])],
    routeScores: { ...(p.routeScores || {}) }
  };
}

export function hechos(u, cursoId) {
  const p = progreso(u, cursoId);
  return new Set([...p.completedLevels.map(String).map((i) => String(Number(i) + 1)), ...p.routes]);
}

export const nivelHecho = (u, nivel) => {
  const p = progreso(u, nivel.curso);
  return nivel.ruta ? p.routes.includes(nivel.ruta) : p.completedLevels.includes(nivel.idx);
};

export const nivelAbierto = (u, nivel) => !nivel.anterior || nivelHecho(u, nivel) || nivelHecho(u, nivel.anterior) || esFundador(u);

export const pasosHechos = (u, nivel) => new Set(progreso(u, nivel.curso).steps[nivel.ruta || nivel.idx] || []);

export const notaDe = (u, nivel) => {
  const p = progreso(u, nivel.curso);
  return nivel.ruta ? p.routeScores[nivel.ruta] : p.quizScores[nivel.idx];
};

export const totalHechos = (u) => CURSOS.reduce((n, c) => n + hechos(u, c.id).size, 0);
export const xp = (u) => totalHechos(u) * 100 + (u?.achievements?.length || 0) * 50;

const RANGOS = [[0, 'Brote'], [500, 'Aprendiz'], [1500, 'Artesano'], [3500, 'Farolero'], [7000, 'Maestro'], [12000, 'Leyenda']];
export function rango(u) {
  if (esFundador(u)) return { nombre: u.rank || 'Fundador', piso: xp(u), techo: null, avance: 1 };
  const puntos = xp(u);
  let i = 0;
  while (i + 1 < RANGOS.length && puntos >= RANGOS[i + 1][0]) i++;
  const piso = RANGOS[i][0], techo = RANGOS[i + 1]?.[0] ?? null;
  return { nombre: RANGOS[i][1], siguiente: RANGOS[i + 1]?.[1], piso, techo, avance: techo ? (puntos - piso) / (techo - piso) : 1 };
}

// Que pasos cuentan como "entendi esto" (hace falta uno para encender la linterna, si el nivel los tiene).
export const PASOS_COMPRENSION = ['adivina', 'caza', 'hazlo'];

export async function registrarPaso(nivel, paso, disponibles) {
  const p = progreso(usuario, nivel.curso);
  const llave = nivel.ruta || nivel.idx;
  const lista = new Set(p.steps[llave] || []);
  if (lista.has(paso)) return;
  lista.add(paso);
  p.steps[llave] = [...lista];
  const curso = cursoPorId(nivel.curso);
  await guardar({ [curso.llave]: { ...usuario[curso.llave], ...p, lastUpdated: new Date().toISOString() } });
  if (nivelHecho(usuario, nivel)) await comprobarDominio(nivel, disponibles);
  else await intentarEncender(nivel, disponibles);
}

async function comprobarDominio(nivel, disponibles) {
  const hechosYa = pasosHechos(usuario, nivel);
  if (hechosYa.has('dominado') || !disponibles.length || !disponibles.every((x) => hechosYa.has(x))) return;
  const curso = cursoPorId(nivel.curso);
  const p = progreso(usuario, nivel.curso);
  const llave = nivel.ruta || nivel.idx;
  p.steps[llave] = [...hechosYa, 'dominado'];
  await guardar({ [curso.llave]: { ...usuario[curso.llave], ...p }, coins: (usuario.coins || 0) + MONEDAS.dominado });
  aviso('Linterna dorada', `Completaste todo el nivel. +${MONEDAS.dominado} monedas.`, 'premio');
}

/** Si el quiz esta aprobado y hay al menos un paso de comprension, el nivel queda completado. */
async function intentarEncender(nivel, disponibles) {
  const nota = notaDe(usuario, nivel);
  if (nota === undefined || nivelHecho(usuario, nivel)) return false;
  const hechosYa = pasosHechos(usuario, nivel);
  const pide = disponibles.filter((x) => PASOS_COMPRENSION.includes(x));
  if (pide.length && !pide.some((x) => hechosYa.has(x))) return false;
  const curso = cursoPorId(nivel.curso);
  const p = progreso(usuario, nivel.curso);
  if (nivel.ruta) p.routes = [...new Set([...p.routes, nivel.ruta])];
  else {
    p.completedLevels = [...new Set([...p.completedLevels, nivel.idx])].sort((a, b) => a - b);
    p.unlockedLevel = Math.max(p.unlockedLevel, nivel.idx + 2);
  }
  await guardar({ [curso.llave]: { ...usuario[curso.llave], ...p, lastUpdated: new Date().toISOString() }, coins: (usuario.coins || 0) + MONEDAS.nivel });
  aviso('Linterna encendida', `${nivel.titulo}. +${MONEDAS.nivel} monedas.`, 'premio');
  await comprobarDominio(nivel, disponibles);
  await revisarLogros();
  return true;
}

export async function registrarQuiz(nivel, aciertos, total, disponibles) {
  const nota = Math.round((aciertos / total) * 10);
  const aprobado = aciertos >= Math.ceil(total * 0.7);
  const curso = cursoPorId(nivel.curso);
  const historial = [...(usuario.quizHistory || []), { courseId: nivel.curso, level: nivel.ruta || nivel.idx, score: nota, total, percentage: Math.round((aciertos / total) * 100), date: new Date().toISOString() }].slice(-200);
  const cambios = { quizHistory: historial };
  if (aprobado) {
    const p = progreso(usuario, nivel.curso);
    // La primera nota aprobada se conserva.
    if (nivel.ruta) p.routeScores[nivel.ruta] ??= nota;
    else p.quizScores[nivel.idx] ??= nota;
    cambios[curso.llave] = { ...usuario[curso.llave], ...p, lastUpdated: new Date().toISOString() };
  }
  await guardar(cambios);
  let encendido = nivelHecho(usuario, nivel);
  if (aprobado && !encendido) encendido = await intentarEncender(nivel, disponibles);
  if (aprobado && aciertos === total && total >= 10 && !nivel.ruta && nivel.idx >= 19) await otorgar('quiz_genius');
  return { nota, aprobado, encendido };
}

// ---------- Logros ----------
const EXTRA_POR_LOGRO = { secret_void: ['aura-secret-void'], web_master: ['aura-secret-hacker'], python_master: ['aura-secret-fire'], secret_nature: ['aura-secret-nature'], marriage_contract: ['aura-bride-time'], steven_moon: ['aura-divine-moon'], bug_master: ['aura-secret-time'] };

// Los sellos que la academia vieja daba a quienes la fundaron.
const DE_FUNDADOR = {
  steven: ['pixel_perfect', 'dream_architect', 'coffee_overdose', 'bug_lord', 'frontend_god', 'steven_moon', 'marriage_contract'],
  amelia: ['backend_queen', 'database_keeper', 'logic_master', 'server_whisperer', 'security_protocol']
};

// Entrega lo que ya corresponde (sellos de fundador y marcos de sellos que se tienen), sin una ristra de avisos.
async function ponerAlDia() {
  const tenia = usuario.achievements || [];
  const nuevos = (DE_FUNDADOR[usuario.id] || []).filter((id) => !tenia.includes(id));
  const marcos = new Set(usuario.inventory?.auras || []);
  const antes = marcos.size;
  [...tenia, ...nuevos].forEach((id) => EXTRA_POR_LOGRO[id]?.forEach((m) => marcos.add(m)));
  if (DE_FUNDADOR[usuario.id]) marcos.add(`aura-founder-${usuario.id}`);
  if (!nuevos.length && marcos.size === antes) return;
  const premio = nuevos.reduce((n, id) => n + (PREMIO[LOGROS.find((l) => l.id === id)?.rarity] || 100), 0);
  await guardar({ achievements: [...tenia, ...nuevos], coins: (usuario.coins || 0) + premio, inventory: { ...usuario.inventory, auras: [...marcos] } });
  aviso('Tu colección se puso al día', `Volvieron ${marcos.size - antes} marcos${nuevos.length ? ` y ${nuevos.length} sellos` : ''}.`, 'premio');
}

export async function otorgar(id) {
  if (!usuario || (usuario.achievements || []).includes(id)) return false;
  const logro = LOGROS.find((l) => l.id === id);
  if (!logro) return false;
  const premio = PREMIO[logro.rarity] || 100;
  const cambios = { achievements: [...(usuario.achievements || []), id], coins: (usuario.coins || 0) + premio };
  const regalos = EXTRA_POR_LOGRO[id];
  if (regalos) cambios.inventory = { ...usuario.inventory, auras: [...new Set([...(usuario.inventory?.auras || []), ...regalos])] };
  await guardar(cambios);
  aviso(`Sello nuevo: ${logro.name}`, `${RAREZAS[logro.rarity]?.nombre || ''} · +${premio} monedas`, 'premio', sello(logro));
  if (cambios.achievements.length >= 10) await otorgar('secret_void');
  return true;
}

export async function revisarLogros() {
  if (!usuario) return;
  await ponerAlDia();
  const u = usuario;
  const cuenta = (c) => hechos(u, c).size;
  const basicos = ['web', 'python', 'ruby', 'database'];
  const total = totalHechos(u);
  const reglas = {
    first_login: true,
    secret_void: (u.achievements || []).length >= 10,
    first_blood: total >= 1,
    novice_dev: total >= 5,
    half_way: CURSOS.some((c) => cuenta(c.id) >= 10),
    web_expert: cuenta('web') >= 10,
    web_master: cuenta('web') >= 20,
    python_master: progreso(u, 'python').completedLevels.length >= 20,
    ruby_expert: cuenta('ruby') >= 10,
    ruby_master: cuenta('ruby') >= 20,
    db_expert: cuenta('database') >= 10,
    db_master: cuenta('database') >= 20,
    polyglot_starter: basicos.every((c) => cuenta(c) >= 1),
    streak_3: (u.streak || 0) >= 3,
    streak_7: (u.streak || 0) >= 7,
    // El marco de fundador es un regalo: no cuenta como compra.
    buyer: (u.inventory?.auras || []).some((a) => !a.startsWith('aura-founder-')),
    collector: (u.inventory?.auras?.length || 0) >= 5
  };
  for (const [id, cumple] of Object.entries(reglas)) if (cumple) await otorgar(id);
  // auras que se ganan por terminar un curso
  const porCurso = { web: 'aura-course-web', python: 'aura-course-py', ruby: 'aura-course-ruby', database: 'aura-course-db', intro: 'aura-course-logic' };
  const nuevas = Object.entries(porCurso)
    .filter(([c, a]) => progreso(u, c).completedLevels.length >= cursoPorId(c).niveles - (c === 'python' ? 80 : 0) && !(u.inventory?.auras || []).includes(a))
    .map(([, a]) => a);
  if (nuevas.length) await guardar({ inventory: { ...u.inventory, auras: [...(u.inventory?.auras || []), ...nuevas] } });
}

export async function contarVisita(ruta) {
  if (!usuario) return;
  let vistas = [];
  try { vistas = JSON.parse(localStorage.getItem('visitedPages')) || []; } catch { /* nada */ }
  if (!vistas.includes(ruta)) {
    vistas.push(ruta);
    localStorage.setItem('visitedPages', JSON.stringify(vistas.slice(-30)));
  }
  if (vistas.length >= 5) await otorgar('explorer');
}

/** Racha diaria: se cuenta por dia de calendario, no por tramos de 24 horas. */
export async function tocarRacha() {
  if (!usuario) return;
  const hoy = new Date().toDateString();
  if (usuario.lastActiveDate === hoy) return;
  const ayer = new Date(Date.now() - 864e5).toDateString();
  const racha = usuario.lastActiveDate === ayer ? (usuario.streak || 0) + 1 : usuario.lastActiveDate ? 1 : Math.max(1, usuario.streak || 1);
  await guardar({ streak: racha, lastActiveDate: hoy }, { silencio: true });
}
