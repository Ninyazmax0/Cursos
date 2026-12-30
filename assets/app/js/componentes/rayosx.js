// Rayos X: ver un programa ejecutarse paso a paso (o un SELECT clausula a clausula).
import { esc, $ } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { bloqueCodigo } from './resaltar.js';
import { trazar, estaListo } from '../ejecutores/index.js';
import { radiografia, partirSelect } from '../ejecutores/sql.js';

export const admiteRayos = (lenguaje, codigo = '') =>
  ['python', 'js', 'ruby'].includes(lenguaje) || (lenguaje === 'sql' && Boolean(partirSelect(primerSelect(codigo))));

export function primerSelect(codigo) {
  const sinComentarios = String(codigo).replace(/--[^\n]*/g, '');
  return (sinComentarios.split(';').map((s) => s.trim()).find((s) => /^select\b/i.test(s)) || '').trim();
}

// Separa "[1, 'a', [2, 3]]" o "{'a': 1}" en sus partes de primer nivel.
function partes(texto) {
  const dentro = texto.slice(1, -1);
  if (!dentro.trim()) return [];
  const out = [];
  let hondo = 0, comilla = '', ini = 0;
  for (let i = 0; i < dentro.length; i++) {
    const c = dentro[i];
    if (comilla) { if (c === '\\') i++; else if (c === comilla) comilla = ''; continue; }
    if (c === '"' || c === "'") comilla = c;
    else if ('([{'.includes(c)) hondo++;
    else if (')]}'.includes(c)) hondo--;
    else if (c === ',' && !hondo) { out.push(dentro.slice(ini, i).trim()); ini = i + 1; }
  }
  out.push(dentro.slice(ini).trim());
  return out.filter(Boolean);
}

function dibujarValor(valor, tipo) {
  const esLista = /^(list|array|tuple|Array)$/.test(tipo) && /^[[(].*[\])]$/s.test(valor);
  if (esLista) {
    const p = partes(valor);
    if (p.length && p.length <= 14) return `<span class="cajas">${p.map((x, i) => `<span class="caja"><i>${i}</i>${esc(x)}</span>`).join('')}</span>`;
  }
  if (/^(dict|object|Hash)$/.test(tipo) && /^\{.*\}$/s.test(valor)) {
    const p = partes(valor);
    if (p.length && p.length <= 8) return `<span class="pares">${p.map((x) => {
      const m = x.match(/^(.*?)(\s*=>\s*|:\s+)(.*)$/s);
      return m ? `<span><i>${esc(m[1])}</i>${esc(m[3])}</span>` : `<span>${esc(x)}</span>`;
    }).join('')}</span>`;
  }
  return `<code>${esc(valor)}</code>`;
}

function narrar(prev, paso, codigoLineas) {
  if (!prev) return `Empieza el programa. La primera línea en ejecutarse es la ${paso.linea}.`;
  const frases = [];
  const linea = (codigoLineas[prev.linea - 1] || '').trim();
  const hondo = paso.pila.length, antes = prev.pila.length;
  if (hondo > antes) frases.push(`Se entró en ${paso.pila[hondo - 1]}. Sus variables viven aparte de las de fuera.`);
  if (paso.evento === 'vuelve') frases.push(`${paso.pila[hondo - 1]} está por devolver ${paso.devuelve}.`);
  if (hondo < antes) frases.push(`Se salió de ${prev.pila[antes - 1]} y se vuelve a quien la llamó.`);
  if (hondo === antes) {
    const viejas = new Map(prev.vars.map((v) => [v[0], v[1]]));
    for (const [n, v] of paso.vars) {
      if (!viejas.has(n)) frases.push(`Nace «${n}» y guarda ${v}.`);
      else if (viejas.get(n) !== v) frases.push(`«${n}» cambia de ${viejas.get(n)} a ${v}.`);
    }
  }
  if (paso.salida.length > prev.salida.length) {
    const nuevo = paso.salida.slice(prev.salida.length).replace(/\n$/, '');
    frases.push(`En pantalla aparece: ${nuevo.length > 80 ? nuevo.slice(0, 77) + '…' : nuevo}`);
  }
  if (!frases.length) {
    if (/^(if|elif|while|unless|}\s*else if)\b/.test(linea)) frases.push(paso.linea > prev.linea + 0 && paso.linea === prev.linea + 1 ? 'La condición se cumplió: se entra al bloque.' : 'Se revisó la condición y se saltó a otra línea.');
    else if (/^(for|loop)\b/.test(linea)) frases.push('El bucle toma la siguiente vuelta (o termina).');
    else frases.push(`Se ejecutó la línea ${prev.linea}.`);
  }
  return frases.slice(0, 4).join(' ');
}

