// Editor de codigo propio: un textarea transparente sobre el texto coloreado.
import { resaltar } from './resaltar.js';

export function crearEditor(donde, { valor = '', lenguaje = 'python', alto = 280, alEjecutar, alCambiar, etiqueta = 'Editor de código' } = {}) {
  const caja = document.createElement('div');
  caja.className = 'editor codigo';
  caja.style.height = typeof alto === 'number' ? `${alto}px` : alto;
  caja.innerHTML = `<div class="editor-numeros" aria-hidden="true"></div>
    <div class="editor-zona"><pre aria-hidden="true"><code></code></pre>
    <textarea spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" wrap="off"></textarea></div>`;
  donde.appendChild(caja);
  const area = caja.querySelector('textarea');
  const pintado = caja.querySelector('code');
  const numeros = caja.querySelector('.editor-numeros');
  area.setAttribute('aria-label', etiqueta);
  let lang = lenguaje;
  let marcas = {};
  let saltarTab = false;

  function pintar() {
    const texto = area.value;
    pintado.innerHTML = resaltar(texto, lang) + '\n ';
    const n = texto.split('\n').length;
    let html = '';
    for (let i = 1; i <= n; i++) html += `<span class="${marcas[i] || ''}">${i}</span>`;
    numeros.innerHTML = html;
    sincronizar();
  }
  function sincronizar() {
    pintado.parentElement.style.transform = `translate(${-area.scrollLeft}px, ${-area.scrollTop}px)`;
    numeros.style.transform = `translateY(${-area.scrollTop}px)`;
  }
  function insertar(texto) {
    // execCommand conserva el deshacer del navegador; si falla, se edita a mano.
    if (!document.execCommand('insertText', false, texto)) area.setRangeText(texto, area.selectionStart, area.selectionEnd, 'end');
  }

  area.addEventListener('input', () => { marcas = {}; pintar(); alCambiar?.(area.value); });
  area.addEventListener('scroll', sincronizar);
  area.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); alEjecutar?.(); return; }
    if (e.key === 'Escape') { saltarTab = true; return; }
    if (e.key === 'Tab') {
      if (saltarTab) { saltarTab = false; return; } // Esc y luego Tab sale del editor
      e.preventDefault();
      const paso = lang === 'python' ? '    ' : '  ';
      const ini = area.value.lastIndexOf('\n', area.selectionStart - 1) + 1;
      if (e.shiftKey || area.selectionStart !== area.selectionEnd) {
        const fin = area.selectionEnd;
        const bloque = area.value.slice(ini, fin);
        const nuevo = e.shiftKey ? bloque.replace(new RegExp(`^ {1,${paso.length}}`, 'gm'), '') : bloque.replace(/^/gm, paso);
        area.setSelectionRange(ini, fin);
        insertar(nuevo);
        area.setSelectionRange(ini, ini + nuevo.length);
      } else insertar(paso);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const ini = area.value.lastIndexOf('\n', area.selectionStart - 1) + 1;
      const linea = area.value.slice(ini, area.selectionStart);
      let sangria = linea.match(/^[ \t]*/)[0];
      if ((lang === 'python' && /:\s*$/.test(linea)) || /[{([]\s*$/.test(linea) || (lang === 'ruby' && /(\bdo(\s*\|[^|]*\|)?|^\s*(def|class|if|unless|while|module|else|elsif)\b.*)\s*$/.test(linea))) sangria += lang === 'python' ? '    ' : '  ';
      insertar('\n' + sangria);
    }
  });

  area.value = valor;
  pintar();

  return {
    el: caja,
    get valor() { return area.value; },
    set valor(v) { area.value = v; marcas = {}; area.scrollTop = 0; pintar(); },
    set lenguaje(l) { lang = l; pintar(); },
    marcar(lineas) { marcas = lineas || {}; pintar(); },
    enfocar() { area.focus(); }
  };
}
