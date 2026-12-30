import { esc, $, aviso, confirmar, fechaCorta } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { retrato, urlSegura } from '../arte/marcos.js';
import { datos } from '../datos/index.js';
import { enLinea, idDeChat } from '../datos/comun.js';
import { yo, hechos, esFundador, otorgar } from '../dominio/juego.js';
import { huecos } from '../componentes/esqueleto.js';

const CARAS = ['🙂', '😂', '🥲', '🤔', '😅', '🙌', '👍', '👀', '🔥', '🎉', '🐛', '☕', '🫖', '🌸', '✨', '❤️'];
const desbloqueado = (u) => esFundador(u) || ['web', 'python', 'ruby', 'database'].some((c) => hechos(u, c).size >= 5);
const milis = (t) => (t?.toMillis ? t.toMillis() : Date.parse(t || 0) || 0);

function comprimir(archivo) {
  return new Promise((ok, mal) => {
    const img = new Image();
    const url = URL.createObjectURL(archivo);
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('No se pudo leer la imagen.')); };
    img.src = url;
  });
}

const leer = (archivo) => new Promise((ok, mal) => {
  const r = new FileReader();
  r.onload = () => ok(r.result);
  r.onerror = () => mal(new Error('No se pudo leer el archivo.'));
  r.readAsDataURL(archivo);
});

