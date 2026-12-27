// Adaptador de prueba: todo vive en localStorage. Sirve para revisar la academia
// sin escribir nada en la base real. Las personas de aqui son inventadas y van marcadas.
import { sinSecretos, idDeChat, ordenarRanking, nivelesPorCurso, nivelesPorTipo } from './comun.js';

export const modo = 'demo';
const LLAVE = 'sc418:demo:bd';
const LLAVE_YO = 'sc418:demo:yo';

const hace = (min) => new Date(Date.now() - min * 60000).toISOString();
const avance = (n) => ({ completedLevels: Array.from({ length: n }, (_, i) => i), unlockedLevel: n + 1, quizScores: Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 9])) });

function semilla() {
  const persona = (id, name, extra) => ({
    id, name, avatar: '', coins: 0, achievements: ['first_login'], inventory: { auras: [] }, equippedAura: '',
    bio: '', tags: [], socialLinks: {}, streak: 1, createdAt: hace(60 * 24 * 40), lastSeen: hace(600), rank: 'Novato', ...extra
  });
  return {
    usuarios: {
      demo: persona('demo', 'Explorador', {
        bio: 'Cuenta de prueba. Todo lo que hagas aquí se queda en este navegador.', tags: ['modo prueba'], coins: 2600, streak: 3, lastSeen: hace(1),
        introProgress: avance(6), webProgress: avance(3), pythonProgress: avance(5), rubyProgress: avance(0), databaseProgress: avance(0),
        achievements: ['first_login', 'first_blood', 'novice_dev', 'streak_3', 'profile_updated'], inventory: { auras: ['aura-c-3'] }, equippedAura: 'aura-c-3'
      }),
      ejemplo_ana: persona('ejemplo_ana', 'Ana (ejemplo)', { webProgress: avance(14), pythonProgress: avance(9), equippedAura: 'aura-secret-nature', inventory: { auras: ['aura-secret-nature'] }, achievements: ['first_login', 'first_blood', 'novice_dev', 'half_way', 'web_expert'], bio: 'Perfil inventado para ver cómo se ve la comunidad.', tags: ['frontend', 'ejemplo'], lastSeen: hace(2) }),
      ejemplo_leo: persona('ejemplo_leo', 'Leo (ejemplo)', { pythonProgress: avance(17), databaseProgress: avance(8), equippedAura: 'aura-l-5', inventory: { auras: ['aura-l-5'] }, achievements: ['first_login', 'first_blood', 'novice_dev', 'half_way', 'python_master', 'quiz_genius'], tags: ['datos'] }),
      ejemplo_mia: persona('ejemplo_mia', 'Mía (ejemplo)', { introProgress: avance(9), rubyProgress: avance(6), equippedAura: 'aura-r-2', inventory: { auras: ['aura-r-2'] }, achievements: ['first_login', 'first_blood', 'novice_dev'], lastSeen: hace(3) })
    },
    chats: {
      demo_ejemplo_ana: {
        participants: ['demo', 'ejemplo_ana'], lastMessage: '¿Probaste Rayos X con los bucles?', lastMessageTime: hace(12), lastSenderId: 'ejemplo_ana',
        mensajes: [
          { id: 'm1', senderId: 'ejemplo_ana', senderName: 'Ana (ejemplo)', type: 'text', text: 'Hola. Este chat es de mentira, sirve para ver el diseño.', timestamp: hace(20), read: true },
          { id: 'm2', senderId: 'ejemplo_ana', senderName: 'Ana (ejemplo)', type: 'text', text: '¿Probaste Rayos X con los bucles?', timestamp: hace(12), read: false }
        ]
      }
    },
    partidas: [{ userId: 'ejemplo_leo', course: 'python', level: 1, gameType: 'bug_hunter', score: 10 }],
    arcade: {
      ejemplo_leo: { userId: 'ejemplo_leo', userName: 'Leo (ejemplo)', totalXP: 140, perfectRuns: 9 },
      ejemplo_ana: { userId: 'ejemplo_ana', userName: 'Ana (ejemplo)', totalXP: 95, perfectRuns: 4 }
    },
    daily_challenges: [], submissions: []
  };
}

let memoria = null;
function bd() {
  if (!memoria) {
    try { memoria = JSON.parse(localStorage.getItem(LLAVE)); } catch { memoria = null; }
    memoria ||= semilla();
  }
  return memoria;
}

const oyentes = new Set();
function guardar() {
  try { localStorage.setItem(LLAVE, JSON.stringify(memoria)); } catch { /* cuota llena: queda en memoria */ }
  oyentes.forEach((f) => f());
}

const copia = (x) => (x == null ? x : JSON.parse(JSON.stringify(x)));
function observar(fn) {
  oyentes.add(fn);
  queueMicrotask(fn);
  return () => oyentes.delete(fn);
}

