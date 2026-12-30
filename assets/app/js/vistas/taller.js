// El Taller: escribir y probar lo que sea, solo o con alguien mas en una sala en vivo.
import { esc, $, $$, aviso, copiar } from '../ui.js';
import { icono } from '../arte/iconos.js';
import { chai } from '../arte/chai.js';
import { crearEditor } from '../componentes/editor.js';
import { cajaError, tablaHtml, admiteRayos } from '../componentes/rayosx.js';
import { explicarFallo } from '../componentes/lectura.js';
import { ejecutar, preparar, estaListo } from '../ejecutores/index.js';
import { ejecutarSql, nuevaBase } from '../ejecutores/sql.js';
import { otorgar } from '../dominio/juego.js';

const LENGUAJES = {
  python: ['Python', 'nombre = "linterna"\nfor i in range(3):\n    print(i, nombre)'],
  js: ['JavaScript', 'const tareas = ["leer", "probar", "preguntar"];\ntareas.forEach((t, i) => console.log(i + 1, t));'],
  web: ['Página web', '<style>\n  body { font-family: system-ui; background: #1d1f2e; color: #e8eafb; display: grid; place-items: center; height: 90vh; }\n  button { padding: 10px 18px; border-radius: 10px; border: 0; background: #ffa066; font-weight: 700; }\n</style>\n\n<div>\n  <h1>Mi farolillo</h1>\n  <button onclick="encender()">Encender</button>\n</div>\n\n<script>\n  function encender() {\n    document.querySelector("h1").textContent = "¡Encendido!";\n  }\n</script>'],
  ruby: ['Ruby', 'colores = %w[azul glicina farol]\ncolores.each_with_index { |c, i| puts "#{i + 1}. #{c}" }'],
  sql: ['SQL', '-- Tablas: usuarios, categorias, productos, pedidos, cuentas\nSELECT nombre, ciudad, edad\nFROM usuarios\nWHERE activa = 1\nORDER BY edad DESC;']
};
const CLAVE = (l) => `sc418:taller:${l}`;
const borrador = (l) => localStorage.getItem(CLAVE(l)) ?? LENGUAJES[l][1];

let cargaPeer = null;
const traerPeer = () => (cargaPeer ||= new Promise((ok, mal) => {
  const s = document.createElement('script');
  s.src = 'https://unpkg.com/peerjs@1.5.2/dist/peerjs.min.js';
  s.onload = () => ok(window.Peer);
  s.onerror = () => { cargaPeer = null; s.remove(); mal(new Error('No se pudo cargar la conexión en vivo.')); };
  document.head.appendChild(s);
}));

