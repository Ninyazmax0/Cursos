// El escenario de los proyectos: una carpeta de mentira, vista antes y despues del programa.
// Y, cuando el programa ya funciona, la tarjeta para llevarselo a la computadora.
import { esc, $, copiar } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { ensayar } from '../ejecutores/index.js';
import { cajaError } from './rayosx.js';
import { bloqueCodigo } from './resaltar.js';

const CARPETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="c" d="M3 6.5C3 5.7 3.7 5 4.500 5h4.700l2 2.500h8.300c.8 0 1.500.7 1.500 1.500v8.500c0 .8-.7 1.500-1.500 1.500h-15c-.8 0-1.500-.7-1.500-1.500z"/></svg>';
const HOJA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="h" d="M6 3h8l5 5v12.500c0 .3-.2.500-.5.500H6c-.3 0-.5-.2-.5-.5v-17c0-.3.2-.5.5-.5z"/><path class="p" d="M14 3v5h5"/></svg>';

const ETIQUETAS = { movido: 'movido aquí', copia: 'copia', nuevo: 'nuevo', cambiado: 'cambiado', fue: 'ya no está aquí' };

/** Que le paso a cada cosa, comparando las dos fotos. */
function comparar(antes, despues) {
  const enAntes = new Map(antes.map((f) => [f.ruta, f]));
  const enDespues = new Map(despues.map((f) => [f.ruta, f]));
  const quedan = despues.map((f) => {
    const viejo = enAntes.get(f.ruta);
    if (viejo) return { ...f, que: !f.carpeta && viejo.huella !== f.huella ? 'cambiado' : '' };
    if (f.carpeta) return { ...f, que: 'nuevo' };
    const origen = antes.filter((a) => a.huella === f.huella);
    if (!origen.length) return { ...f, que: 'nuevo' };
    return { ...f, que: origen.some((a) => !enDespues.has(a.ruta)) ? 'movido' : 'copia' };
  });
  return { antes: antes.map((f) => ({ ...f, que: enDespues.has(f.ruta) ? '' : 'fue' })), despues: quedan };
}

// Carpetas antes que archivos, cada una seguida de lo suyo.
function enOrden(filas) {
  const clave = (f) => f.ruta.split('/').map((parte, i, todas) => `${i < todas.length - 1 || f.carpeta ? '0' : '1'}${parte.toLowerCase()}`).join('/');
  return [...filas].sort((a, b) => clave(a).localeCompare(clave(b)));
}

function arbol(filas, raiz) {
  const items = enOrden(filas).map((f, i) => {
    const partes = f.ruta.split('/');
    const nombre = esc(partes[partes.length - 1]);
    const marca = f.que ? `<i class="marca">${ETIQUETAS[f.que]}</i>` : '';
    const cabeza = `${f.carpeta ? CARPETA : HOJA}<span>${nombre}</span>${marca}`;
    return `<li class="${f.carpeta ? 'dir' : 'archivo'} ${f.que}" style="--n:${partes.length};--i:${i}">${f.texto
      ? `<details><summary>${cabeza}</summary><pre>${esc(f.texto)}</pre></details>`
      : `<div>${cabeza}</div>`}</li>`;
  }).join('');
  return `<ul class="arbol"><li class="dir raiz" style="--n:0"><div>${CARPETA}<span>${esc(raiz)}</span></div></li>${items || '<li class="vacia" style="--n:1">(vacía)</li>'}</ul>`;
}

export function montarEscenario(donde, escena, editor) {
  donde.innerHTML = `<section class="escenario">
    <header><div><h4>El escenario</h4><p>${esc(escena.texto)}</p></div>
      <button type="button" class="boton" data-ensayar>${icono('play')} Ver qué hace tu código</button></header>
    <div class="lados">
      <figure><figcaption>Antes</figcaption><div data-antes><p class="tenue chico">Montando la carpeta…</p></div></figure>
      <span class="flecha" aria-hidden="true">${icono('siguiente')}</span>
      <figure><figcaption>Después</figcaption><div data-despues><p class="tenue chico">Pulsa el botón y mira qué cambia. Aquí no se rompe nada de verdad.</p></div></figure>
    </div>
    <div data-nota aria-live="polite"></div></section>`;
  const antes = $('[data-antes]', donde), despues = $('[data-despues]', donde), nota = $('[data-nota]', donde), boton = $('[data-ensayar]', donde);
  const pedir = (codigo) => ensayar(codigo, { preparacion: escena.preparar, demo: escena.demo, carpeta: escena.carpeta });

  pedir('').then((r) => { if (antes.isConnected) antes.innerHTML = arbol(r.antes || [], escena.carpeta); })
    .catch(() => { antes.innerHTML = '<p class="tenue chico">No se pudo montar la carpeta.</p>'; });

  boton.onclick = async () => {
    boton.disabled = true;
    nota.innerHTML = '';
    despues.innerHTML = '<p class="tenue chico">Ejecutando…</p>';
    try {
      const r = await pedir(editor.valor);
      if (!despues.isConnected) return;
      const c = comparar(r.antes || [], r.despues || []);
      antes.innerHTML = arbol(c.antes, escena.carpeta);
      despues.innerHTML = arbol(c.despues, escena.carpeta);
      const igual = !r.error && c.despues.every((f) => !f.que) && c.antes.every((f) => !f.que);
      nota.innerHTML = `${r.error ? cajaError(r.error) : ''}
        ${r.salida ? `<h4>Pantalla</h4><pre class="consola">${esc(r.salida)}</pre>` : ''}
        ${igual ? '<p class="chico tenue">La carpeta quedó exactamente igual: tu código todavía no la toca.</p>' : ''}`;
      editor.marcar(r.error?.linea ? { [r.error.linea]: 'mala' } : {});
    } catch (e) {
      despues.innerHTML = '';
      nota.innerHTML = cajaError({ nombre: 'No se pudo ejecutar', mensaje: e.message, explicacion: 'Inténtalo otra vez.' });
    } finally { boton.disabled = false; }
  };
}

/** El programa del alumno mas el arranque que hace falta para usarlo fuera de la academia. */
export function tarjetaLlevar(donde, llevar, codigo) {
  const programa = `${codigo.replace(/\s+$/, '')}\n\n\n${llevar.arranque}\n`;
  donde.innerHTML = `<section class="llevar">
    <h4>${icono('taza')} Llévatelo a tu computadora</h4>
    <p>Ya funciona aquí. Este archivo es tu código más unas líneas para usarlo en serio.</p>
    <ol>${llevar.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
    <div class="nota ojo"><p><b>Pruébalo primero con copias.</b> Antes de soltarlo sobre tus archivos de verdad, lee las últimas líneas y di qué carpeta va a tocar.</p></div>
    <details class="plegable"><summary>Ver ${esc(llevar.archivo)}</summary>${bloqueCodigo(programa, 'python')}</details>
    <div class="fila"><button type="button" class="boton principal" data-guardar>${icono('bajar')} Guardar ${esc(llevar.archivo)}</button>
      <button type="button" class="boton" data-copiar>${icono('copiar')} Copiar</button></div>
  </section>`;
  $('[data-copiar]', donde).onclick = () => copiar(programa);
  $('[data-guardar]', donde).onclick = () => {
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(new Blob([programa], { type: 'text/x-python' }));
    enlace.download = llevar.archivo;
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
  };
}
