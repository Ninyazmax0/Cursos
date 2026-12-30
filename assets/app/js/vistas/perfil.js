import { esc, $, ventana, aviso, plural } from '../ui.js';
import { paisaje } from '../arte/escenas.js';
import { icono } from '../arte/iconos.js';
import { retrato, marco, urlSegura, retratoPorDefecto } from '../arte/marcos.js';
import { sello } from '../arte/sellos.js';
import { chai } from '../arte/chai.js';
import AURAS from '../../contenido/auras.js';
import { datos } from '../datos/index.js';
import { enLinea } from '../datos/comun.js';
import { CURSOS } from '../dominio/catalogo.js';
import { yo, guardar, otorgar, revisarLogros, LOGROS, hechos, rango, xp, esFundador } from '../dominio/juego.js';
import { farolillo } from '../componentes/mundo.js';
import { temblor } from '../animar.js';

const REDES = { github: ['GitHub', 'https://github.com/'], instagram: ['Instagram', 'https://instagram.com/'], twitter: ['X / Twitter', 'https://x.com/'], linkedin: ['LinkedIn', 'https://www.linkedin.com/in/'], website: ['Sitio web', 'https://'] };
const ORDEN_RAREZA = { secret: 0, legendary: 1, epic: 2, rare: 3, common: 4 };

function enlaceRed(clave, valor) {
  const v = String(valor || '').trim();
  if (!v) return '';
  const url = /^https?:\/\//i.test(v) ? v : REDES[clave][1] + v.replace(/^@/, '');
  if (!/^https?:\/\/[^\s"'<>]+$/i.test(url)) return '';
  return `<a class="ficha" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icono(clave === 'website' ? 'globo' : 'enlace')} ${REDES[clave][0]}</a>`;
}

// ---------- Editor ----------
function reducirImagen(archivo) {
  return new Promise((ok, mal) => {
    const img = new Image();
    const url = URL.createObjectURL(archivo);
    img.onload = () => {
      const lado = Math.min(img.width, img.height);
      const c = document.createElement('canvas');
      c.width = c.height = 320;
      c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 320, 320);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('Ese archivo no es una imagen que se pueda leer.')); };
    img.src = url;
  });
}

function cambiarContrasena() {
  const campo = (id, texto, auto) => `<label class="campo"><span>${texto}</span><input class="entrada" type="password" id="${id}" autocomplete="${auto}" required></label>`;
  const v = ventana('Cambiar contraseña', `<form class="pila" novalidate>
    ${campo('clave-actual', 'Contraseña actual', 'current-password')}
    ${campo('clave-nueva', 'Nueva (mínimo 6)', 'new-password')}
    ${campo('clave-otra', 'Repite la nueva', 'new-password')}
    <label class="fila sin-salto"><input type="checkbox" id="clave-ver"> <span>Mostrar lo que escribo</span></label>
    <p id="clave-error" role="alert"></p>
    <div class="fila" style="justify-content:flex-end"><button type="button" class="boton plano" data-cerrar>Cancelar</button><button class="boton principal">${icono('ok')} Cambiar</button></div>
  </form>`);
  const caja = v.cuerpo;
  const error = $('#clave-error', caja);
  const fallar = (texto) => { error.className = 'nota ojo'; error.textContent = texto; temblor(error); };
  $('#clave-ver', caja).onchange = (e) => caja.querySelectorAll('input[id^="clave-"]:not([type="checkbox"])').forEach((i) => { i.type = e.target.checked ? 'text' : 'password'; });
  $('form', caja).onsubmit = async (e) => {
    e.preventDefault();
    // Se recortan los espacios de los extremos igual que al entrar.
    const [actual, nueva, otra] = ['#clave-actual', '#clave-nueva', '#clave-otra'].map((s) => $(s, caja).value.trim());
    if (!actual) return fallar('Escribe tu contraseña actual.');
    if (nueva.length < 6) return fallar('La nueva es muy corta: mínimo 6 caracteres.');
    if (nueva !== otra) return fallar('Las dos nuevas no coinciden.');
    if (nueva === actual) return fallar('La nueva es igual a la actual.');
    const boton = $('form .principal', caja);
    boton.disabled = true;
    try {
      await (await datos()).cambiarClave(actual, nueva);
      v.cerrar();
      aviso('Contraseña cambiada', 'La próxima vez entra con la nueva.', 'ok');
    } catch (err) {
      boton.disabled = false;
      fallar(err.message);
    }
  };
  $('#clave-actual', caja).focus();
}