export async function cambiarClave() { throw new Error('En el modo de prueba no hay contraseña que cambiar.'); }

export function sesionId() {
  const id = localStorage.getItem(LLAVE_YO) || 'demo';
  return bd().usuarios[id] ? id : 'demo';
}
export function recordarSesion(usuario) { localStorage.setItem(LLAVE_YO, usuario.id); }
export function cerrarSesion() {
  localStorage.removeItem(LLAVE_YO);
  sessionStorage.removeItem('sc418:demo');
}
export function reiniciarDemo() {
  localStorage.removeItem(LLAVE);
  localStorage.removeItem(LLAVE_YO);
  memoria = null;
}

export async function leerUsuario(id) { return sinSecretos(copia(bd().usuarios[id])) || null; }
export async function guardarUsuario(id, cambios) {
  const { password, ...limpio } = cambios;
  bd().usuarios[id] = { ...(bd().usuarios[id] || { id }), ...copia(limpio) };
  guardar();
}
export async function listarUsuarios() { return Object.values(bd().usuarios).map((u) => sinSecretos(copia(u))); }
export async function borrarUsuario(id) { delete bd().usuarios[id]; guardar(); }
export async function latido(id, activo = true) {
  const u = bd().usuarios[id];
  if (!u) return;
  u.isOnline = activo;
  if (activo) u.lastSeen = new Date().toISOString();
  guardar();
}

export async function guardarPartida(usuario, curso, nivel, puntaje, tipo) {
  bd().partidas.push({ userId: usuario.id, course: curso, level: nivel, gameType: tipo, score: puntaje });
  const p = (bd().arcade[usuario.id] ||= { userId: usuario.id, userName: usuario.name, totalXP: 0, perfectRuns: 0 });
  p.userName = usuario.name;
  p.totalXP += puntaje;
  if (puntaje === 10) p.perfectRuns += 1;
  guardar();
  return true;
}
export async function rankingArcade(limite = 10) { return ordenarRanking(copia(Object.values(bd().arcade)), limite); }
export async function progresoArcade(uid) {
  const mias = bd().partidas.filter((p) => p.userId === uid);
  return { porCurso: nivelesPorCurso(mias), porTipo: nivelesPorTipo(mias) };
}

export function observarChats(uid, avisar) {
  return observar(() => avisar(Object.entries(bd().chats)
    .filter(([, c]) => c.participants.includes(uid))
    .map(([id, c]) => copia({ id, ...c, mensajes: undefined, sinLeer: c.mensajes.filter((m) => !m.read && m.senderId !== uid).length }))));
}
export function observarMensajes(chatId, avisar) {
  return observar(() => avisar(copia(bd().chats[chatId]?.mensajes || [])));
}
export function observarChat(chatId, avisar) {
  return observar(() => avisar(copia(bd().chats[chatId] || {})));
}
export async function enviarMensaje(yo, otroId, mensaje) {
  const id = idDeChat(yo.id, otroId);
  const chat = (bd().chats[id] ||= { participants: [yo.id, otroId].sort(), mensajes: [] });
  const ahora = new Date().toISOString();
  chat.mensajes.push({ id: 'm' + Date.now() + Math.floor(Math.random() * 1000), senderId: yo.id, senderName: yo.name, read: false, deleted: false, timestamp: ahora, ...mensaje });
  chat.lastMessage = mensaje.type === 'text' ? mensaje.text.slice(0, 120) : mensaje.type === 'image' ? 'Imagen' : (mensaje.fileName || 'Archivo');
  chat.lastMessageTime = ahora;
  chat.lastSenderId = yo.id;
  guardar();
}
export async function borrarMensaje(chatId, mensajeId) {
  const m = bd().chats[chatId]?.mensajes.find((x) => x.id === mensajeId);
  if (m) Object.assign(m, { deleted: true, text: '', fileData: null, fileName: null });
  guardar();
}
export async function marcarLeidos(chatId, ids) {
  const lista = bd().chats[chatId]?.mensajes || [];
  let cambio = false;
  lista.forEach((m) => { if (ids.includes(m.id) && !m.read) { m.read = true; cambio = true; } });
  if (cambio) guardar();
}
export async function escribiendo() { /* sin efecto en prueba */ }

export async function credencialesAdmin() { return { email: 'maestro@prueba.local', password: 'prueba418' }; }
export async function listarColeccion(nombre) { return copia(bd()[nombre] || []); }
export async function borrarDe(nombre, id) {
  if (Array.isArray(bd()[nombre])) bd()[nombre] = bd()[nombre].filter((x) => x.id !== id);
  guardar();
}
export async function actualizarDe(nombre, id, cambios) {
  const x = (bd()[nombre] || []).find((e) => e.id === id);
  if (x) Object.assign(x, cambios);
  guardar();
}
