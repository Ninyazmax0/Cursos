// Sala del maestro: como va la clase y gestion de cuentas.
// Aviso: esta comprobacion ocurre en el navegador. La proteccion de verdad la dan las reglas de Firebase.
import { esc, $, aviso, confirmar, ventana, fechaCorta, plural } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { retrato } from '../arte/marcos.js';
import { datos, esDemo } from '../datos/index.js';
import { enLinea } from '../datos/comun.js';
import { CURSOS } from '../dominio/catalogo.js';
import { esFundador, hechos, totalHechos, xp, rango } from '../dominio/juego.js';
import { huecos } from '../componentes/esqueleto.js';

const SESION = 'sc418:maestro';

async function huella(texto) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function puerta(el, d, alEntrar) {
  el.innerHTML = `<div class="hoja puerta-maestro pila">
    ${chai('pensando')}
    <h1>Sala del maestro</h1>
    <p class="tenue">Solo para quien cuida la academia.</p>
    ${esDemo ? '<p class="nota info">Modo de prueba: <code>maestro@prueba.local</code> · <code>prueba418</code></p>' : ''}
    <form class="pila"><label class="campo"><span>Correo</span><input class="entrada" type="email" id="correo" autocomplete="username" required></label>
      <label class="campo"><span>Contraseña</span><input class="entrada" type="password" id="clave" autocomplete="current-password" required></label>
      <button class="boton principal">${icono('candado')} Entrar</button></form></div>`;
  $('form', el).onsubmit = async (e) => {
    e.preventDefault();
    try {
      const c = await d.credencialesAdmin();
      const clave = $('#clave', el).value;
      const esHuella = /^[a-f0-9]{64}$/.test(c?.password || '');
      const vale = c && $('#correo', el).value === c.email && (esHuella ? (await huella(clave)) === c.password : clave === c.password);
      if (!vale) return aviso('Acceso denegado', 'Correo o contraseña incorrectos.', 'error');
      sessionStorage.setItem(SESION, '1');
      alEntrar();
    } catch (err) { console.error(err); aviso('No se pudo comprobar', err.message, 'error'); }
  };
}

export async function montar(el) {
  const d = await datos();
  // Con la base de verdad manda el permiso de la cuenta; la puerta con correo queda para el modo de prueba.
  if (d.esMaestro) {
    if (await d.esMaestro()) return sala(el, d);
    el.innerHTML = `<div class="vacio">${chai('pensando')}<p>Esta sala es solo para quienes cuidan la academia.</p></div>`;
    return;
  }
  if (sessionStorage.getItem(SESION) !== '1') { puerta(el, d, () => sala(el, d)); return; }
  sala(el, d);
}

