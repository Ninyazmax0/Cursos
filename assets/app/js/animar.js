// La academia en movimiento: lo que aparece entra, las barras se llenan, las cifras suben
// y acertar o terminar se celebra. Usa la API de animaciones: no deja estilos puestos.
import { quieto } from './movimiento.js';

const BLOQUES = '.cabecera, .portada, .duelo, .titulo-seccion, .hoja, .rejilla > *, .cifras > *, .estaciones > *, .entra > *, ' +
  '.pestanas, .leccion-cabeza, .leccion-pie, .nodo, .cuento, .hito, .fundador, .podio > *, .peana, .opciones > *, .ordenar > li, ' +
  '.nota, .pedido, .final > *';
// Esto se repinta a cada rato o ya tiene su propia entrada.
const FUERA = '[data-esqueleto], .velo, .avisos, .buzon-lista, .buzon-hilo, .codigo';

const SUAVE = 'cubic-bezier(.18, .9, .28, 1.25)';
const COMO = [
  ['.nodo', [{ opacity: 0, scale: '.3' }, { opacity: 1, scale: '1' }]],
  ['.rejilla > *, .cifras > *, .estaciones > *, .podio > *', [{ opacity: 0, scale: '.8', translate: '0 30px', rotate: '-2.5deg' }, { opacity: 1, scale: '1', translate: '0 0', rotate: '0deg' }]],
  ['.opciones > *, .ordenar > li, .titulo-seccion', [{ opacity: 0, translate: '-36px 0' }, { opacity: 1, translate: '0 0' }]],
  ['*', [{ opacity: 0, translate: '0 34px', scale: '.97' }, { opacity: 1, translate: '0 0', scale: '1' }]]
];

