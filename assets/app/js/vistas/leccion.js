import { esc, $, $$, limpiarHtml, copiar } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { cargarCurso, cursoPorId } from '../dominio/catalogo.js';
import { yo, nivelHecho, nivelAbierto, pasosHechos, registrarPaso, registrarQuiz } from '../dominio/juego.js';
import { bloqueCodigo } from '../componentes/resaltar.js';
import { montarRayos, admiteRayos } from '../componentes/rayosx.js';
import * as act from '../componentes/actividades.js';
import { enlaceNivel } from '../componentes/mundo.js';
import { lumen } from '../componentes/lumen.js';
import { montarToca, todoTocado } from '../componentes/toca.js';
import { cargarToca } from '../../contenido/toca/formato.js';
import { destello, fiesta } from '../animar.js';

const NOMBRES = {
  aprende: ['Aprende', 'libro'], adivina: ['Adivina', 'ojo'], ordena: ['Ordena', 'orden'],
  caza: ['Caza el error', 'bicho'], hazlo: ['Hazlo', 'codigo'], quiz: ['Demuestra', 'diana']
};

// El diagrama puede ser un dibujo de texto o un par "antes y despues".
function diagramaHtml(d) {
  if (!d) return '';
  if (typeof d === 'string') return `<pre class="consola diagrama">${esc(d)}</pre>`;
  const lado = (x, clase) => `<figure class="${clase}"><figcaption>${esc(x.etiqueta || '')}</figcaption><pre class="consola">${esc(x.codigo || '')}</pre></figure>`;
  return `<div class="antes-despues">${lado(d.antes || {}, 'antes')}<span class="flecha" aria-hidden="true">${icono('siguiente')}</span>${lado(d.despues || {}, 'despues')}</div>`;
}

// Lumen comenta cada ficha con su propia frase, sin repetir lo que ya dice la tarjeta.
const GESTOS = ['lumen-explica', 'lumen-presenta', 'lumen', 'lumen-neutral'];
const vozHtml = (voz, i) => (voz
  ? `<aside class="voz-lumen"><img src="assets/img/curso/${GESTOS[i % GESTOS.length]}.png" alt="" width="46" height="46" loading="lazy"><p><b>Lumen</b> ${esc(voz)}</p></aside>`
  : '');

// La explicacion de siempre: entera en la vista «todo seguido», plegada en la corta.
function explicacionHtml(f, i, conVoz = true) {
  return `${conVoz ? vozHtml(f.voz, i) : ''}
    <div class="prosa">${limpiarHtml(f.html)}</div>
    ${diagramaHtml(f.diagrama)}
    ${f.clave ? `<div class="nota info"><p>${esc(f.clave)}</p></div>` : ''}
    ${f.codigo ? `<div class="ejemplo" data-ficha="${i}">
      <div class="ejemplo-codigo">${bloqueCodigo(f.codigo, f.lenguaje)}
        <div class="fila">${admiteRayos(f.lenguaje, f.codigo) ? `<button type="button" class="boton mini principal" data-rayos="${i}">${icono('rayo')} Rayos X</button>` : ''}
        <button type="button" class="boton mini plano" data-copiar="${i}">${icono('copiar')} Copiar</button></div></div>
      ${f.pasos.length ? `<ol class="guia">${f.pasos.map((p, k) => `<li><button type="button" data-linea="${p.linea}" data-k="${k}"><span>${limpiarHtml(p.texto)}</span></button></li>`).join('')}</ol>` : ''}
    </div><div class="zona-rayos" id="rayos-${i}"></div>` : ''}`;
}

const fichaHtml = (f, i) => `<article class="hoja ficha-leccion">
    <h3><span class="numero">${i + 1}</span>${esc(f.titulo)}</h3>
    ${explicacionHtml(f, i)}
  </article>`;

const MODO = 'sc418:lecciones';
const leerModo = () => { try { return localStorage.getItem(MODO); } catch { return null; } };
const guardarModo = (v) => { try { localStorage.setItem(MODO, v); } catch { /* sin almacenamiento */ } };

