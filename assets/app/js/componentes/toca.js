// La leccion que se toca: una idea por pantalla, corta, con su codigo editable y un encargo
// (toca, modifica, escribe, rompe, arregla o elige). El texto largo queda plegado debajo.
import { esc, $, $$, limpiarHtml } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { crearEditor } from './editor.js';
import { bloqueCodigo } from './resaltar.js';
import { montarRayos, admiteRayos, cajaError, tablaHtml } from './rayosx.js';
import { ejecutar, preparar } from '../ejecutores/index.js';
import { ejecutarSql } from '../ejecutores/sql.js';
import { destello, temblor } from '../animar.js';

const VERBOS = {
  toca: ['Toca', 'ojo'], modifica: ['Modifica', 'codigo'], escribe: ['Escribe', 'codigo'],
  rompe: ['Rómpelo', 'bicho'], arregla: ['Arréglalo', 'bicho'], elige: ['Elige', 'diana']
};

// Cada ejecucion de Python empieza en una carpeta vacia: lo que un ejercicio crea no estorba al siguiente.
const CARPETA_LIMPIA = 'import os as _o, shutil as _s\n_s.rmtree("/tmp/_toca", ignore_errors=True)\n_o.makedirs("/tmp/_toca")\n_o.chdir("/tmp/_toca")';
const SALIR = 'import os as _o\n_o.chdir("/")';

/** El codigo que resuelve el encargo: entero, con reemplazos o con lineas añadidas ("+..."). */
export function solucion(ej) {
  const s = ej.sol;
  if (s == null) return ej.codigo;
  if (typeof s === 'string') return s.startsWith('+') ? `${ej.codigo}\n${s.slice(1)}` : s;
  const pares = Array.isArray(s[0]) ? s : [s];
  return pares.reduce((c, [de, a]) => c.replace(de, () => a), ej.codigo);
}

const regla = (ej) => ej.prueba || { toca: 'ok', modifica: '~', escribe: '=', arregla: '=', rompe: '!' }[ej.verbo] || 'ok';
const limpio = (s) => String(s ?? '').replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();

export async function correrEjercicio(codigo, lenguaje) {
  if (lenguaje === 'html') return { salida: limpio(codigo), error: null };
  if (lenguaje === 'sql') {
    const r = await ejecutarSql(codigo);
    const tabla = r.tablas[r.tablas.length - 1] || null;
    return { salida: tabla ? JSON.stringify(tabla) : '', tabla, error: r.error, cambiadas: r.cambiadas };
  }
  const opciones = lenguaje === 'python' ? { preparacion: CARPETA_LIMPIA, limpieza: SALIR } : {};
  const r = await ejecutar(lenguaje, codigo, opciones);
  return { salida: limpio(r.salida), error: r.error || null };
}

const bases = new Map();
const correrUnaVez = (codigo, lenguaje) => {
  const llave = lenguaje + '\n' + codigo;
  if (!bases.has(llave)) bases.set(llave, correrEjercicio(codigo, lenguaje).catch((e) => { bases.delete(llave); throw e; }));
  return bases.get(llave);
};

/** Ejecuta lo que escribio la persona y dice si cumplio el encargo. */
export async function revisar(ej, codigo, lenguaje) {
  const r = await correrEjercicio(codigo, lenguaje);
  const que = regla(ej);
  const mio = limpio(codigo);
  let ok = false;
  if (que[0] === '!') ok = Boolean(r.error) && (que === '!' || `${r.error.nombre} ${r.error.mensaje}`.includes(que.slice(1)));
  else if (r.error) ok = false;
  else if (que === 'ok') ok = true;
  else if (que[0] === '+') ok = r.salida.includes(que.slice(1));
  else if (que[0] === '/') ok = new RegExp(que.slice(1, que.lastIndexOf('/')), que.slice(que.lastIndexOf('/') + 1)).test(mio) && mio !== limpio(ej.codigo);
  else if (que === '=') {
    const bien = await correrUnaVez(solucion(ej), lenguaje);
    ok = lenguaje === 'html' ? mio.replace(/\s+/g, ' ') === bien.salida.replace(/\s+/g, ' ') : r.salida === bien.salida && mio !== limpio(ej.codigo);
  } else {
    // "~": algo tiene que verse distinto de como venia.
    const antes = await correrUnaVez(ej.codigo, lenguaje);
    ok = r.salida !== antes.salida || Boolean(antes.error);
  }
  return { ...r, ok };
}

const guardados = (llave) => { try { return new Set(JSON.parse(localStorage.getItem(llave)) || []); } catch { return new Set(); } };
export const llaveToca = (nivel) => `sc418:toca:${nivel.curso}:${nivel.ruta || nivel.idx}`;
export const todoTocado = (nivel, total) => guardados(llaveToca(nivel)).size >= total;