export async function montar(el, ctx) {
  const d = await datos();
  const u = yo();
  ctx.ancho();
  if (!desbloqueado(u)) {
    el.innerHTML = `<div class="vacio">${chai('dormido')}<h2>El buzón todavía está cerrado</h2><p>Se abre al encender 5 linternas en Web, Python, Ruby o SQL. Así quien escribe ya pasó por lo mismo que tú.</p><a class="boton principal" href="#/cursos">Ir a los cursos</a></div>`;
    return;
  }
  const personas = new Map((await d.listarUsuarios()).map((p) => [p.id, p]));
  const otroId = ctx.args[0] && ctx.args[0] !== u.id ? ctx.args[0] : null;
  const otro = otroId ? personas.get(otroId) : null;

  el.innerHTML = `<div class="buzon ${otro ? 'abierto' : ''}">
    <aside class="hoja plana sin-relleno buzon-lista"><h2>Mensajes</h2><ul id="hilos"></ul><a class="boton mini" href="#/gente">${icono('mas')} Escribir a alguien</a></aside>
    <section class="hoja plana sin-relleno buzon-hilo">
      ${otro ? `<header><a class="boton plano icono mini volver" href="#/chat" aria-label="Volver">${icono('atras')}</a>${retrato(otro, 40)}
        <div class="crece"><a href="#/perfil/${encodeURIComponent(otro.id)}"><b>${esc(otro.name)}</b></a><small id="estado">${enLinea(otro) ? 'en línea' : 'desconectado'}</small></div></header>
      <div class="mensajes" id="mensajes" aria-live="polite">${huecos('burbujas')}</div>
      <div class="caras oculto" id="caras">${CARAS.map((c) => `<button type="button">${c}</button>`).join('')}</div>
      <form id="enviar">
        <label class="boton plano icono" title="Adjuntar">${icono('clip')}<input type="file" id="adjunto" class="solo-lector"></label>
        <button type="button" class="boton plano icono" id="abrir-caras" aria-label="Caritas">🙂</button>
        <input class="entrada crece" id="texto" placeholder="Escribe un mensaje" autocomplete="off" maxlength="2000" aria-label="Mensaje">
        <button class="boton principal icono" aria-label="Enviar">${icono('enviar')}</button>
      </form>` : `<div class="vacio">${chai(otroId ? 'sorpresa' : 'feliz')}<p>${otroId ? 'No encontré a esa persona.' : 'Elige una conversación, o empieza una desde La gente.'}</p></div>`}
    </section></div>`;

  const bajas = [];
  bajas.push(d.observarChats(u.id, (chats) => {
    const caja = $('#hilos', el);
    if (!caja) return;
    const orden = [...chats].sort((a, b) => milis(b.lastMessageTime) - milis(a.lastMessageTime));
    caja.innerHTML = orden.map((c) => {
      const id = (c.participants || []).find((p) => p !== u.id);
      const p = personas.get(id) || { id, name: id };
      const nuevo = c.sinLeer || (c.lastSenderId !== u.id && milis(c.lastMessageTime) > Number(localStorage.getItem(`chatVisto:${c.id}`) || 0));
      return `<li class="${id === otroId ? 'activo' : ''}"><a href="#/chat/${encodeURIComponent(id)}">${retrato(p, 44)}<span class="crece"><b>${esc(p.name)}</b><small>${esc(c.lastMessage || '')}</small></span><span class="hilo-fin"><small>${fechaCorta(c.lastMessageTime)}</small>${nuevo && id !== otroId ? `<i class="globo">${c.sinLeer || '•'}</i>` : ''}</span></a></li>`;
    }).join('') || '<li class="tenue chico" style="padding:14px">Todavía no hay conversaciones.</li>';
  }));

  if (otro) {
    const chatId = idDeChat(u.id, otro.id);
    const caja = $('#mensajes', el);
    const texto = $('#texto', el);

    bajas.push(d.observarMensajes(chatId, (lista) => {
      const abajo = caja.scrollHeight - caja.scrollTop - caja.clientHeight < 90 || caja.querySelector('.esq');
      let dia = '';
      caja.innerHTML = lista.map((m) => {
        const mio = m.senderId === u.id;
        const fecha = m.timestamp?.toDate ? m.timestamp.toDate() : new Date(m.timestamp || Date.now());
        const nuevoDia = fecha.toDateString() !== dia;
        dia = fecha.toDateString();
        let cuerpo;
        if (m.deleted) cuerpo = '<i class="tenue">Mensaje borrado</i>';
        else if (m.type === 'image' && urlSegura(m.fileData)) cuerpo = `<img src="${esc(m.fileData)}" alt="Imagen enviada" loading="lazy">`;
        else if (m.type === 'file' && /^data:[\w.+/-]+;base64,/.test(m.fileData || '')) cuerpo = `<a href="${esc(m.fileData)}" download="${esc(String(m.fileName || 'archivo').replace(/[\\/:*?"<>|]/g, '_'))}">${icono('bajar')} ${esc(m.fileName || 'archivo')}</a>`;
        else cuerpo = `<span>${esc(m.text || '')}</span>`;
        return `${nuevoDia ? `<p class="dia">${fecha.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })}</p>` : ''}
          <div class="burbuja ${mio ? 'mia' : ''}">${cuerpo}<small>${fecha.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}${mio && !m.deleted ? (m.read ? ' · leído' : '') : ''}</small>
          ${mio && !m.deleted ? `<button type="button" data-borrar="${esc(m.id)}" aria-label="Borrar mensaje">${icono('basura')}</button>` : ''}</div>`;
      }).join('') || `<div class="vacio">${chai('guino')}<p>Rompe el hielo. Un "hola" alcanza.</p></div>`;
      if (abajo) caja.scrollTop = caja.scrollHeight;
      const sinLeer = lista.filter((m) => m.senderId !== u.id && !m.read).map((m) => m.id);
      if (sinLeer.length && !document.hidden) d.marcarLeidos(chatId, sinLeer);
      localStorage.setItem(`chatVisto:${chatId}`, String(Date.now()));
    }));

    bajas.push(d.observarChat(chatId, (c) => {
      const e = $('#estado', el);
      if (e) e.textContent = Date.now() - (c.typing?.[otro.id] || 0) < 6000 ? 'escribiendo…' : enLinea(otro) ? 'en línea' : 'desconectado';
    }));

    const enviar = async (mensaje) => {
      try {
        await d.enviarMensaje(u, otro.id, mensaje);
        otorgar('social_butterfly');
        caja.scrollTop = caja.scrollHeight;
      } catch (e) { console.error(e); aviso('No se envió', 'Revisa tu conexión.', 'error'); }
    };

    let ultimoAviso = 0;
    texto.oninput = () => { if (Date.now() - ultimoAviso > 3000) { ultimoAviso = Date.now(); d.escribiendo(chatId, u.id, true); } };
    $('#enviar', el).onsubmit = (e) => {
      e.preventDefault();
      const t = texto.value.trim();
      if (!t) return;
      texto.value = '';
      d.escribiendo(chatId, u.id, false);
      enviar({ type: 'text', text: t });
    };
    $('#abrir-caras', el).onclick = () => $('#caras', el).classList.toggle('oculto');
    $('#caras', el).onclick = (e) => { if (e.target.tagName === 'BUTTON') { texto.value += e.target.textContent; texto.focus(); } };
    $('#adjunto', el).onchange = async (e) => {
      const f = e.target.files[0];
      e.target.value = '';
      if (!f) return;
      try {
        if (/^image\/(png|jpe?g|gif|webp|bmp)$/.test(f.type)) await enviar({ type: 'image', fileData: await comprimir(f), fileName: f.name, fileSize: f.size });
        else if (f.type.startsWith('video/')) aviso('Los videos no se pueden enviar', '', 'error');
        else if (f.size > 500 * 1024) aviso('Archivo muy pesado', 'El máximo son 500 KB.', 'error');
        else await enviar({ type: 'file', fileData: await leer(f), fileName: f.name, fileSize: f.size });
      } catch (err) { aviso('No se pudo adjuntar', err.message, 'error'); }
    };
    caja.onclick = async (e) => {
      const b = e.target.closest('[data-borrar]');
      if (b && (await confirmar('Borrar mensaje', 'La otra persona verá "Mensaje borrado". No se puede deshacer.', 'Borrar', 'Cancelar', true))) d.borrarMensaje(chatId, b.dataset.borrar);
    };
    if (window.matchMedia('(min-width: 861px)').matches) texto.focus();
  }

  return () => bajas.forEach((f) => { try { f?.(); } catch { /* ya cerrado */ } });
}
