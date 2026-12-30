// Un solo sitio decide si la academia se mueve. Sigue al sistema mientras no elijas; lo que elijas manda.
const sistema = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const elegido = () => { try { return localStorage.getItem('movimiento'); } catch { return null; } };

export function aplicar() {
  const m = elegido();
  document.documentElement.dataset.movimiento = (m ? m === 'no' : sistema?.matches) ? 'no' : 'si';
}

export const quieto = () => document.documentElement.dataset.movimiento === 'no';
/** El equipo pide menos movimiento y todavía no has dicho nada en la academia. */
export const frenadoPorElSistema = () => !!sistema?.matches && !elegido();

export function alternar() {
  const nuevo = quieto() ? 'si' : 'no';
  try { localStorage.setItem('movimiento', nuevo); } catch { /* solo dura esta página */ }
  // El 3D, el paisaje y el duelo arrancan según este ajuste: recargar es lo más limpio.
  location.reload();
}

aplicar();