function editarPerfil(alGuardar) {
  const u = yo();
  let avatar = u.avatar || '';
  let aura = u.equippedAura || '';
  const mias = [...new Set(u.inventory?.auras || [])].map((id) => AURAS.find((a) => a.id === id)).filter(Boolean);
  const v = ventana('Editar perfil', `<form class="pila">
    <div class="fila" style="gap:22px;justify-content:center">
      <div id="previa"></div>
      <div class="pila">
        <label class="boton mini">${icono('subir')} Subir foto<input type="file" accept="image/*" class="solo-lector" id="foto"></label>
        <button type="button" class="boton mini plano" id="sin-foto">${icono('basura')} Usar dibujo</button>
      </div>
    </div>
    <label class="campo"><span>O pega la dirección de una imagen (https)</span><input class="entrada" id="url" type="url" placeholder="https://…" value="${/^https?:/.test(avatar) ? esc(avatar) : ''}"></label>
    <label class="campo"><span>Sobre ti (200 letras)</span><textarea class="entrada" id="bio" maxlength="200">${esc(u.bio || '')}</textarea></label>
    <label class="campo"><span>Etiquetas, separadas por comas (5 como mucho)</span><input class="entrada" id="tags" value="${esc((u.tags || []).join(', '))}" placeholder="python, noches, té"></label>
    <div class="rejilla chica">${Object.entries(REDES).map(([k, [n]]) => `<label class="campo"><span>${n}</span><input class="entrada" data-red="${k}" value="${esc(u.socialLinks?.[k] || '')}" placeholder="${k === 'website' ? 'https://…' : 'usuario'}"></label>`).join('')}</div>
    <div class="campo"><span>Marco</span>
      <div class="selector-marcos"><button type="button" data-aura="" title="Sin marco"><span class="sin-marco">${icono('cerrar')}</span></button>
      ${mias.map((a) => `<button type="button" data-aura="${a.id}" title="${esc(a.name)}">${retrato(u, 46, { aura: a.id })}</button>`).join('')}</div>
      ${mias.length ? '' : '<p class="chico tenue">Aún no tienes marcos. Se consiguen en el <a href="#/bazar" data-cerrar>Bazar</a>.</p>'}
    </div>
    <div class="fila" style="justify-content:flex-end"><button type="button" class="boton plano" data-cerrar>Cancelar</button><button class="boton principal">${icono('ok')} Guardar</button></div>
  </form>`, { grande: true });

  const caja = v.cuerpo;
  const previa = () => {
    $('#previa', caja).innerHTML = retrato({ ...u, avatar }, 108, { aura });
    caja.querySelectorAll('[data-aura]').forEach((b) => b.classList.toggle('elegido', b.dataset.aura === aura));
  };
  previa();
  $('#foto', caja).onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 8 * 1024 * 1024) return aviso('Imagen muy pesada', 'El máximo son 8 MB.', 'error');
    try { avatar = await reducirImagen(f); $('#url', caja).value = ''; previa(); }
    catch (err) { aviso('No se pudo leer', err.message, 'error'); }
  };
  $('#url', caja).onchange = (e) => {
    const valor = e.target.value.trim();
    if (valor && !urlSegura(valor)) return aviso('Dirección no válida', 'Tiene que empezar por https://', 'error');
    avatar = valor;
    previa();
  };
  $('#sin-foto', caja).onclick = () => { avatar = ''; $('#url', caja).value = ''; previa(); };
  $('.selector-marcos', caja).onclick = (e) => { const b = e.target.closest('[data-aura]'); if (b) { aura = b.dataset.aura; previa(); } };
  $('form', caja).onsubmit = async (e) => {
    e.preventDefault();
    const tags = $('#tags', caja).value.split(',').map((t) => t.trim().slice(0, 20)).filter(Boolean).slice(0, 5);
    const socialLinks = Object.fromEntries([...caja.querySelectorAll('[data-red]')].map((i) => [i.dataset.red, i.value.trim().slice(0, 120)]));
    const boton = $('form .boton.principal', caja);
    boton.disabled = true;
    const ok = await guardar({ avatar, equippedAura: aura, bio: $('#bio', caja).value.trim().slice(0, 200), tags, socialLinks });
    v.cerrar();
    if (ok) { aviso('Perfil guardado', '', 'ok'); await otorgar('profile_updated'); }
    alGuardar();
  };
}