/**
 * Monta el visor dentro de `donde`. Devuelve funcion de limpieza.
 */
export function montarRayos(donde, { codigo, lenguaje, entradas = [], alTerminar } = {}) {
  let reloj = null, vivo = true;
  const parar = () => { clearInterval(reloj); reloj = null; };
  donde.innerHTML = `<div class="cargando" role="status">${chai('pensando')}<span>${lenguaje === 'sql' || estaListo(lenguaje) ? 'Sacando la radiografía…' : lenguaje === 'ruby' ? 'Trayendo Ruby (la primera vez tarda un poco)…' : lenguaje === 'python' ? 'Despertando a Python…' : 'Preparando…'}</span></div>`;

  const fallar = (msg) => { donde.innerHTML = `<div class="vacio">${chai('triste')}<p>${esc(msg)}</p></div>`; };

  if (lenguaje === 'sql') {
    radiografia(primerSelect(codigo)).then((etapas) => {
      if (!vivo) return;
      if (!etapas) return fallar('Rayos X funciona con una consulta SELECT sencilla (sin UNION).');
      pintarSql(donde, etapas, alTerminar);
    }).catch((e) => vivo && fallar(e.message));
    return () => { vivo = false; };
  }

  trazar(lenguaje, codigo, { entradas }).then((r) => {
    if (!vivo) return;
    if (!r.pasos.length) {
      donde.innerHTML = r.error ? cajaError(r.error) : `<div class="vacio">${chai('pensando')}<p>No hubo nada que recorrer.</p></div>`;
      return;
    }
    visor(r);
  }).catch((e) => vivo && fallar(e.message));

  function visor(r) {
    const lineas = codigo.split('\n');
    const total = r.pasos.length;
    let i = 0;
    donde.innerHTML = `<div class="rayos">
      <div class="rayos-codigo">${bloqueCodigo(codigo, lenguaje)}</div>
      <div class="rayos-estado">
        <div class="rayos-relato" aria-live="polite"></div>
        <div class="rayos-pila"></div>
        <div><h4>Memoria</h4><div class="rayos-vars"></div></div>
        <div><h4>Pantalla</h4><pre class="consola rayos-salida"></pre></div>
      </div>
      <div class="rayos-mando">
        <button type="button" class="boton icono" data-a="ini" aria-label="Volver al principio">${icono('reiniciar')}</button>
        <button type="button" class="boton icono" data-a="atras" aria-label="Paso anterior">${icono('atras')}</button>
        <button type="button" class="boton principal icono" data-a="play" aria-label="Reproducir">${icono('play')}</button>
        <button type="button" class="boton icono" data-a="adelante" aria-label="Paso siguiente">${icono('siguiente')}</button>
        <input type="range" min="0" max="${total - 1}" value="0" aria-label="Paso">
        <span class="mono chico rayos-cuenta"></span>
      </div>
      ${r.cortado ? '<p class="chico tenue">Se muestran solo los primeros pasos: el programa seguía.</p>' : ''}
      ${r.error ? cajaError(r.error) : ''}
    </div>`;
    const barra = $('input[type=range]', donde);
    const nodosLinea = [...donde.querySelectorAll('.rayos-codigo .ln')];

    function ver(n) {
      i = Math.max(0, Math.min(total - 1, n));
      const paso = r.pasos[i], prev = r.pasos[i - 1];
      nodosLinea.forEach((el, k) => {
        el.classList.toggle('marcada', paso.evento !== 'fin' && k + 1 === paso.linea);
        el.classList.toggle('previa', Boolean(prev) && k + 1 === prev.linea && prev.linea !== paso.linea);
        el.classList.toggle('mala', Boolean(r.error) && i === total - 1 && k + 1 === r.error.linea);
      });
      const actual = nodosLinea[paso.linea - 1];
      const caja = $('.rayos-codigo .codigo', donde);
      if (actual && (actual.offsetTop < caja.scrollTop || actual.offsetTop > caja.scrollTop + caja.clientHeight - 40)) caja.scrollTop = actual.offsetTop - caja.clientHeight / 2;
      $('.rayos-relato', donde).textContent = paso.evento === 'fin' ? `Fin del programa. ${prev ? narrar(prev, paso, lineas) : ''}` : narrar(prev, paso, lineas);
      $('.rayos-pila', donde).innerHTML = paso.pila.length > 1 ? paso.pila.map((f, k) => `<span class="ficha ${k === paso.pila.length - 1 ? 'azul' : ''}">${esc(f)}</span>`).join(icono('siguiente')) : '';
      const antes = new Map(prev && prev.pila.length === paso.pila.length ? prev.vars.map((v) => [v[0], v[1]]) : []);
      $('.rayos-vars', donde).innerHTML = paso.vars.length
        ? paso.vars.map(([nombre, valor, tipo]) => `<div class="var ${antes.get(nombre) !== valor ? 'cambio' : ''}"><b>${esc(nombre)}</b>${dibujarValor(valor, tipo)}<small>${esc(tipo)}</small></div>`).join('')
        : '<p class="tenue chico">Todavía no hay variables.</p>';
      const salida = $('.rayos-salida', donde);
      salida.textContent = paso.salida || ' ';
      salida.scrollTop = salida.scrollHeight;
      barra.value = String(i);
      $('.rayos-cuenta', donde).textContent = `${i + 1} / ${total}`;
      if (i === total - 1) { parar(); $('[data-a=play]', donde).innerHTML = icono('play'); alTerminar?.(); }
    }

    barra.oninput = () => { parar(); ver(Number(barra.value)); };
    donde.querySelector('.rayos-mando').onclick = (e) => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      const a = b.dataset.a;
      if (a === 'play' && !reloj) {
        if (i === total - 1) ver(0);
        b.innerHTML = icono('pausa');
        reloj = setInterval(() => ver(i + 1), 850);
        return;
      }
      parar();
      $('[data-a=play]', donde).innerHTML = icono('play');
      if (a === 'ini') ver(0);
      if (a === 'atras') ver(i - 1);
      if (a === 'adelante') ver(i + 1);
    };
    ver(0);
  }

  return () => { vivo = false; parar(); };
}

