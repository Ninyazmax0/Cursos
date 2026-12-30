import { chai } from '../arte/chai.js';

export async function montar(el) {
  el.innerHTML = `<div class="vacio">${chai('sorpresa')}<h2>Aquí no hay nada todavía</h2><p>La dirección no lleva a ninguna sala de la academia. Chai tampoco sabe cómo llegaste.</p><a class="boton principal" href="#/">Volver al inicio</a></div>`;
}
