// Quién eres: Firebase Authentication. Por dentro cada cuenta usa un correo interno
// <usuario>@status-code-418.firebaseapp.com; en pantalla se sigue entrando con el nombre de usuario.
import { app } from '../../../js/firebase-config.js';
import {
  getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, deleteUser, onAuthStateChanged, signOut,
  updatePassword, reauthenticateWithCredential, EmailAuthProvider
} from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';

const correo = (id) => `${id}@status-code-418.firebaseapp.com`;
const auth = getAuth(app);

// Firebase tarda un instante en recordar la sesión guardada.
const lista = new Promise((ok) => onAuthStateChanged(auth, () => ok()));

export async function quienSoy() {
  await lista;
  return auth.currentUser ? auth.currentUser.email.split('@')[0] : null;
}
export async function esAdmin() {
  await lista;
  return !!auth.currentUser && (await auth.currentUser.getIdTokenResult()).claims.admin === true;
}
export const entrar = (id, clave) => signInWithEmailAndPassword(auth, correo(id), clave);
export const crearCuenta = (id, clave) => createUserWithEmailAndPassword(auth, correo(id), clave);
export const borrarMiCuenta = () => deleteUser(auth.currentUser);
export const salir = () => signOut(auth);

// Firebase pide la contraseña actual otra vez antes de dejar cambiarla.
export async function cambiarClave(actual, nueva) {
  await lista;
  const yo = auth.currentUser;
  if (!yo) throw new Error('Tu sesión terminó. Vuelve a entrar.');
  try {
    await reauthenticateWithCredential(yo, EmailAuthProvider.credential(yo.email, actual));
  } catch (e) {
    if (/invalid-credential|wrong-password|invalid-login-credentials|INVALID_LOGIN_CREDENTIALS/.test(`${e.code} ${e.message}`)) throw new Error('La contraseña actual no es correcta.');
    throw new Error(mensajeDeError(e));
  }
  try { await updatePassword(yo, nueva); } catch (e) { throw new Error(mensajeDeError(e)); }
}

export function mensajeDeError(e) {
  const codigo = `${e?.code || ''} ${e?.message || ''}`;
  if (/invalid-credential|invalid-login-credentials|INVALID_LOGIN_CREDENTIALS|wrong-password|user-not-found/.test(codigo)) return 'Usuario o contraseña incorrectos.';
  if (/too-many-requests/.test(codigo)) return 'Demasiados intentos seguidos. Espera unos minutos.';
  if (/network-request-failed/.test(codigo)) return 'No hay conexión. Revisa tu internet.';
  if (/operation-not-allowed|configuration-not-found/i.test(codigo)) return 'El acceso con contraseña no está activado en Firebase.';
  return e?.message || 'No se pudo entrar.';
}
