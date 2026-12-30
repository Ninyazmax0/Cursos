// Pinta la silueta de la pantalla pedida en cuanto puede, antes de que cargue toda la app.
// Solo depende de esqueleto.js para llegar cuanto antes.
import { esqueleto, rutasConEsqueleto } from './componentes/esqueleto.js';

const [primera, ...args] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean);
const pedida = primera || 'inicio';
const ruta = rutasConEsqueleto.includes(pedida) ? pedida : 'perdido';
const vista = document.getElementById('vista');

// Si la app ya pinto algo, no se toca.
if (vista?.querySelector(':scope > .cargando')) {
  if (['taller', 'chat', 'historia'].includes(ruta)) vista.classList.add('ancha');
  vista.innerHTML = esqueleto(ruta, args);
}
