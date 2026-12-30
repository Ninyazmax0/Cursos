// Punto unico de acceso a datos. Dos adaptadores con la misma forma:
//   nube  -> Firebase (los datos de verdad)
//   demo  -> localStorage de esta pestana/navegador, sin tocar la nube
// El modo demo se activa con ?demo en la direccion y dura lo que dure la pestana.

const consulta = new URLSearchParams(location.search);
if (consulta.has('demo')) sessionStorage.setItem('sc418:demo', consulta.get('demo') === 'no' ? '0' : '1');

export const esDemo = sessionStorage.getItem('sc418:demo') === '1';

let adaptador = null;

export async function datos() {
  if (!adaptador) adaptador = esDemo ? import('./demo.js') : import('./nube.js');
  return adaptador;
}
