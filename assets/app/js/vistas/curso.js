import { esc, $, ventana, limpiarHtml } from '../ui.js';
import { paisaje, paralaje } from '../arte/escenas.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { cargarCurso, cursoPorId } from '../dominio/catalogo.js';
import { yo, hechos, nivelHecho, nivelAbierto, pasosHechos, notaDe } from '../dominio/juego.js';
import { farolillo, enlaceNivel, avanceDe } from '../componentes/mundo.js';
import { lumen } from '../componentes/lumen.js';

const ALTO = 104;

function camino(niveles, usuario, actual) {
  const xs = niveles.map((_, i) => 50 + 30 * Math.sin(i * 0.95));
  let d = `M${xs[0]} 40`;
  for (let i = 1; i < niveles.length; i++) {
    const y0 = (i - 1) * ALTO + 40, y1 = i * ALTO + 40;
    d += ` C${xs[i - 1]} ${y0 + ALTO / 2} ${xs[i]} ${y1 - ALTO / 2} ${xs[i]} ${y1}`;
  }
  const alto = niveles.length * ALTO;
  return `<div class="camino" style="height:${alto}px">
    <svg class="camino-linea" viewBox="0 0 100 ${alto}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" vector-effect="non-scaling-stroke"/></svg>
    ${niveles.map((n, i) => {
      const hecho = nivelHecho(usuario, n), abierto = nivelAbierto(usuario, n);
      const dorada = pasosHechos(usuario, n).has('dominado');
      const estado = dorada ? 'dorada' : hecho ? 'encendida' : n === actual ? 'actual' : abierto ? 'lista' : 'apagada';
      const nota = notaDe(usuario, n);
      const lado = xs[i] > 50 ? 'izq' : 'der';
      const texto = `<span class="paso-texto"><small>${n.ruta ? esc(n.ruta) : `Nivel ${n.idx + 1}`}${n.examen ? ' · Prueba' : ''}${nota !== undefined ? ` · ${nota}/10` : ''}</small><b>${esc(n.titulo)}</b></span>`;
      const dentro = `${farolillo(estado)}${texto}`;
      return abierto
        ? `<a class="nodo ${estado} ${lado}" style="left:${xs[i]}%;top:${i * ALTO}px" href="${enlaceNivel(n)}" aria-label="${esc(n.titulo)}${hecho ? ', completado' : ''}">${dentro}</a>`
        : `<div class="nodo ${estado} ${lado}" style="left:${xs[i]}%;top:${i * ALTO}px" title="Termina el nivel anterior para abrir este">${dentro}</div>`;
    }).join('')}
  </div>`;
}

export async function montar(el, ctx) {
  const meta = cursoPorId(ctx.args[0]);
  if (!meta) { ctx.ir('#/cursos'); return; }
  ctx.titulo(meta.nombre);
  const curso = await cargarCurso(meta.id);
  const u = yo();
  const actual = curso.todos.find((n) => !nivelHecho(u, n) && nivelAbierto(u, n));
  const varias = curso.secciones.some((s) => s.clave);
  let elegida = Number(ctx.consulta.get('seccion') ?? (varias && actual ? curso.secciones.findIndex((s) => s.niveles.includes(actual)) : 0));
  if (!curso.secciones[elegida]) elegida = 0;

  el.innerHTML = `<div class="pila-grande">
    <section class="portada curso" style="--tono:var(${meta.color})">
      ${paisaje(meta.escena, { semilla: 77 + meta.niveles })}
      <div class="portada-texto">
        <p class="portada-saludo">${esc(meta.lugar)}</p>
        <h1>${esc(meta.nombre)}</h1>
        <p class="portada-sub">${esc(meta.resumen)}</p>
        <div class="fila sin-salto" style="max-width:380px"><div class="barra crece"><i style="width:${Math.round(avanceDe(u, meta) * 100)}%"></i></div><span class="mono">${hechos(u, meta.id).size}/${meta.niveles}</span></div>
        <div class="fila">${actual ? `<a class="boton farol" href="${enlaceNivel(actual)}">${icono('play')} Seguir en: ${esc(actual.titulo)}</a>` : '<span class="ficha oro">Curso completado</span>'}
        ${curso.practica.length ? `<button type="button" class="boton" id="cuaderno">${icono('libro')} Cuaderno de práctica</button>` : ''}</div>
      </div>
    </section>
    ${meta.id === 'python' ? '<div id="lumen"></div>' : ''}
    ${varias ? `<div class="pestanas" role="tablist">${curso.secciones.map((s, i) => `<button type="button" role="tab" data-s="${i}" aria-selected="${i === elegida}">${esc(s.titulo.split('·')[0].trim())} · ${esc((s.titulo.split('·')[1] || '').trim())}</button>`).join('')}</div>` : ''}
    <div id="secciones"></div>
  </div>`;

  const pintar = () => {
    const caja = $('#secciones', el);
    const lista = varias ? [curso.secciones[elegida]] : curso.secciones;
    caja.innerHTML = lista.map((s) => `<section class="tramo">
      <div class="titulo-seccion"><h2>${esc(s.titulo)}</h2><span class="al-final chico tenue mono">${s.niveles.filter((n) => nivelHecho(u, n)).length}/${s.niveles.length}</span></div>
      ${s.descripcion ? `<p class="tenue">${esc(s.descripcion)}</p>` : ''}
      ${camino(s.niveles, u, actual)}</section>`).join('');
  };
  pintar();
  if (meta.id === 'python') lumen($('#lumen', el));

  const pest = $('.pestanas', el);
  if (pest) pest.onclick = (e) => {
    const b = e.target.closest('[data-s]');
    if (!b) return;
    elegida = Number(b.dataset.s);
    pest.querySelectorAll('[data-s]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    pintar();
  };

  const cuaderno = $('#cuaderno', el);
  if (cuaderno) cuaderno.onclick = () => {
    const v = ventana('Cuaderno de práctica', `<div class="cabecera-chai">${chai('guino')}<p>Ejercicios para hacer sin prisa, en el Taller o en papel.</p></div>
      ${curso.practica.map((p, i) => `<details class="plegable" ${i ? '' : 'open'}><summary>${esc(p.title)}</summary><div class="prosa">${limpiarHtml(p.content)}</div></details>`).join('')}
      <a class="boton principal" href="#/taller" data-ir>${icono('terminal')} Abrir el Taller</a>`, { grande: true });
    v.cuerpo.querySelector('[data-ir]').onclick = () => v.cerrar();
  };

  ctx.montarYa();
  return paralaje($('.portada', el));
}