export function cajaError(error) {
  return `<div class="nota peligro"><p><b>${esc(error.nombre)}${error.linea ? ` en la línea ${error.linea}` : ''}</b></p><p class="mono chico">${esc(error.mensaje)}</p><p>${esc(error.explicacion || '')}</p></div>`;
}

export function tablaHtml(t, fuera = []) {
  if (!t.columnas.length) return '<p class="tenue chico">Sin filas.</p>';
  return `<div class="tabla-caja" style="max-height:340px"><table class="tabla"><thead><tr>${t.columnas.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${t.filas.slice(0, 100).map((f, i) => `<tr class="${fuera[i] ? 'fuera' : ''}">${f.map((v) => `<td>${v === null ? '<i class="tenue">NULL</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function pintarSql(donde, etapas, alTerminar) {
  donde.innerHTML = `<div class="rayos-sql">
    <p class="tenue">Una consulta se escribe empezando por SELECT, pero la base la resuelve en este orden:</p>
    <div class="pestanas" role="tablist">${etapas.map((e, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}">${i + 1}. ${e.clausula}</button>`).join('')}</div>
    <div class="etapa"></div></div>`;
  const ver = (i) => {
    const e = etapas[i];
    donde.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-selected', String(Number(b.dataset.i) === i)));
    $('.etapa', donde).innerHTML = `<p><span class="ficha azul">${e.clausula}</span> <code>${esc(e.texto)}</code></p><p>${esc(e.explica)}</p>${tablaHtml(e.tabla, e.fuera)}`;
    if (i === etapas.length - 1) alTerminar?.();
  };
  donde.querySelector('.pestanas').onclick = (ev) => { const b = ev.target.closest('[data-i]'); if (b) ver(Number(b.dataset.i)); };
  ver(0);
}
