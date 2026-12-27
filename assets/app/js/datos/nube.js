// Adaptador Firebase. Mismas colecciones y campos que usaba la academia.
import {
  db, collection, doc, setDoc, getDoc, getDocs, onSnapshot, updateDoc, deleteDoc,
  query, orderBy, addDoc, serverTimestamp, where
} from '../../../js/firebase-config.js';
import { quienSoy, esAdmin, salir, cambiarClave as cambiarEnAuth } from './acceso.js';
import { sinSecretos, idDeChat, ordenarRanking, nivelesPorCurso, nivelesPorTipo } from './comun.js';

export const modo = 'nube';

// La sesión la lleva Firebase Authentication.
export const sesionId = () => quienSoy();
export const cambiarClave = (actual, nueva) => cambiarEnAuth(actual, nueva);

export function recordarSesion(usuario) {
  localStorage.setItem('currentUser', JSON.stringify(sinSecretos(usuario)));
}

export async function cerrarSesion() {
  localStorage.removeItem('currentUser');
  await salir();
}

export async function leerUsuario(id) {
  const foto = await getDoc(doc(db, 'users', id));
  return foto.exists() ? sinSecretos({ id, ...foto.data() }) : null;
}

export async function guardarUsuario(id, cambios) {
  const { password, ...limpio } = cambios;
  await setDoc(doc(db, 'users', id), { ...limpio, lastUpdated: new Date().toISOString() }, { merge: true });
}

export async function listarUsuarios() {
  const foto = await getDocs(collection(db, 'users'));
  return foto.docs.map((d) => sinSecretos({ id: d.id, ...d.data() }));
}

export async function borrarUsuario(id) {
  await deleteDoc(doc(db, 'users', id));
}

export async function latido(id, activo = true) {
  try {
    await updateDoc(doc(db, 'users', id), activo ? { isOnline: true, lastSeen: new Date().toISOString() } : { isOnline: false });
  } catch { /* sin conexion: no pasa nada */ }
}

// ---------- Arcade ----------
// Antes vivía en un segundo proyecto de Firebase, que no sabe quién eres: ahora va en el principal.
export async function guardarPartida(usuario, curso, nivel, puntaje, tipo) {
  try {
    const quien = { userId: usuario.id, userName: usuario.name, userAvatar: usuario.avatar || '' };
    const ahora = new Date().toISOString();
    await addDoc(collection(db, 'challenge_runs'), { ...quien, course: curso, level: nivel, gameType: tipo || 'unknown', score: puntaje, timestamp: ahora });
    const ficha = doc(db, 'arcadia_profiles', usuario.id);
    const antes = (await getDoc(ficha)).data() || {};
    await setDoc(ficha, {
      ...quien, lastPlayed: ahora,
      totalXP: (antes.totalXP || 0) + puntaje,
      perfectRuns: (antes.perfectRuns || 0) + (puntaje === 10 ? 1 : 0)
    }, { merge: true });
    return true;
  } catch (e) { console.error('No se pudo guardar la partida', e); return false; }
}

export async function rankingArcade(limite = 10) {
  try {
    const foto = await getDocs(collection(db, 'arcadia_profiles'));
    return ordenarRanking(foto.docs.map((d) => d.data()), limite);
  } catch (e) { console.warn('Sin ranking de arcade', e); return []; }
}

async function partidasDe(uid) {
  const foto = await getDocs(query(collection(db, 'challenge_runs'), where('userId', '==', uid)));
  return foto.docs.map((d) => d.data());
}

export async function progresoArcade(uid) {
  const partidas = await partidasDe(uid);
  return { porCurso: nivelesPorCurso(partidas), porTipo: nivelesPorTipo(partidas) };
}

// ---------- Chat ----------
export function observarChats(uid, avisar) {
  const q = query(collection(db, 'chats'), where('participants', 'array-contains', uid));
  return onSnapshot(q, (foto) => avisar(foto.docs.map((d) => ({ id: d.id, ...d.data() }))), () => avisar([]));
}

export function observarMensajes(chatId, avisar) {
  const q = query(collection(db, 'chats', chatId, 'messages'), orderBy('timestamp', 'asc'));
  return onSnapshot(q, (foto) => avisar(foto.docs.map((d) => ({ id: d.id, ...d.data() }))), () => avisar([]));
}

export async function enviarMensaje(yo, otroId, mensaje) {
  const chatId = idDeChat(yo.id, otroId);
  const resumen = mensaje.type === 'text' ? mensaje.text : mensaje.type === 'image' ? 'Imagen' : (mensaje.fileName || 'Archivo');
  await setDoc(doc(db, 'chats', chatId), {
    participants: [yo.id, otroId].sort(),
    lastMessage: String(resumen).slice(0, 120),
    lastMessageTime: serverTimestamp(),
    lastSenderId: yo.id
  }, { merge: true });
  await addDoc(collection(db, 'chats', chatId, 'messages'), {
    senderId: yo.id, senderName: yo.name, read: false, deleted: false, timestamp: serverTimestamp(), ...mensaje
  });
}

export async function borrarMensaje(chatId, mensajeId) {
  await updateDoc(doc(db, 'chats', chatId, 'messages', mensajeId), { deleted: true, text: '', fileData: null, fileName: null });
}

export async function marcarLeidos(chatId, ids) {
  await Promise.all(ids.map((id) => updateDoc(doc(db, 'chats', chatId, 'messages', id), { read: true }).catch(() => {})));
}

export async function escribiendo(chatId, uid, activo) {
  try { await setDoc(doc(db, 'chats', chatId), { typing: { [uid]: activo ? Date.now() : 0 } }, { merge: true }); } catch { /* opcional */ }
}

export function observarChat(chatId, avisar) {
  return onSnapshot(doc(db, 'chats', chatId), (foto) => avisar(foto.exists() ? foto.data() : {}), () => avisar({}));
}

// ---------- Maestro (admin) ----------
// El permiso de maestro va en la cuenta de Authentication, no en un dato que se pueda escribir.
export const esMaestro = () => esAdmin();

export async function listarColeccion(nombre) {
  const foto = await getDocs(collection(db, nombre));
  return foto.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function borrarDe(nombre, id) {
  await deleteDoc(doc(db, nombre, id));
}

export async function actualizarDe(nombre, id, cambios) {
  await updateDoc(doc(db, nombre, id), cambios);
}
