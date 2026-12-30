// "Lumen leyo tu codigo": cuando algo falla, la explicacion del lector debajo del resultado.
// Si el lector no reconoce el problema no aparece nada.
import { esc } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { leerFallo } from '../ejecutores/index.js';

// El lector escribe `codigo` y **enfasis**; aqui se vuelven etiquetas.
const marcado = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

export async function explicarFallo(donde, { codigo, resultado, editor, pruebas = '', preparacion = '', limpieza = '' }) {
  const caja = document.createElement('section');
  caja.className = 'lector esperando';
  caja.innerHTML = `<img src="assets/img/curso/lumen-pensando.png" alt="" width="72" height="72"><p role="status">Lumen está leyendo tu código…</p>`;
  donde.appendChild(caja);

  let halla = [];
  try {
    halla = await leerFallo(codigo, { pruebas, preparacion, limpieza, resultado: { error: resultado.error || null, pruebas: resultado.pruebas || [] } });
  } catch { /* sin lector la actividad funciona igual */ }
  if (!caja.isConnected) return;
  if (!Array.isArray(halla) || !halla.length) { caja.remove(); return; }

  caja.className = 'lector';
  caja.innerHTML = `<img src="assets/img/curso/lumen-explica.png" alt="" width="72" height="72">
    <div class="lector-texto" role="status"><h4>Lumen leyó tu código</h4>
    ${halla.map((h) => `<article><h5>${esc(h.titulo)}</h5><p>${marcado(h.texto)}</p>
      ${h.comprobado ? `<p class="comprobado">${icono('ok')} ${esc(h.comprobado)}</p>` : ''}
      ${h.linea && editor ? `<button type="button" class="boton mini plano" data-linea="${Number(h.linea)}">${icono('ojo')} Señalar la línea ${Number(h.linea)}</button>` : ''}</article>`).join('')}
    </div>`;
  caja.onclick = (e) => {
    const b = e.target.closest('[data-linea]');
    if (!b) return;
    editor.marcar({ [b.dataset.linea]: 'mala' });
    b.closest('.actividad, .pila-grande, main')?.querySelector('.zona-editor, #zona')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
}