/** `explicacion(i)` devuelve el HTML largo de la ficha i. */
export function montarToca(el, nivel, ejercicios, { explicacion, alMostrar, alTerminar, seguir } = {}) {
  const llave = llaveToca(nivel);
  const hechas = guardados(llave);
  const total = ejercicios.length;
  let actual = Math.max(0, ejercicios.findIndex((_, i) => !hechas.has(i)));
  let limpiarRayos = null, turno = 0, vivo = true;

  el.innerHTML = `<div class="toca-pasos" role="tablist" aria-label="Ideas de este nivel">${ejercicios.map((_, i) => `<button type="button" role="tab" data-idea="${i}" aria-label="Idea ${i + 1}">${i + 1}</button>`).join('')}</div>
    <div class="toca-escena"></div>`;
  const escena = $('.toca-escena', el);

  const marcar = () => $$('[data-idea]', el).forEach((b) => {
    const i = Number(b.dataset.idea);
    b.setAttribute('aria-selected', String(i === actual));
    b.classList.toggle('hecha', hechas.has(i));
  });

  function lograda(i, origen) {
    const nueva = !hechas.has(i);
    hechas.add(i);
    try { localStorage.setItem(llave, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ }
    marcar();
    if (nueva) destello(origen, 14);
    if (hechas.size >= total) { alTerminar?.(); pie(); }
  }

  function pie() {
    const zona = $('.toca-pie', escena);
    if (!zona) return;
    const ultima = actual === total - 1;
    zona.innerHTML = `${actual ? `<button type="button" class="boton plano" data-ir="${actual - 1}">${icono('atras')} Antes</button>` : '<span></span>'}
      ${!ultima ? `<button type="button" class="boton principal" data-ir="${actual + 1}">Siguiente idea ${icono('siguiente')}</button>`
    : hechas.size >= total && seguir ? `<button type="button" class="boton principal" data-terminar>${seguir.texto} ${icono('siguiente')}</button>` : '<span></span>'}`;
  }

  function mostrar(i) {
    actual = Math.max(0, Math.min(total - 1, i));
    const ej = ejercicios[actual], mi = ++turno;
    limpiarRayos?.(); limpiarRayos = null;
    const lenguaje = ej.lenguaje;
    const [verbo, dibujo] = VERBOS[ej.verbo] || VERBOS.toca;
    const elige = ej.verbo === 'elige';
    // Las opciones salen barajadas: la buena no tiene sitio fijo.
    const orden = elige ? ej.opciones.map((_, k) => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : [];
    const larga = explicacion?.(actual);
    escena.innerHTML = `<article class="hoja toca-hoja entra" data-verbo="${ej.verbo}">
        <h3><span class="numero">${actual + 1}</span>${esc(ej.titulo)}</h3>
        <p class="toca-idea">${limpiarHtml(ej.idea)}</p>
        <div class="toca-pedido"><span class="verbo">${icono(dibujo)} ${verbo}</span><p>${limpiarHtml(ej.pedido)}</p></div>
        ${elige ? `${ej.codigo ? bloqueCodigo(ej.codigo, lenguaje) : ''}<div class="toca-opciones">${orden.map((k) => `<button type="button" class="boton" data-opcion="${k}">${limpiarHtml(ej.opciones[k])}</button>`).join('')}</div>`
    : `<div class="toca-banco"><div class="toca-editor"></div>
        ${lenguaje === 'html' ? '<iframe class="vista-previa toca-vista" title="Así se ve tu código"></iframe>' : ''}</div>
        <div class="fila">
          <button type="button" class="boton principal" data-correr>${icono('play')} ${lenguaje === 'html' ? 'Comprobar' : 'Ejecutar'} <kbd>Ctrl ↵</kbd></button>
          ${ej.sol != null ? `<button type="button" class="boton plano" data-muestra>${icono('pista')} Muéstrame</button>` : ''}
          <button type="button" class="boton plano" data-reinicio>${icono('reiniciar')} Como estaba</button>
          ${lenguaje !== 'html' && lenguaje !== 'sql' && admiteRayos(lenguaje, ej.codigo) ? `<button type="button" class="boton plano" data-rx>${icono('rayo')} Paso a paso</button>` : ''}
        </div>
        <div class="toca-salida" aria-live="polite"></div>`}
        <p class="toca-eco" role="status"></p>
        <div class="toca-rayos"></div>
        ${larga ? `<details class="plegable toca-mas"><summary>Explicación completa</summary><div>${larga}</div></details>` : ''}
      </article>
      <nav class="toca-pie"></nav>`;
    marcar();
    pie();
    alMostrar?.(actual);
    const eco = $('.toca-eco', escena);
    const decir = (bien, texto) => { eco.className = `toca-eco ${bien ? 'bien' : 'mal'}`; eco.innerHTML = `${bien ? icono('ok') : ''}<span>${texto}</span>`; };

    if (elige) {
      $('.toca-opciones', escena).onclick = (e) => {
        const b = e.target.closest('[data-opcion]');
        if (!b) return;
        const k = Number(b.dataset.opcion), bien = k === ej.correcta;
        b.classList.add(bien ? 'acierto' : 'fallo');
        decir(bien, bien ? limpiarHtml(ej.porque) : 'No es esa. Piénsalo otra vez.');
        if (bien) lograda(actual, b); else temblor(b);
      };
      return;
    }

    const vista = $('.toca-vista', escena);
    const salida = $('.toca-salida', escena);
    const lineas = ej.codigo.split('\n').length;
    let espera = 0;
    const pintarVista = (codigo) => {
      if (!vista) return;
      // Sin guiones salvo que el ejercicio trate de JavaScript; nunca con acceso a la academia.
      vista.setAttribute('sandbox', /<script/i.test(codigo) ? 'allow-scripts allow-modals' : '');
      vista.srcdoc = `<style>body{font:16px/1.5 system-ui;margin:12px;background:#fff;color:#1a1b26}</style>${codigo}`;
    };
    const editor = crearEditor($('.toca-editor', escena), {
      valor: ej.codigo, lenguaje, alto: Math.min(360, Math.max(96, lineas * 22 + 44)),
      alEjecutar: () => correr(),
      alCambiar: (v) => { clearTimeout(espera); espera = setTimeout(() => pintarVista(v), 300); }
    });
    pintarVista(ej.codigo);
    if (lenguaje === 'python' || lenguaje === 'ruby') preparar(lenguaje);

    async function correr() {
      const boton = $('[data-correr]', escena);
      if (boton.disabled) return;
      boton.disabled = true;
      eco.className = 'toca-eco'; eco.textContent = '';
      if (lenguaje !== 'html' && !salida.firstChild) salida.innerHTML = `<div class="cargando" role="status">${chai('pensando')}<span>Ejecutando…</span></div>`;
      try {
        pintarVista(editor.valor);
        const r = await revisar(ej, editor.valor, lenguaje);
        if (!vivo || mi !== turno) return;
        if (lenguaje === 'sql') salida.innerHTML = r.error ? cajaError(r.error) : r.tabla ? tablaHtml(r.tabla) : `<pre class="consola">${r.cambiadas ? `${r.cambiadas} fila(s) cambiada(s)` : '(sin resultados)'}</pre>`;
        else if (lenguaje !== 'html') salida.innerHTML = `${r.salida || !r.error ? `<pre class="consola">${esc(r.salida || '(no imprimió nada)')}</pre>` : ''}${r.error ? cajaError(r.error) : ''}`;
        if (r.ok) {
          decir(true, limpiarHtml(ej.bien || (ej.verbo === 'rompe' ? 'Roto a propósito. Ahora ya sabes qué aspecto tiene ese error.' : ej.verbo === 'toca' ? 'Visto. Esto es lo que hace.' : 'Eso es.')));
          lograda(actual, boton);
        } else decir(false, r.error && ej.verbo !== 'rompe' ? 'Salió un error. Léelo arriba, cambia una cosa y vuelve a probar.' : 'Todavía no. Compara lo que pide el encargo con lo que salió.');
        // Que la respuesta quede a la vista, tambien en pantallas bajas.
        eco.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } catch (e) {
        if (vivo && mi === turno) salida.innerHTML = `<div class="nota peligro"><p>${esc(e.message)}</p></div>`;
      } finally {
        if (boton.isConnected) boton.disabled = false;
      }
    }

    $('[data-correr]', escena).onclick = correr;
    $('[data-reinicio]', escena).onclick = () => { editor.valor = ej.codigo; pintarVista(ej.codigo); salida.innerHTML = ''; eco.textContent = ''; eco.className = 'toca-eco'; };
    $('[data-muestra]', escena)?.addEventListener('click', () => { editor.valor = solucion(ej); pintarVista(editor.valor); decir(true, 'Así quedaría. Ejecútalo y fíjate en qué cambió.'); });
    $('[data-rx]', escena)?.addEventListener('click', () => {
      limpiarRayos?.();
      const zona = $('.toca-rayos', escena);
      zona.innerHTML = '';
      const caja = document.createElement('div');
      zona.appendChild(caja);
      limpiarRayos = montarRayos(caja, { codigo: editor.valor, lenguaje });
    });
  }

  const alPulsar = (e) => {
    const punto = e.target.closest('[data-idea]');
    const ir = e.target.closest('[data-ir]');
    if (punto) mostrar(Number(punto.dataset.idea));
    else if (ir) { mostrar(Number(ir.dataset.ir)); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    else if (e.target.closest('[data-terminar]')) seguir.ir();
  };
  el.addEventListener('click', alPulsar);
  mostrar(actual);
  return () => { vivo = false; limpiarRayos?.(); el.removeEventListener('click', alPulsar); };
}
