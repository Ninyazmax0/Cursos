// Piezas de interfaz compartidas.
import { icono } from './arte/iconos.js';
import { destello } from './animar.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const $ = (sel, raiz = document) => raiz.querySelector(sel);
export const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

export const plural = (n, uno, varios = uno + 's') => `${n} ${n === 1 ? uno : varios}`;

// ---------- Avisos ----------
export function aviso(titulo, texto = '', tipo = '', dibujo = '') {
  let caja = $('.avisos');
  if (!caja) {
    caja = document.createElement('div');
    caja.className = 'avisos';
    caja.setAttribute('aria-live', 'polite');
    document.body.appendChild(caja);
  }
  const el = document.createElement('div');
  el.className = `aviso ${tipo}`;
  el.innerHTML = `${dibujo}<div><b>${esc(titulo)}</b>${texto ? `<span>${esc(texto)}</span>` : ''}</div>`;
  caja.appendChild(el);
  const quitar = () => { el.classList.add('fuera'); setTimeout(() => el.remove(), 320); };
  el.addEventListener('click', quitar);
  setTimeout(quitar, tipo === 'error' ? 9000 : tipo === 'accion' ? 14000 : tipo === 'premio' ? 6500 : 4500);
  if (tipo === 'premio') setTimeout(() => destello(el, 16), 380);
  return el;
}

// ---------- Ventanas ----------
const abiertas = [];

export function ventana(titulo, html, { grande = false, alCerrar } = {}) {
  const velo = document.createElement('div');
  velo.className = 'velo';
  velo.innerHTML = `<div class="ventana ${grande ? 'grande' : ''}" role="dialog" aria-modal="true" aria-label="${esc(titulo)}">
    <div class="ventana-cabeza"><h2>${esc(titulo)}</h2><button type="button" class="boton plano icono mini" data-cerrar aria-label="Cerrar">${icono('cerrar')}</button></div>
    <div class="ventana-cuerpo">${html}</div></div>`;
  const antes = document.activeElement;
  const cerrar = (valor) => {
    if (!velo.isConnected) return;
    velo.remove();
    abiertas.splice(abiertas.indexOf(cerrar), 1);
    antes?.focus?.();
    alCerrar?.(valor);
  };
  velo.addEventListener('mousedown', (e) => { if (e.target === velo) cerrar(); });
  velo.addEventListener('click', (e) => { if (e.target.closest('[data-cerrar]')) cerrar(); });
  velo.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrar();
    if (e.key !== 'Tab') return;
    const f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', velo).filter((x) => !x.disabled && x.offsetParent);
    if (!f.length) return;
    const primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  });
  document.body.appendChild(velo);
  abiertas.push(cerrar);
  velo.querySelector('[data-cerrar]').focus();
  return { el: velo, cuerpo: velo.querySelector('.ventana-cuerpo'), cerrar };
}

export const cerrarVentanas = () => [...abiertas].forEach((c) => c());

export function confirmar(titulo, texto, si = 'Sí, continuar', no = 'Cancelar', peligro = false) {
  return new Promise((ok) => {
    const v = ventana(titulo, `<p>${esc(texto)}</p><div class="fila" style="justify-content:flex-end;margin-top:18px">
      <button type="button" class="boton plano" data-no>${esc(no)}</button><button type="button" class="boton ${peligro ? 'rojo' : 'principal'}" data-si>${esc(si)}</button></div>`,
    { alCerrar: (v2) => ok(Boolean(v2)) });
    v.cuerpo.querySelector('[data-no]').onclick = () => v.cerrar(false);
    v.cuerpo.querySelector('[data-si]').onclick = () => v.cerrar(true);
  });
}

// ---------- HTML de contenidos antiguos ----------
const PERMITIDAS = new Set(['P', 'UL', 'OL', 'LI', 'STRONG', 'B', 'EM', 'I', 'CODE', 'PRE', 'BR', 'H3', 'H4', 'H5', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'DIV', 'SPAN', 'BLOCKQUOTE', 'HR', 'SMALL', 'SUP', 'SUB', 'A']);

/** Limpia el HTML de las lecciones antiguas: fuera clases de Tailwind, scripts y estilos. */
export function limpiarHtml(html) {
  const doc = new DOMParser().parseFromString(`<div id="r">${html || ''}</div>`, 'text/html');
  const raiz = doc.getElementById('r');
  for (const el of [...raiz.querySelectorAll('*')]) {
    const clases = el.getAttribute('class') || '';
    if (/code-block-header/.test(clases)) { el.remove(); continue; }
    if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || (el.tagName === 'I' && el.hasAttribute('data-lucide'))) { el.remove(); continue; }
    if (!PERMITIDAS.has(el.tagName)) { el.replaceWith(...el.childNodes); continue; }
    for (const a of [...el.attributes]) {
      if (!(el.tagName === 'A' && a.name === 'href' && /^https:\/\//.test(a.value))) el.removeAttribute(a.name);
    }
    if (el.tagName === 'A') { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer'); }
    if (el.tagName === 'DIV') {
      const tono = /(red|rose)-/.test(clases) ? 'peligro' : /(green|emerald)-/.test(clases) ? 'bien' : /(yellow|amber|orange)-/.test(clases) ? 'ojo' : /(bg-|border-l|border )/.test(clases) && !/code-block/.test(clases) ? 'info' : '';
      if (tono) el.className = `nota ${tono}`;
    }
  }
  return raiz.innerHTML;
}

export function fechaCorta(valor) {
  const d = valor?.toDate ? valor.toDate() : new Date(valor);
  if (Number.isNaN(d.getTime())) return '';
  const hoy = new Date();
  if (d.toDateString() === hoy.toDateString()) return d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  return d.toLocaleDateString('es', { day: 'numeric', month: 'short', year: d.getFullYear() === hoy.getFullYear() ? undefined : 'numeric' });
}

export async function copiar(texto) {
  try { await navigator.clipboard.writeText(texto); aviso('Copiado', '', 'ok'); }
  catch { aviso('No se pudo copiar', 'Selecciona el texto y cópialo a mano.', 'error'); }
}