export async function montar(el, ctx) {
  const [cursoId, nivelId] = ctx.args;
  if (!cursoPorId(cursoId)) { ctx.ir('#/cursos'); return; }
  const curso = await cargarCurso(cursoId);
  const nivel = curso.porId.get(nivelId);
  const u = yo();
  if (!nivel) { ctx.ir(`#/curso/${cursoId}`); return; }
  ctx.titulo(nivel.titulo);

  if (!nivelAbierto(u, nivel)) {
    el.innerHTML = `<div class="vacio">${chai('dormido')}<h2>Esta linterna sigue apagada</h2><p>Completa antes «${esc(nivel.anterior.titulo)}».</p><a class="boton principal" href="${enlaceNivel(nivel.anterior)}">Ir allá</a></div>`;
    return;
  }

  const pasos = act.pasosDeNivel(nivel);
  const corta = await cargarToca(curso.id, nivel);
  if (!ctx.vigente()) return;
  let seguido = leerModo() === 'seguido';
  const limpiezas = [];
  let limpiarPaso = null;
  let paso = pasos.includes(ctx.consulta.get('paso')) ? ctx.consulta.get('paso') : 'aprende';

  const i = curso.todos.indexOf(nivel);
  const siguiente = curso.todos[i + 1];
  const previo = curso.todos[i - 1];

  el.innerHTML = `<div class="leccion" style="--tono:var(${curso.color})">
    <header class="leccion-cabeza">
      <a class="boton plano mini" href="#/curso/${curso.id}">${icono('atras')} ${esc(curso.corto)}</a>
      <p class="chico tenue">${nivel.ruta ? esc(nivel.ruta) : `Nivel ${nivel.idx + 1}`}${nivel.examen ? ' · Prueba situacional' : ''}</p>
      <h1>${esc(nivel.titulo)}</h1>
    </header>
    <div class="estaciones pestanas" role="tablist">${pasos.map((p) => `<button type="button" role="tab" data-paso="${p}">${icono(NOMBRES[p][1])}<span>${NOMBRES[p][0]}</span><i class="marca-hecha">${icono('ok')}</i></button>`).join('')}</div>
    ${curso.id === 'python' ? '<div id="lumen"></div>' : ''}
    <div class="leccion-cuerpo" id="cuerpo"></div>
    <nav class="leccion-pie">
      ${previo ? `<a class="boton plano" href="${enlaceNivel(previo)}">${icono('atras')} Anterior</a>` : '<span></span>'}
      <button type="button" class="boton principal" id="seguir"></button>
    </nav>
  </div>`;

  const cuerpo = $('#cuerpo', el);
  const guia = curso.id === 'python' ? lumen($('#lumen', el), 'aprende') : null;

  function marcas() {
    const h = pasosHechos(yo(), nivel);
    $$('[data-paso]', el).forEach((b) => b.classList.toggle('hecho', h.has(b.dataset.paso) || (b.dataset.paso === 'quiz' && nivelHecho(yo(), nivel))
      || (b.dataset.paso === 'aprende' && Boolean(corta) && todoTocado(nivel, corta.length))));
  }

  function loQueSigue() {
    const k = pasos.indexOf(paso);
    if (k < pasos.length - 1) return { texto: NOMBRES[pasos[k + 1]][0], icono: 'siguiente', ir: () => { abrir(pasos[k + 1]); $('.estaciones', el).scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
    if (siguiente && nivelAbierto(yo(), siguiente)) return { texto: 'Siguiente nivel', icono: 'siguiente', ir: () => ctx.ir(enlaceNivel(siguiente)) };
    return { texto: 'Volver al camino', icono: 'mapa', ir: () => ctx.ir(`#/curso/${curso.id}`) };
  }

  function botonSeguir() {
    const b = $('#seguir', el);
    const que = loQueSigue();
    b.innerHTML = `${que.texto} ${icono(que.icono)}`;
    b.onclick = que.ir;
  }

  const lograr = (cual) => async () => {
    const antes = nivelHecho(yo(), nivel);
    await registrarPaso(nivel, cual, pasos.filter((p) => p !== 'aprende' && p !== 'quiz'));
    if (!ctx.vigente()) return;
    marcas(); botonSeguir(); guia?.decir('logro');
    if (!antes && nivelHecho(yo(), nivel)) fiesta($('.estaciones', el));
    else destello($(`[data-paso="${cual}"]`, el), 16);
  };

  function abrir(cual) {
    paso = cual;
    guia?.decir(cual === 'aprende' && corta && !seguido ? 'toca' : cual);
    try { limpiarPaso?.(); } catch { /* nada */ }
    limpiarPaso = null;
    limpiezas.splice(0).forEach((f) => f());
    $$('[data-paso]', el).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.paso === cual)));
    cuerpo.innerHTML = '';
    const caja = document.createElement('div');
    caja.className = cual === 'aprende' ? 'pila-grande entra' : 'hoja actividad';
    cuerpo.appendChild(caja);
    const todos = pasos.filter((p) => p !== 'aprende' && p !== 'quiz');

    if (cual === 'aprende' && corta) {
      caja.insertAdjacentHTML('afterend', `<div class="toca-modo"><button type="button" class="boton mini plano" data-modo>${icono(seguido ? 'codigo' : 'libro')} ${seguido ? 'Volver a una idea por vez' : 'Ver todo seguido (como antes)'}</button></div>`);
    }
    if (cual === 'aprende' && corta && !seguido) {
      caja.className = 'toca entra';
      const fin = loQueSigue();
      limpiarPaso = montarToca(caja, nivel, corta, {
        explicacion: (k) => (nivel.fichas[k] ? explicacionHtml(nivel.fichas[k], k, !guia) : ''),
        alMostrar: (k) => guia?.decir('toca', nivel.fichas[k]?.voz),
        alTerminar: () => { marcas(); guia?.decir('logro'); },
        seguir: fin
      });
    } else if (cual === 'aprende') {
      caja.innerHTML = nivel.fichas.length ? nivel.fichas.map(fichaHtml).join('') : `<div class="hoja vacio">${chai('guino')}<p>Este nivel va directo a la práctica.</p></div>`;
    } else if (cual === 'quiz') {
      act.quiz(caja, nivel, {
        alTerminar: async (aciertos, total) => {
          const antes = nivelHecho(yo(), nivel);
          const r = await registrarQuiz(nivel, aciertos, total, todos);
          guia?.decir(r.encendido ? 'encendido' : r.aprobado ? 'logro' : 'casi');
          marcas();
          botonSeguir();
          return {
            ...r,
            alPintar: (extra) => {
              const marca = extra.closest('.final')?.querySelector('h3');
              if (!antes && r.encendido) fiesta(marca);
              else if (r.aprobado) destello(marca, 26);
              if (r.encendido && siguiente) extra.innerHTML = `<a class="boton principal" href="${enlaceNivel(siguiente)}">Siguiente nivel ${icono('siguiente')}</a>`;
              else if (r.aprobado && !r.encendido) {
                const falta = todos.find((p) => ['adivina', 'caza', 'hazlo'].includes(p));
                if (falta) { extra.innerHTML = `<button type="button" class="boton principal">${NOMBRES[falta][0]} ${icono('siguiente')}</button>`; extra.firstChild.onclick = () => abrir(falta); }
              }
            }
          };
        }
      });
    } else {
      limpiarPaso = act[cual](caja, nivel, { alLograr: lograr(cual) });
    }
    marcas();
    botonSeguir();
  }

  cuerpo.addEventListener('click', (e) => {
    if (e.target.closest('[data-modo]')) {
      seguido = !seguido;
      guardarModo(seguido ? 'seguido' : 'corta');
      abrir('aprende');
      return;
    }
    const r = e.target.closest('[data-rayos]');
    const c = e.target.closest('[data-copiar]');
    const g = e.target.closest('.guia button');
    if (r) {
      const f = nivel.fichas[Number(r.dataset.rayos)];
      const zona = $(`#rayos-${r.dataset.rayos}`, cuerpo);
      zona.innerHTML = '';
      const caja = document.createElement('div');
      zona.appendChild(caja);
      limpiezas.push(montarRayos(caja, { codigo: f.codigo, lenguaje: f.lenguaje }));
      zona.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (c) {
      copiar(nivel.fichas[Number(c.dataset.copiar)].codigo);
    } else if (g) {
      const ejemplo = g.closest('.ejemplo');
      const total = $$('.ln', ejemplo).length;
      const n = Math.max(1, Math.min(total, Number(g.dataset.linea) || 1));
      $$('.ln', ejemplo).forEach((l) => l.classList.toggle('marcada', Number(l.dataset.linea) === n));
      $$('.guia button', ejemplo).forEach((b) => b.classList.toggle('activa', b === g));
    }
  });

  $('.estaciones', el).onclick = (e) => { const b = e.target.closest('[data-paso]'); if (b) abrir(b.dataset.paso); };
  abrir(paso);

  return () => { limpiarPaso?.(); limpiezas.forEach((f) => f()); };
}