/** Sube un número de `de` a `a` dentro de un nodo de texto. */
function subir(texto, de, a, retraso = 0) {
  const inicio = performance.now() + retraso;
  texto.nodeValue = String(de);
  const paso = (t) => {
    const f = Math.min(1, Math.max(0, (t - inicio) / 900));
    texto.nodeValue = String(Math.round(de + (a - de) * (1 - (1 - f) ** 3)));
    if (f < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

function entrar(el, retraso) {
  el.classList.remove('por-entrar');
  const [, pasos] = COMO.find(([s]) => el.matches(s));
  el.animate(pasos, { duration: 620, delay: retraso, easing: SUAVE, fill: 'backwards' });
  el.querySelectorAll('.barra > i').forEach((i) => {
    if (i.style.width) i.animate([{ width: '0%' }, { width: i.style.width }], { duration: 1100, delay: retraso + 250, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' });
  });
  el.querySelectorAll('dd').forEach((dd) => {
    const t = dd.firstChild;
    const fin = t?.nodeType === 3 ? Number(t.nodeValue) : NaN;
    if (el.closest('.cifras') && Number.isInteger(fin) && fin > 0) subir(t, 0, fin, retraso);
  });
}

/** Hace entrar cada bloque que aparezca dentro de `raiz`, cuando se vaya a ver. */
export function animarEscena(raiz) {
  if (quieto() || !raiz || !('IntersectionObserver' in window)) return;
  const cola = new IntersectionObserver((entradas) => {
    let k = 0;
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      cola.unobserve(e.target);
      entrar(e.target, Math.min(k++, 12) * 65);
    }
  });
  // Los paisajes fuera de la pantalla se detienen.
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.target.classList.toggle('dormida', !e.isIntersecting);
  });
  const preparar = (nodo) => {
    for (const p of [...(nodo.matches('.escena-arte') ? [nodo] : []), ...nodo.querySelectorAll('.escena-arte')]) vigia.observe(p);
    if (nodo.closest(FUERA)) return;
    for (const el of [...(nodo.matches(BLOQUES) ? [nodo] : []), ...nodo.querySelectorAll(BLOQUES)]) {
      if (el.closest(FUERA)) continue;
      el.classList.add('por-entrar');
      cola.observe(el);
    }
  };
  // Las cajas de resultado celebran o se sacuden solas, salgan de donde salgan.
  const juzgar = (nodo) => {
    for (const nota of [...(nodo.matches('.nota') ? [nodo] : []), ...nodo.querySelectorAll('.nota')]) {
      if (nota.matches('.bien')) setTimeout(() => destello(nota, 18), 260);
      else if (nota.matches('.ojo') && nota.closest('.resultado, .final, [aria-live]')) temblor(nota.parentElement);
    }
  };
  new MutationObserver((cambios) => {
    for (const c of cambios) {
      for (const n of c.addedNodes) {
        if (n.nodeType !== 1 || !n.isConnected) continue;
        preparar(n);
        if (c.target !== raiz) juzgar(n); // una pantalla recién abierta no celebra nada
      }
    }
  }).observe(raiz, { childList: true, subtree: true });
}

// ---------- Celebraciones ----------
const COLORES = ['#ff9e64', '#7aa2f7', '#9ece6a', '#ff8fb4', '#e0af68', '#bb9af7'];
const suelto = (clase, estilo) => {
  const e = document.createElement('i');
  e.className = clase;
  e.setAttribute('aria-hidden', 'true');
  e.style.cssText = estilo;
  document.body.appendChild(e);
  return e;
};
const alAcabar = (el, animacion) => { animacion.onfinish = () => el.remove(); };

/** Chispas y pétalos que saltan desde un elemento. */
export function destello(origen, cuantas = 18) {
  if (quieto() || !origen?.getBoundingClientRect) return;
  const r = origen.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < cuantas; i++) {
    const p = suelto(`chispa-fiesta ${['petalo', 'estrella', ''][i % 3]}`, `left:${x}px;top:${y}px;background:${COLORES[i % COLORES.length]}`);
    const ang = (i / cuantas) * Math.PI * 2 + Math.random() * 0.6, lejos = 60 + Math.random() * 100;
    const dx = Math.cos(ang) * lejos, dy = Math.sin(ang) * lejos;
    alAcabar(p, p.animate([
      { translate: '0 0', scale: '.3', opacity: 1 },
      { translate: `${dx}px ${dy}px`, scale: '1.15', opacity: 1, offset: 0.55 },
      { translate: `${dx * 1.25}px ${dy + 80}px`, scale: '.4', rotate: `${Math.random() * 540 - 270}deg`, opacity: 0 }
    ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15, .7, .4, 1)' }));
  }
}

/** Linternas que suben por toda la pantalla: se encendió un nivel. */
export function fiesta(origen) {
  if (quieto()) return;
  for (let i = 0; i < 16; i++) {
    const f = suelto('farol-fiesta', `left:${3 + Math.random() * 92}vw;scale:${0.6 + Math.random() * 0.8}`);
    alAcabar(f, f.animate([
      { translate: '0 0', opacity: 0, rotate: '-6deg' },
      { opacity: 1, offset: 0.12 },
      { translate: `${Math.random() * 120 - 60}px -115vh`, opacity: 0.85, rotate: '6deg' }
    ], { duration: 2800 + Math.random() * 1800, delay: Math.random() * 800, easing: 'cubic-bezier(.4, .1, .7, .9)', fill: 'backwards' }));
  }
  destello(origen || document.body, 36);
}

export function temblor(el) {
  if (quieto() || !el) return;
  el.animate([{ translate: '0' }, { translate: '-9px' }, { translate: '8px' }, { translate: '-5px' }, { translate: '0' }], { duration: 380 });
}

/** El aro que se abre donde pulsas. */
export function ondas() {
  document.addEventListener('pointerdown', (e) => {
    if (quieto() || !e.target.closest?.('.boton, .opcion, .paso, [role="tab"], .codigo button.ln, .caseta, .lugar, .puesto, .juego')) return;
    const o = suelto('onda-toque', `left:${e.clientX}px;top:${e.clientY}px`);
    alAcabar(o, o.animate([{ scale: '0', opacity: 0.7 }, { scale: '1', opacity: 0 }], { duration: 560, easing: 'ease-out' }));
  }, { passive: true });
}

/** Pétalos que caen y, de noche, luciérnagas. Van por encima sin estorbar los clics. */
export function ambiente() {
  if (quieto() || document.querySelector('.ambiente')) return;
  const caja = document.createElement('div');
  caja.className = 'ambiente';
  caja.setAttribute('aria-hidden', 'true');
  caja.innerHTML = Array.from({ length: 16 }, (_, i) =>
    `<i class="${i % 2 ? 'luz' : 'flor'}" style="--x:${(i * 61 + 7) % 100}vw;--y:${(i * 37 + 11) % 88}vh;--t:${12 + ((i * 7) % 13)}s;--r:-${(i * 5.3) % 19}s;--s:${0.75 + ((i * 3) % 7) / 10}"></i>`).join('');
  document.body.appendChild(caja);
}

let midiendo = false;
/** Si el equipo no da abasto, se apaga lo que se mueve sin parar; entradas y celebraciones se quedan. */
export function vigilarFluidez() {
  const raiz = document.documentElement;
  if (quieto() || midiendo || raiz.dataset.ligero) return;
  midiendo = true;
  setTimeout(() => {
    let cuadros = 0;
    const inicio = performance.now();
    const contar = (t) => {
      if (document.hidden) { midiendo = false; return; } // en segundo plano la cuenta no vale
      cuadros++;
      if (t - inicio < 2000) return requestAnimationFrame(contar);
      midiendo = false;
      if (cuadros / (t - inicio) * 1000 < 27) raiz.dataset.ligero = '1';
    };
    requestAnimationFrame(contar);
  }, 2500);
}

/** El número de la cinta sube y deja ver cuánto ganaste. */
export function ganar(ficha, antes, ahora) {
  if (quieto() || !ficha || !(ahora > antes)) return;
  const texto = ficha.lastChild;
  if (texto?.nodeType === 3) subir(texto, antes, ahora);
  ficha.animate([{ scale: '1' }, { scale: '1.28' }, { scale: '1' }], { duration: 600, easing: SUAVE });
  const r = ficha.getBoundingClientRect();
  const s = suelto('suma-flotante', `left:${r.left + r.width / 2}px;top:${r.bottom}px`);
  s.textContent = `+${ahora - antes}`;
  alAcabar(s, s.animate([{ translate: '-50% 0', opacity: 0 }, { opacity: 1, offset: 0.2 }, { translate: '-50% 46px', opacity: 0 }], { duration: 1500, easing: 'ease-out' }));
  destello(ficha, 10);
}