export async function montar(el, ctx) {
  const d = await datos();
  const propio = yo();
  const pedido = ctx.args[0];
  let u = propio;
  if (pedido && pedido !== propio.id) {
    u = await d.leerUsuario(pedido.toLowerCase());
    if (!u) u = (await d.listarUsuarios()).find((x) => String(x.name).toLowerCase() === pedido.toLowerCase()) || null;
    if (!u) { el.innerHTML = `<div class="vacio">${chai('sorpresa')}<h2>No encontré a esa persona</h2><a class="boton" href="#/gente">Ver a la gente</a></div>`; return; }
  }
  const esMio = u.id === propio.id;
  ctx.titulo(esMio ? 'Tu perfil' : u.name);

  const r = rango(u);
  const logros = (u.achievements || []).map((id) => LOGROS.find((l) => l.id === id)).filter(Boolean)
    .sort((a, b) => (ORDEN_RAREZA[a.rarity] ?? 9) - (ORDEN_RAREZA[b.rarity] ?? 9));
  const marcoActual = AURAS.find((a) => a.id === u.equippedAura);
  const redes = Object.keys(REDES).map((k) => enlaceRed(k, u.socialLinks?.[k])).join('');
  const escenas = ['pueblo', 'python', 'historia', 'web', 'intro'];
  const semilla = [...u.id].reduce((s, c) => s + c.charCodeAt(0), 0);
  const desde = u.createdAt ? new Date(u.createdAt).toLocaleDateString('es', { month: 'long', year: 'numeric' }) : '';

  el.innerHTML = `<div class="pila-grande perfil entra">
    <section class="hoja sin-relleno carnet">
      <div class="carnet-fondo">${paisaje(escenas[semilla % escenas.length], { semilla, petalosN: 8 })}</div>
      <div class="carnet-cuerpo">
        <div class="carnet-retrato">${retrato(u, 148)}${enLinea(u) ? '<span class="punto" title="En línea"></span>' : ''}</div>
        <div class="carnet-datos">
          <h1>${esc(u.name)}</h1>
          <div class="fila"><span class="ficha glicina">${icono('estrella')} ${esc(r.nombre)}</span>${marcoActual ? `<span class="ficha">${esc(marcoActual.name)}</span>` : ''}${desde ? `<span class="ficha">${icono('calendario')} Desde ${esc(desde)}</span>` : ''}</div>
          <p>${u.bio ? esc(u.bio) : `<span class="tenue">${esMio ? 'Cuenta algo de ti: pulsa Editar.' : 'Todavía no ha escrito nada.'}</span>`}</p>
          ${(u.tags || []).length || redes ? `<div class="fila">${(u.tags || []).map((t) => `<span class="ficha azul">#${esc(t)}</span>`).join('')}${redes}</div>` : ''}
        </div>
        <div class="carnet-acciones">
          ${esMio ? `<button type="button" class="boton principal" id="editar">${icono('editar')} Editar</button><button type="button" class="boton" id="clave">${icono('candado')} Contraseña</button><a class="boton" href="#/bazar">${icono('tienda')} Bazar</a>`
            : `<a class="boton principal" href="#/chat/${encodeURIComponent(u.id)}">${icono('mensaje')} Escribirle</a>`}
        </div>
      </div>
      <dl class="cifras">
        <div><dt>Experiencia</dt><dd>${esFundador(u) ? '∞' : xp(u)}</dd></div>
        <div><dt>Linternas</dt><dd>${CURSOS.reduce((s, c) => s + hechos(u, c.id).size, 0)}</dd></div>
        <div><dt>Sellos</dt><dd>${logros.length}<small>/${LOGROS.length}</small></dd></div>
        <div><dt>Racha</dt><dd>${u.streak || 1}<small> ${(u.streak || 1) === 1 ? 'día' : 'días'}</small></dd></div>
      </dl>
    </section>

    <section class="dos">
      <div class="hoja">
        <div class="titulo-seccion"><h2>Constelación de cursos</h2></div>
        <div class="constelacion">${CURSOS.map((c) => {
          const n = hechos(u, c.id).size, f = Math.min(1, n / c.niveles);
          return `<a href="#/curso/${c.id}" class="astro" style="--tono:var(${c.color});--f:${f}">
            <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" class="pista"/><circle cx="50" cy="50" r="42" class="arco" pathLength="100" stroke-dasharray="${(f * 100).toFixed(1)} 100"/></svg>
            <span class="astro-icono">${icono(c.icono)}</span><b>${esc(c.corto)}</b><small class="mono">${n}/${c.niveles}</small></a>`;
        }).join('')}</div>
      </div>
      <div class="hoja pila">
        <div class="titulo-seccion"><h2>Actividad</h2></div>
        ${(u.quizHistory || []).slice(-5).reverse().map((h) => {
          const c = CURSOS.find((x) => x.id === h.courseId);
          return `<div class="fila sin-salto">${farolillo(h.percentage >= 70 ? 'encendida' : 'apagada', 'mini')}<span class="crece">${esc(c?.corto || h.courseId)} · nivel ${esc(typeof h.level === 'number' ? h.level + 1 : h.level)}</span><span class="mono chico">${h.score}/10</span></div>`;
        }).join('') || '<p class="tenue">Sin quizzes todavía.</p>'}
        <p class="chico tenue">${plural((u.inventory?.auras || []).length, 'marco', 'marcos')} en la colección.</p>
      </div>
    </section>

    <section class="hoja">
      <div class="titulo-seccion"><h2>Vitrina de sellos</h2>${esMio ? '<a class="al-final" href="#/sellos">Ver todos</a>' : ''}</div>
      ${logros.length ? `<div class="vitrina">${logros.slice(0, 18).map((l) => `<figure class="mini-sello" title="${esc(l.desc)}">${sello(l)}<figcaption>${esc(l.name)}</figcaption></figure>`).join('')}</div>` : `<div class="vacio">${chai('dormido')}<p>La vitrina está vacía por ahora.</p></div>`}
    </section>
  </div>`;

  const b = $('#editar', el);
  if (b) b.onclick = () => editarPerfil(() => { montar(el, ctx); });
  const c = $('#clave', el);
  if (c) c.onclick = cambiarContrasena;

  // Sello secreto: visitar las dos casas fundadoras.
  if (!esMio && esFundador(u)) {
    let vistos = [];
    try { vistos = JSON.parse(localStorage.getItem('viewedFounders')) || []; } catch { /* nada */ }
    if (!vistos.includes(u.id)) { vistos.push(u.id); localStorage.setItem('viewedFounders', JSON.stringify(vistos)); }
    if (vistos.length >= 2) otorgar('founder_stalker');
  }
  if (esMio && ctx.consulta.get('editar')) editarPerfil(() => { montar(el, ctx); });
  if (esMio) revisarLogros();
}

export { retratoPorDefecto, marco };
