// Lumen, la companera del curso de Python: su retrato cambia segun lo que estes haciendo.
const POSES = {
  habla: 'lumen', explica: 'lumen-explica', presenta: 'lumen-presenta', neutral: 'lumen-neutral',
  duda: 'lumen-duda', corazones: 'lumen-corazones', victoria: 'lumen-victoria', nerviosa: 'lumen-nerviosa'
};

const MOMENTOS = {
  saludo: ['habla', '¡Hola! Soy Lumen. Vamos paso a paso y sin prisas: aquí importa que entiendas, no que corras.'],
  aprende: ['explica', 'Lee con calma. Si un ejemplo no te queda claro, pásalo por Rayos X y míralo moverse línea por línea.'],
  adivina: ['duda', 'Antes de ejecutar nada, dime qué crees que va a salir. Equivocarte aquí también enseña.'],
  ordena: ['presenta', 'Las líneas están revueltas. Piensa qué tiene que existir antes de poder usarlo.'],
  caza: ['nerviosa', 'Esto lo escribió una IA y suena muy segura... pero una línea no hace lo que promete. Encuéntrala.'],
  hazlo: ['habla', 'Te toca. Escribe, ejecuta, rómpelo y arréglalo: así es como de verdad se aprende.'],
  quiz: ['neutral', 'Última parada. Responde con lo que entendiste, no con lo que te suene de memoria.'],
  toca: ['explica', 'Cambia algo y mira qué pasa. Romperlo no cuesta nada: «Como estaba» lo devuelve.'],
  logro: ['victoria', '¡Eso es! Ya puedes explicarlo, y eso vale mucho más que copiarlo.'],
  encendido: ['corazones', '¡Linterna encendida! De verdad, qué orgullo.'],
  casi: ['duda', 'Casi. Mira las que fallaste: cada una te dice por qué. Volver a intentarlo no quita nada.']
};

// Ventana redonda con marco dorado, ramitas de cerezo y destellos.
function marco() {
  const flor = (x, y, r) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((g) => `<path d="M0 0C${-r} ${-r * 0.4} ${-r * 0.8} ${-r * 1.4} ${-r * 0.22} ${-r * 1.3}L0 ${-r}L${r * 0.22} ${-r * 1.3}C${r * 0.8} ${-r * 1.4} ${r} ${-r * 0.4} 0 0Z" fill="#ffc4dd" stroke="#a8366a" stroke-width="1" transform="rotate(${g})"/>`).join('')}<circle r="${r * 0.28}" fill="#ffd86b"/></g>`;
  let muescas = '';
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    muescas += `<circle cx="${(100 + Math.cos(a) * 87).toFixed(1)}" cy="${(100 + Math.sin(a) * 87).toFixed(1)}" r="1.7"/>`;
  }
  return `<svg class="lumen-aro" viewBox="0 0 200 200" aria-hidden="true">
    <defs><linearGradient id="lumen-oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2bd"/><stop offset=".35" stop-color="#f0bc4e"/><stop offset=".62" stop-color="#a86d18"/><stop offset=".85" stop-color="#f0bc4e"/><stop offset="1" stop-color="#fff2bd"/></linearGradient></defs>
    <circle cx="100" cy="100" r="87" fill="none" stroke="url(#lumen-oro)" stroke-width="10"/>
    <circle cx="100" cy="100" r="93" fill="none" stroke="#231a3d" stroke-width="2.500"/><circle cx="100" cy="100" r="81.500" fill="none" stroke="#231a3d" stroke-width="2.500"/>
    <g fill="#5a3a0c">${muescas}</g>
    <path d="M14 140C30 168 52 182 84 190M24 156c-2 10-8 16-16 18M46 174c4 10 2 16-4 22" fill="none" stroke="#4a2740" stroke-width="4" stroke-linecap="round"/>
    ${flor(20, 146, 11)}${flor(40, 171, 9)}${flor(68, 187, 7.500)}${flor(10, 170, 6)}
    <path d="M186 58c-8-24-26-40-50-48" fill="none" stroke="#4a2740" stroke-width="3.500" stroke-linecap="round"/>
    ${flor(183, 48, 9)}${flor(166, 26, 7)}${flor(142, 12, 5.500)}
    <path d="M30 34q2 8 10 10q-8 2-10 10q-2-8-10-10q8-2 10-10zM178 150q1.500 6 7.500 7.500q-6 1.500-7.500 7.500q-1.500-6-7.500-7.500q6-1.500 7.500-7.500z" fill="#fff2bd"/>
  </svg>`;
}

/** Crea el panel de Lumen dentro de `el` y devuelve como hacerla hablar. */
export function lumen(el, inicial = 'saludo') {
  el.innerHTML = `<aside class="lumen" aria-label="Lumen, tu compañera de Python">
    <figure class="lumen-ventana"><span class="lumen-cara"><img alt="" width="200" height="200"></span>${marco()}</figure>
    <div class="lumen-globo"><strong>Lumen</strong><p role="status"></p></div></aside>`;
  const img = el.querySelector('img'), texto = el.querySelector('p'), caja = el.querySelector('.lumen');
  const decir = (momento, propia) => {
    const [pose, frase] = MOMENTOS[momento] || MOMENTOS.saludo;
    img.src = `assets/img/curso/${POSES[pose]}.png`;
    texto.textContent = propia || frase;
    caja.classList.remove('habla');
    void caja.offsetWidth;
    caja.classList.add('habla');
  };
  img.onerror = () => { caja.querySelector('.lumen-ventana').hidden = true; };
  decir(inicial);
  return { decir };
}