async function sala(el, d) {
  el.innerHTML = huecos('clase');
  let usuarios = [], envios = [];
  try {
    usuarios = await d.listarUsuarios();
    envios = (await d.listarColeccion('submissions').catch(() => [])).filter((s) => s.status === 'pending');
  } catch (e) {
    console.error(e);
    el.innerHTML = `<div class="vacio">${chai('triste')}<p>No se pudo leer la base de datos: ${esc(e.message)}</p></div>`;
    return;
  }

  const alumnos = () => usuarios.filter((u) => !esFundador(u) && !/\[bot\]/i.test(u.name || ''));

  el.innerHTML = `<div class="pila-grande">
    <header class="cabecera fila"><div class="crece"><h1>Sala del maestro</h1><p>Cómo va la clase y dónde se está atascando.</p></div>
      <button type="button" class="boton" id="csv">${icono('bajar')} Exportar (CSV)</button>
      <button type="button" class="boton plano" id="fuera">${icono('salir')} Cerrar sala</button></header>
    <div id="resumen"></div>
    <section class="hoja"><div class="titulo-seccion"><h2>Curso por curso</h2></div><div id="cursos"></div></section>
    <section class="hoja"><div class="titulo-seccion"><h2>Cuentas</h2><input class="entrada al-final" id="busca" type="search" placeholder="Buscar" aria-label="Buscar cuentas" style="max-width:240px"></div><div id="cuentas"></div></section>
    <section class="hoja" id="caja-envios"></section>
    <section class="hoja peligro-zona"><div class="titulo-seccion"><h2>Zona de peligro</h2></div>
      <p>Borra <strong>todas las cuentas</strong> excepto las de los fundadores. No se puede deshacer. Exporta el CSV antes.</p>
      <button type="button" class="boton rojo" id="purgar">${icono('basura')} Borrar todas las cuentas</button></section>
  </div>`;

  function pintarResumen() {
    const a = alumnos();
    const semana = a.filter((u) => u.lastSeen && Date.now() - new Date(u.lastSeen) < 7 * 864e5).length;
    $('#resumen', el).innerHTML = `<dl class="hoja sin-relleno cifras">
      <div><dt>Alumnos</dt><dd>${a.length}</dd></div>
      <div><dt>Activos esta semana</dt><dd>${semana}</dd></div>
      <div><dt>En línea ahora</dt><dd>${a.filter((u) => enLinea(u)).length}</dd></div>
      <div><dt>Linternas encendidas</dt><dd>${a.reduce((n, u) => n + totalHechos(u), 0)}</dd></div></dl>`;
  }

  function pintarCursos() {
    const a = alumnos();
    $('#cursos', el).innerHTML = `<div class="tabla-caja"><table class="tabla"><thead><tr><th>Curso</th><th>Empezaron</th><th>Terminaron</th><th>Avance medio</th><th>Donde más se detienen</th></tr></thead><tbody>${CURSOS.map((c) => {
      const con = a.map((u) => hechos(u, c.id).size).filter((n) => n > 0);
      const media = con.length ? con.reduce((s, n) => s + Math.min(n, c.niveles), 0) / con.length / c.niveles : 0;
      const paradas = {};
      con.filter((n) => n < c.niveles).forEach((n) => { paradas[n + 1] = (paradas[n + 1] || 0) + 1; });
      const tope = Object.entries(paradas).sort((x, y) => y[1] - x[1])[0];
      return `<tr><td>${esc(c.corto)}</td><td>${con.length}</td><td>${con.filter((n) => n >= c.niveles).length}</td>
        <td><div class="fila sin-salto"><div class="barra" style="width:110px"><i style="width:${Math.round(media * 100)}%;background:var(${c.color})"></i></div><span class="mono chico">${Math.round(media * 100)}%</span></div></td>
        <td>${tope ? `Nivel ${tope[0]} <span class="tenue">(${plural(tope[1], 'persona')})</span>` : '<span class="tenue">—</span>'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
  }

  function pintarCuentas() {
    const q = $('#busca', el).value.trim().toLowerCase();
    const lista = usuarios.filter((u) => !q || String(u.name || u.id).toLowerCase().includes(q)).sort((a, b) => xp(b) - xp(a));
    $('#cuentas', el).innerHTML = `<div class="tabla-caja" style="max-height:520px"><table class="tabla"><thead><tr><th>Cuenta</th><th>Rango</th><th>XP</th><th>Linternas</th><th>Monedas</th><th>Visto</th><th></th></tr></thead>
      <tbody>${lista.map((u) => `<tr><td><a class="fila sin-salto" href="#/perfil/${encodeURIComponent(u.id)}">${retrato(u, 30, { conMarco: false })} ${esc(u.name || u.id)}</a></td>
        <td>${esc(rango(u).nombre)}</td><td>${esFundador(u) ? '∞' : xp(u)}</td><td>${totalHechos(u)}</td><td>${u.coins || 0}</td>
        <td>${enLinea(u) ? '<span class="ficha verde">ahora</span>' : esc(fechaCorta(u.lastSeen) || '—')}</td>
        <td>${esFundador(u) ? '' : `<button type="button" class="boton mini plano icono" data-borrar="${esc(u.id)}" aria-label="Borrar a ${esc(u.name || u.id)}">${icono('basura')}</button>`}</td></tr>`).join('')}</tbody></table></div>`;
  }

  function pintarEnvios() {
    $('#caja-envios', el).innerHTML = `<div class="titulo-seccion"><h2>Envíos por revisar</h2><span class="al-final ficha">${envios.length}</span></div>
      ${envios.length ? `<ul class="clasificacion">${envios.map((s) => `<li><span class="crece"><b>${esc(s.userName)}</b> <span class="tenue chico">${esc(s.courseId)} · ${esc(s.challengeId)} · ${esc(fechaCorta(s.timestamp))}</span></span><button type="button" class="boton mini" data-revisar="${esc(s.id)}">Revisar</button></li>`).join('')}</ul>` : '<p class="tenue">Nada pendiente.</p>'}`;
  }

  function revisar(s) {
    const v = ventana(`Envío de ${s.userName}`, `<div class="pila">
      <pre class="consola">${esc(s.code)}</pre>
      <label class="campo"><span>Nota (0 a 10)</span><input class="entrada" id="nota" type="number" min="0" max="10"></label>
      <label class="campo"><span>Comentario</span><textarea class="entrada" id="comentario" maxlength="1000"></textarea></label>
      <div class="fila" style="justify-content:flex-end"><button type="button" class="boton rojo" data-v="rejected">Rechazar</button><button type="button" class="boton verde" data-v="approved">Aprobar</button></div></div>`, { grande: true });
    v.cuerpo.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-v]');
      if (!b) return;
      const nota = $('#nota', v.cuerpo).value;
      if (b.dataset.v === 'approved' && nota === '') return aviso('Falta la nota', '', 'error');
      try {
        await d.actualizarDe('submissions', s.id, { status: b.dataset.v, score: Number(nota) || 0, feedback: $('#comentario', v.cuerpo).value, reviewedAt: new Date().toISOString() });
        envios = envios.filter((x) => x.id !== s.id);
        pintarEnvios();
        v.cerrar();
      } catch (err) { aviso('No se guardó', err.message, 'error'); }
    });
  }

  const todo = () => { pintarResumen(); pintarCursos(); pintarCuentas(); pintarEnvios(); };
  todo();

  $('#busca', el).oninput = pintarCuentas;
  $('#fuera', el).onclick = () => { if (d.esMaestro) { location.hash = '#/'; return; } sessionStorage.removeItem(SESION); puerta(el, d, () => sala(el, d)); };
  $('#caja-envios', el).onclick = (e) => { const b = e.target.closest('[data-revisar]'); if (b) revisar(envios.find((s) => s.id === b.dataset.revisar)); };
  $('#cuentas', el).onclick = async (e) => {
    const b = e.target.closest('[data-borrar]');
    if (!b) return;
    const u = usuarios.find((x) => x.id === b.dataset.borrar);
    if (!(await confirmar('Borrar cuenta', `Se borrará «${u.name || u.id}» con todo su progreso. No se puede deshacer.`, 'Borrar', 'Cancelar', true))) return;
    try { await d.borrarUsuario(u.id); usuarios = usuarios.filter((x) => x !== u); todo(); aviso('Cuenta borrada', '', 'ok'); }
    catch (err) { aviso('No se pudo borrar', err.message, 'error'); }
  };
  $('#purgar', el).onclick = () => {
    const victimas = usuarios.filter((u) => !esFundador(u));
    const v = ventana('Borrar todas las cuentas', `<div class="pila"><p>Vas a borrar <strong>${plural(victimas.length, 'cuenta')}</strong>. No hay forma de recuperarlas.</p>
      <label class="campo"><span>Escribe ELIMINAR para confirmar</span><input class="entrada" id="palabra" autocomplete="off"></label>
      <button type="button" class="boton rojo" id="si" disabled>Borrar ${victimas.length}</button></div>`);
    $('#palabra', v.cuerpo).oninput = (e) => { $('#si', v.cuerpo).disabled = e.target.value !== 'ELIMINAR' || !victimas.length; };
    $('#si', v.cuerpo).onclick = async () => {
      $('#si', v.cuerpo).disabled = true;
      let fallos = 0;
      for (const u of victimas) { try { await d.borrarUsuario(u.id); usuarios = usuarios.filter((x) => x !== u); } catch { fallos++; } }
      v.cerrar();
      todo();
      aviso('Limpieza terminada', fallos ? `${fallos} no se pudieron borrar.` : '', fallos ? 'error' : 'ok');
    };
  };
  $('#csv', el).onclick = () => {
    const celda = (x) => `"${String(x ?? '').replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`;
    const filas = [['id', 'nombre', 'rango', 'xp', 'monedas', 'racha', 'visto', ...CURSOS.map((c) => c.corto)],
      ...usuarios.map((u) => [u.id, u.name, rango(u).nombre, xp(u), u.coins || 0, u.streak || 0, u.lastSeen || '', ...CURSOS.map((c) => hechos(u, c.id).size)])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + filas.map((f) => f.map(celda).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = 'clase-status-code-418.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
}
