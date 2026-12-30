// Arranque y rutas de la app. Cada vista es un modulo que se carga cuando se visita.
import { esc, $, $$, aviso, cerrarVentanas, ventana } from './ui.js';
import { icono } from './arte/iconos.js';
import { marcaAcademia } from './arte/sellos.js';
import { retrato } from './arte/marcos.js';
import { chai } from './arte/chai.js';
import { esqueleto } from './componentes/esqueleto.js';
import { datos, esDemo } from './datos/index.js';
import { iniciarSesion, yo, alCambiar, tocarRacha, contarVisita, otorgar, revisarLogros } from './dominio/juego.js';
import { quieto, alternar, frenadoPorElSistema } from './movimiento.js';
import { animarEscena, ondas, ambiente, ganar, vigilarFluidez } from './animar.js';

// ruta -> [modulo, seccion del menu, titulo]
const RUTAS = {
  '': ['inicio', 'inicio', 'Inicio'],
  cursos: ['cursos', 'cursos', 'El mundo'],
  curso: ['curso', 'cursos', 'Curso'],
  leccion: ['leccion', 'cursos', 'Lección'],
  rayos: ['rayos', 'rayos', 'Rayos X'],
  lupa: ['lupa', 'lupa', 'La Lupa'],
  taller: ['taller', 'taller', 'Taller'],
  arcade: ['arcade', 'arcade', 'Arcade'],
  desafio: ['desafio', 'arcade', 'Desafío'],
  gente: ['gente', 'gente', 'Gente'],
  farol: ['farol', 'gente', 'El Farol Mayor'],
  chat: ['chat', 'gente', 'Mensajes'],
  perfil: ['perfil', 'perfil', 'Perfil'],
  sellos: ['sellos', 'perfil', 'Sellos'],
  bazar: ['bazar', 'perfil', 'Bazar'],
  historia: ['historia', 'historia', 'La historia'],
  maestro: ['maestro', '', 'Sala del maestro']
};

const MENU = [
  ['inicio', '#/', 'casa', 'Inicio'],
  ['cursos', '#/cursos', 'mapa', 'Cursos'],
  ['rayos', '#/rayos', 'rayo', 'Rayos X'],
  ['lupa', '#/lupa', 'lupa', 'La Lupa'],
  ['taller', '#/taller', 'terminal', 'Taller'],
  ['arcade', '#/arcade', 'mando', 'Arcade'],
  ['gente', '#/gente', 'gente', 'Gente']
];
const MENU_MOVIL = ['inicio', 'cursos', 'rayos', 'arcade'];
// Salas que usan todo el ancho: su silueta tiene que medir lo mismo que ellas.
const ANCHAS = new Set(['taller', 'chat', 'historia']);
// En modo de prueba, ?lento finge una red lenta para poder mirar los esqueletos.
const DEMORA = esDemo && new URLSearchParams(location.search).has('lento') ? 2200 : 0;
const demorar = () => (DEMORA ? new Promise((ok) => setTimeout(ok, DEMORA)) : null);

let limpiar = null;
let turno = 0;
let sinLeer = 0;

export const ir = (destino) => { location.hash = destino; };