export async function montar(el, ctx) {
  ctx.ancho();
  let lenguaje = localStorage.getItem('sc418:taller:ultimo');
  if (!LENGUAJES[lenguaje]) lenguaje = 'python';
  let base = null, par = null, conexiones = [], reenviando = false, pausa = null, vivo = true;

  el.innerHTML = `<div class="pila-grande taller">
    <header class="cabecera"><h1>El Taller</h1><p>Un banco de trabajo para probar ideas, romper cosas y ver qué pasa. Todo corre en tu navegador y tu borrador se guarda solo.</p></header>
    <div class="fila">
      <div class="pestanas" role="tablist">${Object.entries(LENGUAJES).map(([k, [n]]) => `<button type="button" role="tab" data-l="${k}" aria-selected="${k === lenguaje}">${n}</button>`).join('')}</div>
      <div class="crece"></div>
      <div class="fila sala" id="sala">
        <button type="button" class="boton mini" id="crear">${icono('gente')} Sala en vivo</button>
        <input class="entrada mono" id="codigo-sala" placeholder="KRM-1234" maxlength="8" aria-label="Código de la sala">
        <button type="button" class="boton mini plano" id="unirse">Unirme</button>
      </div>
    </div>
    <div class="banco">
      <div class="pila">
        <div id="zona"></div>
        <div class="fila">
          <button type="button" class="boton principal" id="correr">${icono('play')} Ejecutar <kbd>Ctrl+Enter</kbd></button>
          <button type="button" class="boton" id="rayos">${icono('rayo')} Rayos X</button>
          <button type="button" class="boton" id="lupa">${icono('lupa')} La Lupa</button>
          <span class="crece"></span>
          <button type="button" class="boton plano icono mini" id="copia" aria-label="Copiar el código">${icono('copiar')}</button>
          <button type="button" class="boton plano icono mini" id="limpiar" aria-label="Volver al ejemplo">${icono('reiniciar')}</button>
        </div>
      </div>
      <div class="hoja plana salida" id="salida" aria-live="polite"></div>
    </div>
  </div>`;

  const salida = $('#salida', el);
  const reposo = () => { salida.innerHTML = `<div class="vacio">${chai('guino')}<p>Aquí aparece el resultado. Antes de ejecutar, intenta adivinarlo.</p></div>`; };

  async function correr(avisarSala = true) {
    const codigo = editor.valor;
    if (!codigo.trim()) return;
    otorgar('sandbox_explorer');
    if (avisarSala) enviar({ type: 'run' });
    editor.marcar({});
    if (lenguaje === 'web') {
      salida.innerHTML = '<h4>Vista previa</h4><iframe class="vista-previa alta" sandbox="allow-scripts allow-modals" title="Vista previa de tu página"></iframe>';
      $('iframe', salida).srcdoc = codigo;
      return;
    }
    const cual = lenguaje;
    salida.innerHTML = `<div class="cargando">${chai('pensando')}<span>${cual === 'sql' || estaListo(cual) ? 'Ejecutando…' : cual === 'ruby' ? 'Trayendo Ruby (la primera vez tarda)…' : cual === 'python' ? 'Despertando a Python…' : 'Ejecutando…'}</span></div>`;
    try {
      if (cual === 'sql') {
        base ||= await nuevaBase();
        const r = await ejecutarSql(codigo, base);
        if (!vivo || cual !== lenguaje) return;
        salida.innerHTML = r.error ? cajaError(r.error)
          : `${r.tablas.map((t) => `<h4>${t.filas.length} ${t.filas.length === 1 ? 'fila' : 'filas'}</h4>${tablaHtml(t)}`).join('') || `<div class="nota bien"><p>Hecho. Filas cambiadas: ${r.cambiadas}.</p></div>`}
             <p class="chico tenue" style="margin-top:12px">Los cambios se quedan hasta que pulses «volver al ejemplo».</p>`;
        return;
      }
      const r = await ejecutar(cual, codigo, { entradas: [] });
      if (!vivo || cual !== lenguaje) return;
      salida.innerHTML = `<h4>Pantalla</h4><pre class="consola">${esc(r.salida) || '<span class="tenue">(nada: ¿olvidaste mostrar algo?)</span>'}</pre>${r.error ? cajaError(r.error) : ''}`;
      if (r.error?.linea) editor.marcar({ [r.error.linea]: 'mala' });
      if (cual === 'python' && r.error) explicarFallo(salida, { codigo, resultado: r, editor });
    } catch (e) {
      console.error(e);
      salida.innerHTML = `<div class="vacio">${chai('triste')}<p>${esc(e.message || 'No se pudo ejecutar. Revisa tu conexión.')}</p></div>`;
    }
  }

  // ---------- Sala en vivo ----------
  function enviar(mensaje, menos) {
    for (const c of conexiones) if (c !== menos && c.open) c.send(mensaje);
  }
  const estado = () => ({ type: 'code', lang: lenguaje, code: editor.valor });
  function recibir(mensaje, de) {
    if (!mensaje || typeof mensaje !== 'object') return;
    if (mensaje.type === 'code' && LENGUAJES[mensaje.lang] && typeof mensaje.code === 'string' && mensaje.code.length < 100000) {
      reenviando = true;
      if (mensaje.lang !== lenguaje) cambiar(mensaje.lang, false);
      if (editor.valor !== mensaje.code) editor.valor = mensaje.code;
      reenviando = false;
      enviar(mensaje, de);
    } else if (mensaje.type === 'run') {
      // El codigo ajeno no se ejecuta solo: se avisa y decide cada quien.
      aviso('Tu compañero ejecutó el código', 'Pulsa Ejecutar para verlo en tu pantalla.');
    }
  }
  function conectar(c) {
    conexiones.push(c);
    c.on('data', (m) => recibir(m, c));
    c.on('close', () => { conexiones = conexiones.filter((x) => x !== c); pintarSala(); });
    c.on('open', () => { pintarSala(); aviso('Alguien entró en la sala', '', 'ok'); c.send(estado()); });
  }
  let codigoSala = '';
  function pintarSala() {
    if (!codigoSala || !vivo) return;
    $('#sala', el).innerHTML = `<span class="ficha verde">${icono('gente')} Sala ${esc(codigoSala)} · ${conexiones.filter((c) => c.open).length + 1}</span>
      <button type="button" class="boton mini plano" data-copiar>${icono('copiar')} Copiar código</button><button type="button" class="boton mini rojo" data-salir>Salir</button>`;
    $('[data-copiar]', el).onclick = () => copiar(codigoSala);
    $('[data-salir]', el).onclick = () => { par?.destroy(); ctx.ir('#/taller?fuera=' + Date.now()); };
  }
  async function abrirSala(codigo) {
    try {
      const Peer = await traerPeer();
      if (!vivo) return;
      par?.destroy();
      conexiones = [];
      const mio = codigo ? undefined : 'KRM-' + Math.floor(1000 + Math.random() * 9000);
      par = new Peer(mio);
      par.on('error', (e) => aviso('No se pudo conectar', e.type === 'peer-unavailable' ? 'Esa sala no existe o ya se cerró.' : 'Vuelve a intentarlo.', 'error'));
      par.on('open', () => {
        if (codigo) {
          const c = par.connect(codigo);
          conectar(c);
          c.on('open', () => { codigoSala = codigo; pintarSala(); });
        } else {
          codigoSala = mio;
          par.on('connection', conectar);
          pintarSala();
          aviso('Sala abierta', `Comparte el código ${mio}. Solo entra quien lo tenga.`, 'ok');
        }
      });
    } catch (e) { aviso('Sin sala en vivo', e.message, 'error'); }
  }

  // ---------- Editor ----------
  const editor = crearEditor($('#zona', el), {
    valor: borrador(lenguaje), lenguaje: lenguaje === 'web' ? 'html' : lenguaje, alto: 420, etiqueta: 'Código del taller',
    alEjecutar: () => correr(),
    alCambiar: (v) => {
      localStorage.setItem(CLAVE(lenguaje), v);
      if (reenviando || !conexiones.length) return;
      clearTimeout(pausa);
      pausa = setTimeout(() => enviar(estado()), 250);
    }
  });

  function botones() {
    $('#rayos', el).classList.toggle('oculto', lenguaje === 'web');
  }
  function cambiar(nuevo, avisarSala = true) {
    lenguaje = nuevo;
    localStorage.setItem('sc418:taller:ultimo', nuevo);
    $$('[data-l]', el).forEach((x) => x.setAttribute('aria-selected', String(x.dataset.l === nuevo)));
    editor.lenguaje = nuevo === 'web' ? 'html' : nuevo;
    editor.valor = borrador(nuevo);
    botones();
    reposo();
    if (['python', 'ruby', 'js'].includes(nuevo)) preparar(nuevo);
    if (avisarSala) enviar(estado());
  }

  $('.pestanas', el).onclick = (e) => { const b = e.target.closest('[data-l]'); if (b) cambiar(b.dataset.l); };
  $('#correr', el).onclick = () => correr();
  $('#copia', el).onclick = () => copiar(editor.valor);
  $('#limpiar', el).onclick = () => { localStorage.removeItem(CLAVE(lenguaje)); editor.valor = LENGUAJES[lenguaje][1]; base = null; reposo(); enviar(estado()); };
  $('#lupa', el).onclick = () => { sessionStorage.setItem('sc418:llevar', JSON.stringify({ a: 'lupa', lenguaje: lenguaje === 'web' ? 'html' : lenguaje, codigo: editor.valor })); ctx.ir('#/lupa'); };
  $('#rayos', el).onclick = () => {
    if (!admiteRayos(lenguaje, editor.valor)) return aviso('Rayos X necesita un SELECT', 'Escribe una consulta que empiece por SELECT para verla por etapas.');
    sessionStorage.setItem('sc418:llevar', JSON.stringify({ a: 'rayos', lenguaje, codigo: editor.valor }));
    ctx.ir('#/rayos');
  };
  $('#crear', el).onclick = () => abrirSala();
  $('#unirse', el).onclick = () => {
    const c = $('#codigo-sala', el).value.trim().toUpperCase();
    if (!/^KRM-\d{4}$/.test(c)) return aviso('Código no válido', 'Tiene la forma KRM-1234.', 'error');
    abrirSala(c);
  };

  botones();
  reposo();
  if (lenguaje !== 'sql' && lenguaje !== 'web') preparar(lenguaje);
  return () => { vivo = false; clearTimeout(pausa); par?.destroy(); };
}
