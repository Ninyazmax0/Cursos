import { esc, $ } from '../ui.js';
import { paisaje, paralaje } from '../arte/escenas.js';
import { chai } from '../arte/chai.js';
import { icono } from '../arte/iconos.js';
import { sello } from '../arte/sellos.js';
import { urlSegura } from '../arte/marcos.js';
import { CURSOS } from '../dominio/catalogo.js';
import { yo, LOGROS, totalHechos, rango, xp } from '../dominio/juego.js';
import { tarjetaLugar, siguientePaso, enlaceNivel, numeroDelDia, farolillo } from '../componentes/mundo.js';
import { dueloHtml, montarDuelo } from '../componentes/duelo.js';
import desafios from '../../contenido/desafios.js';

const CONSEJOS = [
  'Antes de ejecutar, di en voz alta qué crees que va a pasar. Ahí es donde se aprende.',
  'Si la IA te da 40 líneas, pregúntate qué harían 10. Muchas veces alcanza.',
  'Un error no es un regaño: te dice qué pasó, dónde y por qué.',
  'Prueba siempre tres casos: el normal, el vacío y el que está justo en el borde.',
  'Si no puedes explicar una línea, todavía no es tuya.',
  'Cambia una sola cosa por vez. Si algo se rompe, sabrás qué fue.',
  'Los nombres claros ahorran más tiempo que los comentarios largos.',
  'Soy una tetera. No preparo café, pero sí explico bucles.'
];

const saludo = () => { const h = new Date().getHours(); return h < 6 ? 'Sigues despierto' : h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; };

export async function montar(el, ctx) {
  const u = yo();
  const dia = numeroDelDia();
  const cursos = ['intro', 'web', 'python', 'ruby', 'db'];
  const cursoDia = cursos[dia % cursos.length];
  const retoDia = desafios[cursoDia][dia % desafios[cursoDia].length];
  const hecho = localStorage.getItem('sc418:diario') === `${u.id}:${dia}`;
  const total = totalHechos(u);
  const posibles = CURSOS.reduce((s, c) => s + c.niveles, 0);
  const r = rango(u);
  const ultimos = (u.achievements || []).slice(-4).reverse().map((id) => LOGROS.find((l) => l.id === id)).filter(Boolean);
  const fondo = urlSegura(localStorage.getItem('customBackground'));
  const nombre = String(u.name || '').replace(/\s*\(.*\)$/, '');

  el.innerHTML = `<div class="entra pila-grande">
    <section class="portada">
      ${fondo ? `<img class="portada-foto" src="${esc(fondo)}" alt="" referrerpolicy="no-referrer">` : paisaje('pueblo', { semilla: 418 + (dia % 9), encuadre: innerWidth < 700 ? 'xMaxYMax' : 'xMidYMax' })}
      <div class="portada-texto">
        <p class="portada-saludo">${saludo()}, <strong>${esc(nombre)}</strong></p>
        <h1>${total ? `Llevas ${total} ${total === 1 ? 'linterna encendida' : 'linternas encendidas'}` : 'La ciudad espera su primera linterna'}</h1>
        <div class="fila"><a class="boton farol grande" id="continuar" href="#/cursos">${icono('play')} <span>Continuar</span></a><a class="boton" href="#/lupa">${icono('lupa')} Explícame un código</a></div>
        <p class="chico portada-sub" id="continuar-que">Buscando tu siguiente paso…</p>
      </div>
    </section>

    ${dueloHtml()}

    <section class="dos">
      <div class="hoja pila">
        <div class="titulo-seccion"><h2>Reto de hoy</h2><span class="al-final ficha ${hecho ? 'verde' : 'farol'}">${hecho ? 'Superado' : '+30 monedas'}</span></div>
        <h3>${esc(retoDia.title)}</h3>
        <p>${esc(retoDia.desc)}</p>
        <div><a class="boton ${hecho ? '' : 'principal'}" href="#/desafio/${cursoDia}/${retoDia.level}?diario=1">${icono('diana')} ${hecho ? 'Repetirlo' : 'Aceptar el reto'}</a></div>
      </div>
      <div class="hoja consejo">${chai(['feliz', 'guino', 'contento', 'pensando'][dia % 4])}<div><h3>Chai dice</h3><p>${esc(CONSEJOS[dia % CONSEJOS.length])}</p></div></div>
    </section>

    <section>
      <div class="titulo-seccion"><h2>Tus lugares</h2><a class="al-final" href="#/cursos">Ver el mundo</a></div>
      <div class="rejilla lugares">${CURSOS.map((c) => tarjetaLugar(c, u)).join('')}</div>
    </section>

    <section class="dos">
      <div class="hoja">
        <div class="titulo-seccion"><h2>Tu camino</h2></div>
        <div class="fila sin-salto" style="gap:18px">${farolillo(total ? 'encendida' : 'apagada', 'enorme')}
          <div class="crece pila"><p style="margin:0"><strong>${esc(r.nombre)}</strong> · <span class="mono">${xp(u)} XP</span></p>
          <div class="barra"><i style="width:${Math.round(r.avance * 100)}%"></i></div>
          <p class="chico tenue" style="margin:0">${r.techo ? `Faltan ${r.techo - xp(u)} XP para ser ${esc(r.siguiente)}.` : 'No hay rango más alto.'} ${total} de ${posibles} niveles.</p></div></div>
      </div>
      <div class="hoja">
        <div class="titulo-seccion"><h2>Últimos sellos</h2><a class="al-final" href="#/sellos">Todos</a></div>
        ${ultimos.length ? `<div class="fila">${ultimos.map((l) => `<a class="mini-sello" href="#/sellos" title="${esc(l.desc)}">${sello(l)}<span>${esc(l.name)}</span></a>`).join('')}</div>` : '<p class="tenue">Tu primer sello llega con tu primer nivel.</p>'}
      </div>
    </section>
  </div>`;

  const soltarPortada = paralaje($('.portada', el));
  ctx.montarYa();
  const apagarDuelo = montarDuelo(el);

  siguientePaso(u).then((p) => {
    if (!el.isConnected) return;
    const a = $('#continuar', el), que = $('#continuar-que', el);
    if (!p) { que.textContent = 'Terminaste todos los niveles. La ciudad entera está encendida.'; return; }
    a.href = enlaceNivel(p.nivel);
    a.querySelector('span').textContent = total ? 'Continuar' : 'Empezar';
    que.textContent = `${p.curso.corto} · ${p.nivel.titulo}`;
  }).catch((e) => { console.warn(e); $('#continuar-que', el).textContent = ''; });

  return () => { soltarPortada?.(); apagarDuelo(); };
}