function leerRuta() {
  const [camino, consulta = ''] = location.hash.replace(/^#\/?/, '').split('?');
  const partes = camino.split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  return { nombre: partes[0] || '', args: partes.slice(1), consulta: new URLSearchParams(consulta) };
}

const enlaceMenu = ([clave, href, ico, texto], actual, clase) =>
  `<a class="${clase}" href="${href}" ${clave === actual ? 'aria-current="page"' : ''}>${icono(ico)}<span>${texto}</span>${clave === 'gente' && sinLeer ? `<i class="globo">${sinLeer}</i>` : ''}</a>`;

function pintarMenu(actual) {
  const u = yo();
  $('#riel').innerHTML = `<a class="riel-marca" href="#/" aria-label="Inicio">${marcaAcademia()}</a>
    ${MENU.map((m) => enlaceMenu(m, actual, 'paso')).join('')}
    <div class="riel-fin">
      ${enlaceMenu(['historia', '#/historia', 'libro', 'Historia'], actual, 'paso')}
      <a class="paso" href="#/perfil" ${actual === 'perfil' ? 'aria-current="page"' : ''}>${retrato(u, 34)}<span>Perfil</span></a>
    </div>`;
  $('#barra').innerHTML = MENU.filter((m) => MENU_MOVIL.includes(m[0])).map((m) => enlaceMenu(m, actual, '')).join('') +
    `<button type="button" id="mas" ${MENU_MOVIL.includes(actual) ? '' : 'aria-current="page"'}>${icono('menu')}<span>Más</span></button>`;
  $('#mas').onclick = () => {
    const extras = [...MENU.filter((m) => !MENU_MOVIL.includes(m[0])), ['perfil', '#/perfil', 'perfil', 'Mi perfil'], ['perfil', '#/sellos', 'certificado', 'Sellos'], ['perfil', '#/bazar', 'tienda', 'Bazar'], ['gente', '#/farol', 'trofeo', 'Ranking'], ['gente', '#/chat', 'mensaje', 'Mensajes'], ['historia', '#/historia', 'libro', 'Historia']];
    const v = ventana('Ir a', `<div class="rejilla chica">${extras.map(([, h, i, t]) => `<a class="boton" href="${h}">${icono(i)} ${t}</a>`).join('')}<button type="button" class="boton" data-salir>${icono('salir')} Cerrar sesión</button></div>`);
    v.cuerpo.addEventListener('click', (e) => { if (e.target.closest('[data-salir]')) salir(); else if (e.target.closest('a')) v.cerrar(); });
  };
}

let monedasVistas = null;

function pintarCinta(titulo) {
  const u = yo();
  $('#cinta').innerHTML = `<p class="cinta-titulo">${esc(titulo)}</p>
    ${esDemo ? '<span class="ficha farol" title="Nada se guarda en la nube"><span><span class="solo-grande">Modo de </span>Prueba</span></span>' : ''}
    <div class="cinta-fin">
      <a class="ficha farol" href="#/perfil" title="Días seguidos">${icono('fuego')} ${u.streak || 1}</a>
      <a class="ficha oro" href="#/bazar" title="Monedas">${icono('moneda')} ${u.coins || 0}</a>
      <button type="button" class="boton plano icono mini" id="movimiento" aria-label="${quieto() ? 'Encender las animaciones' : 'Pausar las animaciones'}" title="${quieto() ? 'Encender las animaciones' : 'Pausar las animaciones'}">${icono(quieto() ? 'play' : 'pausa')}</button>
      <button type="button" class="boton plano icono mini" id="tema" aria-label="Cambiar entre día y noche">${icono(document.documentElement.dataset.tema === 'dia' ? 'luna' : 'sol')}</button>
      <a class="boton plano icono mini solo-grande" href="#/chat" aria-label="Mensajes">${icono('mensaje')}</a>
      <button type="button" class="boton plano icono mini solo-grande" id="salir" aria-label="Cerrar sesión">${icono('salir')}</button>
    </div>`;
  $('#tema').onclick = () => {
    const dia = document.documentElement.dataset.tema !== 'dia';
    if (dia) document.documentElement.dataset.tema = 'dia'; else delete document.documentElement.dataset.tema;
    localStorage.setItem('theme', dia ? 'light' : 'dark');
    pintarCinta(actualTitulo || titulo);
  };
  $('#salir').onclick = salir;
  $('#movimiento').onclick = alternar;
  const monedas = u.coins || 0;
  if (monedasVistas !== null) ganar($('.cinta .ficha.oro'), monedasVistas, monedas);
  monedasVistas = monedas;
}

async function salir() {
  const d = await datos();
  await d.latido(yo().id, false);
  await d.cerrarSesion();
  location.href = 'index.html';
}

let actualMenu = 'inicio', actualTitulo = 'Inicio';

async function navegar() {
  const ruta = leerRuta();
  const [modulo, menu, titulo] = RUTAS[ruta.nombre] || ['perdido', '', 'Te perdiste'];
  const mi = ++turno;
  cerrarVentanas();
  try { limpiar?.(); } catch (e) { console.warn(e); }
  limpiar = null;
  actualMenu = menu;
  actualTitulo = titulo;
  document.body.dataset.sala = modulo;
  pintarMenu(menu);
  pintarCinta(titulo);

  const vista = $('#vista');
  vista.className = ANCHAS.has(modulo) ? 'vista ancha' : 'vista';
  vista.setAttribute('aria-busy', 'true');
  // Al arrancar, arranque.js ya dejo puesta la silueta: repetirla la haria parpadear.
  if (vista.firstElementChild?.dataset.esqueleto !== modulo) vista.innerHTML = esqueleto(modulo, ruta.args);

  const nueva = document.createElement('div');
  nueva.className = 'pantalla';
  try {
    const m = await import(`./vistas/${modulo}.js`);
    await demorar();
    if (mi !== turno) return;
    const salida = await m.montar(nueva, {
      args: ruta.args, consulta: ruta.consulta, ir,
      titulo: (t) => { actualTitulo = t; document.title = `${t} · Status Code 418`; const e = $('.cinta-titulo'); if (e) e.textContent = t; },
      ancho: () => vista.classList.add('ancha'),
      vigente: () => mi === turno,
      montarYa: () => { if (mi === turno) { vista.replaceChildren(nueva); vista.removeAttribute('aria-busy'); } }
    });
    if (mi !== turno) { salida?.(); return; }
    limpiar = salida || null;
    if (!nueva.isConnected) vista.replaceChildren(nueva);
    vista.removeAttribute('aria-busy');
  } catch (e) {
    console.error(e);
    if (mi !== turno) return;
    vista.removeAttribute('aria-busy');
    vista.innerHTML = `<div class="vacio">${chai('triste')}<h2>Algo se rompió al abrir esta sala</h2><p>${esc(e.message || 'Error desconocido')}</p><div class="fila"><button type="button" class="boton principal" id="reintentar">Reintentar</button><a class="boton" href="#/">Ir al inicio</a></div></div>`;
    $('#reintentar').onclick = () => navegar();
    return;
  }
  document.title = `${actualTitulo} · Status Code 418`;
  window.scrollTo(0, 0);
  contarVisita(ruta.nombre || 'inicio');
  vigilarFluidez();
}

// ---------- Secretos del reino ----------
function secretos() {
  const clave = 'wasdabab';
  let cola = '';
  document.addEventListener('keydown', async (e) => {
    if (e.target.closest('input, textarea, [contenteditable="true"]') || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    cola = (cola + e.key.toLowerCase()).slice(-16);
    if (cola.endsWith(clave)) {
      cola = '';
      if (await otorgar('secret_nature')) aviso('El bosque despierta', 'Se abrió un marco oculto en tu inventario.', 'premio');
    } else if (cola.endsWith('zafkiel')) {
      cola = '';
      if (await otorgar('marriage_contract')) aviso('El tiempo se detiene', 'Un juramento de manecillas entra en tu inventario.', 'premio');
      localStorage.setItem('customBackground', 'https://i.pinimg.com/originals/3f/1f/27/3f1f274a2cc46f1cb6dc948b89410ea8.gif');
    }
  });
}

async function vigilarChats() {
  const d = await datos();
  d.observarChats(yo().id, (chats) => {
    const nuevos = chats.reduce((n, c) => n + (c.sinLeer || (c.lastSenderId && c.lastSenderId !== yo().id && esNuevo(c) ? 1 : 0)), 0);
    if (nuevos !== sinLeer) { sinLeer = nuevos; pintarMenu(actualMenu); }
  });
}

function esNuevo(chat) {
  const visto = Number(localStorage.getItem(`chatVisto:${chat.id}`) || 0);
  const t = chat.lastMessageTime?.toMillis ? chat.lastMessageTime.toMillis() : Date.parse(chat.lastMessageTime || 0);
  return t > visto;
}

// Vienes del login: las puertas cerradas se abren sobre la app.
function abrirPuertas() {
  const raiz = document.documentElement;
  if (!raiz.dataset.puertas) return;
  raiz.dataset.puertas = 'abrir';
  setTimeout(() => delete raiz.dataset.puertas, 1100);
}

function avisarSiQuieto() {
  if (!frenadoPorElSistema() || sessionStorage.getItem('sc418:aviso-movimiento')) return;
  sessionStorage.setItem('sc418:aviso-movimiento', '1');
  aviso('Tu equipo tiene las animaciones apagadas', 'Toca aquí para encenderlas en la academia.', 'accion').addEventListener('click', alternar);
}

async function arrancar() {
  let usuario = null;
  try { usuario = await iniciarSesion(); } catch (e) { console.error(e); }
  if (!usuario) { location.replace('index.html'); return; }
  alCambiar(() => { pintarMenu(actualMenu); pintarCinta(actualTitulo); });
  window.addEventListener('hashchange', navegar);
  // El enlace para saltar al contenido no debe cambiar de ruta.
  $('.salto').addEventListener('click', (e) => { e.preventDefault(); $('#vista').focus(); });
  secretos();
  animarEscena($('#vista'));
  ondas();
  ambiente();
  await navegar();
  abrirPuertas();
  avisarSiQuieto();

  await tocarRacha();
  await revisarLogros();
  vigilarChats().catch((e) => console.warn(e));
  const d = await datos();
  d.latido(usuario.id, true);
  setInterval(() => { if (!document.hidden) d.latido(usuario.id, true); }, 120000);
  window.addEventListener('pagehide', () => { d.latido(usuario.id, false); });
}

arrancar();
