import { esc, $ } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { retrato } from '../arte/marcos.js';
import { datos } from '../datos/index.js';
import { huecos } from '../componentes/esqueleto.js';
import { enLinea } from '../datos/comun.js';
import { yo, totalHechos, rango } from '../dominio/juego.js';

export async function montar(el) {
  const d = await datos();
  const u = yo();
  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera"><h1>La gente del reino</h1><p>Quién anda por aquí. Entra a un perfil o manda un mensaje.</p></header>
    <div class="fila">
      <input class="entrada crece" id="busca" type="search" placeholder="Buscar por nombre o etiqueta" aria-label="Buscar" style="max-width:420px">
      <a class="boton" href="#/farol">${icono('trofeo')} El Farol Mayor</a>
      <a class="boton" href="#/chat">${icono('mensaje')} Mis mensajes</a>
    </div>
    <div class="rejilla personas" id="lista">${huecos('personas')}</div>
  </div>`;

  let todos = [];
  const pintar = () => {
    const q = $('#busca', el).value.trim().toLowerCase();
    const lista = todos.filter((p) => !q || String(p.name).toLowerCase().includes(q) || (p.tags || []).some((t) => t.toLowerCase().includes(q)));
    $('#lista', el).innerHTML = lista.map((p) => `<article class="hoja plana persona">
      <a href="#/perfil/${encodeURIComponent(p.id)}" class="persona-cara">${retrato(p, 68)}${enLinea(p) ? '<span class="punto" title="En línea"></span>' : ''}</a>
      <a href="#/perfil/${encodeURIComponent(p.id)}" class="persona-nombre">${esc(p.name)}</a>
      <p class="chico tenue">${esc(rango(p).nombre)} · ${totalHechos(p)} linternas</p>
      ${p.id === u.id ? '<span class="ficha">Eres tú</span>' : `<a class="boton mini" href="#/chat/${encodeURIComponent(p.id)}">${icono('mensaje')} Mensaje</a>`}
    </article>`).join('') || `<div class="vacio">${chai('pensando')}<p>Nadie coincide con esa búsqueda.</p></div>`;
  };

  try {
    todos = (await d.listarUsuarios()).filter((p) => p.name)
      .sort((a, b) => Number(enLinea(b)) - Number(enLinea(a)) || String(b.lastSeen || '').localeCompare(String(a.lastSeen || '')));
    pintar();
  } catch (e) {
    console.error(e);
    $('#lista', el).innerHTML = `<div class="vacio">${chai('triste')}<p>No se pudo cargar la lista.</p></div>`;
  }
  $('#busca', el).oninput = pintar;
}
