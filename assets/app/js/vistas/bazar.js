import { esc, $, aviso, confirmar } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { retrato } from '../arte/marcos.js';
import { farolillo } from '../componentes/mundo.js';
import AURAS from '../../contenido/auras.js';
import { yo, guardar, revisarLogros } from '../dominio/juego.js';

const GRUPOS = [['common', 'Comunes'], ['rare', 'Raros'], ['epic', 'Épicos'], ['legendary', 'Legendarios'], ['secret', 'Secretos']];
const COMO = {
  course_web_completed: 'Completa el curso web', course_python_completed: 'Completa Python', course_ruby_completed: 'Completa Ruby',
  course_db_completed: 'Completa Bases de datos', course_logic_completed: 'Completa Lógica', achievement_hunter: 'Se gana con logros',
  achievement_perfect: 'Se gana con quizzes perfectos'
};

// El catalogo original repetia un id (Chronos): se muestra una sola vez.
const TODOS = [...new Map(AURAS.map((a) => [a.id, a])).values()];
// Los marcos de fundador solo los ve quien los tiene.
const catalogo = () => TODOS.filter((a) => !a.unlockCondition?.startsWith('is_') || a.unlockCondition === `is_${yo().id}`);

export async function montar(el) {
  let filtro = 'todo';

  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera">
      <h1>El Bazar de la noche</h1>
      <p>Marcos para tu retrato. Se pagan con monedas que se ganan aprendiendo: 40 por linterna, 60 por dejarla dorada y 30 por el reto del día.</p>
    </header>
    <div class="hoja probador">
      <div id="modelo"></div>
      <div><h3 id="modelo-nombre"></h3><p id="modelo-desc" class="tenue"></p><p class="ficha oro">${icono('moneda')} <span id="saldo"></span> monedas</p></div>
    </div>
    <div class="pestanas" role="tablist">${[['todo', 'Todo'], ['tengo', 'Mi colección'], ...GRUPOS].map(([k, t]) => `<button type="button" role="tab" data-f="${k}" aria-selected="${k === filtro}">${t}</button>`).join('')}</div>
    <div class="rejilla puestos" id="puestos"></div>
  </div>`;

  const tengo = () => new Set(yo().inventory?.auras || []);

  function probar(a) {
    const u = yo();
    $('#modelo', el).innerHTML = retrato(u, 132, { aura: a ? a.id : u.equippedAura });
    const puesta = a || catalogo().find((x) => x.id === u.equippedAura);
    $('#modelo-nombre', el).textContent = puesta?.name || 'Sin marco';
    $('#modelo-desc', el).textContent = puesta?.desc || 'Pasa el puntero por un marco para probártelo.';
  }

  function pintar() {
    const u = yo();
    const mios = tengo();
    $('#saldo', el).textContent = u.coins || 0;
    const lista = catalogo().filter((a) => filtro === 'todo' || (filtro === 'tengo' ? mios.has(a.id) : a.rarity === filtro));
    $('#puestos', el).innerHTML = lista.map((a) => {
      const es = mios.has(a.id), puesta = u.equippedAura === a.id, venta = a.price > 0;
      const falta = venta ? a.price - (u.coins || 0) : 0;
      const boton = puesta ? `<button type="button" class="boton mini" data-quitar="${a.id}">Quitar</button>`
        : es ? `<button type="button" class="boton mini principal" data-poner="${a.id}">Ponerme</button>`
          : venta ? `<button type="button" class="boton mini farol" data-comprar="${a.id}" ${falta > 0 ? 'disabled' : ''}>${icono('moneda')} ${a.price}</button>`
            : `<span class="ficha">${icono('candado')} ${esc(a.rarity === 'secret' ? 'Secreto' : COMO[a.unlockCondition] || 'Se gana')}</span>`;
      return `<article class="puesto ${a.rarity} ${puesta ? 'puesta' : ''}" data-id="${a.id}" tabindex="0">
        <div class="puesto-techo">${farolillo(es ? 'encendida' : 'apagada', 'mini')}</div>
        ${retrato(u, 66, { aura: a.id })}
        <h3>${esc(a.name)}</h3>
        <p class="chico tenue">${esc(a.rarity === 'secret' && !es ? (a.desc.length > 60 ? 'Alguien sabe cómo abrirlo.' : a.desc) : a.desc)}</p>
        ${falta > 0 && !es ? `<p class="chico tenue">Te faltan ${falta}</p>` : ''}
        <div>${boton}</div></article>`;
    }).join('') || '<p class="tenue">Todavía no tienes ninguno. El primero cuesta 500 monedas.</p>';
  }

  const puestos = $('#puestos', el);
  puestos.addEventListener('pointerover', (e) => { const p = e.target.closest('.puesto'); if (p) probar(catalogo().find((a) => a.id === p.dataset.id)); });
  puestos.addEventListener('focusin', (e) => { const p = e.target.closest('.puesto'); if (p) probar(catalogo().find((a) => a.id === p.dataset.id)); });
  puestos.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const u = yo();
    if (b.dataset.poner) await guardar({ equippedAura: b.dataset.poner });
    else if (b.dataset.quitar) await guardar({ equippedAura: '' });
    else if (b.dataset.comprar) {
      const a = catalogo().find((x) => x.id === b.dataset.comprar);
      if (!a || tengo().has(a.id) || (u.coins || 0) < a.price) return;
      if (!(await confirmar(`Comprar «${a.name}»`, `Cuesta ${a.price} monedas del juego. Te quedarán ${u.coins - a.price}.`, 'Comprar'))) return;
      await guardar({ coins: u.coins - a.price, inventory: { ...u.inventory, auras: [...tengo(), a.id] }, equippedAura: a.id });
      aviso('Es tuyo', a.name, 'premio');
      await revisarLogros();
    }
    pintar();
    probar();
  });
  $('.pestanas', el).onclick = (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    filtro = b.dataset.f;
    el.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    pintar();
  };
  pintar();
  probar();
}
