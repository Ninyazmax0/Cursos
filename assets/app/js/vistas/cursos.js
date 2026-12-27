import { CURSOS } from '../dominio/catalogo.js';
import { yo } from '../dominio/juego.js';
import { tarjetaLugar } from '../componentes/mundo.js';

export async function montar(el) {
  const u = yo();
  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera">
      <h1>El mundo de las 418 linternas</h1>
      <p>Cada lugar es un curso y cada nivel, una linterna. Si no sabes por dónde empezar: Lógica, después Entiende a la IA, y luego el lenguaje que te llame.</p>
    </header>
    <div class="rejilla lugares dobles entra">${CURSOS.map((c) => tarjetaLugar(c, u, { grande: true })).join('')}</div>
  </div>`;
}
