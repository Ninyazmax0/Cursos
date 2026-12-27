// La historia: primero la leyenda del reino (ficcion) y despues la bitacora real del proyecto.
import { esc, $, $$ } from '../ui.js';
import { paisaje, paralaje } from '../arte/escenas.js';
import { chai } from '../arte/chai.js';
import { retrato } from '../arte/marcos.js';
import { datos } from '../datos/index.js';
import { farolillo } from '../componentes/mundo.js';

const LEYENDA = [
  { titulo: 'La ciudad encendida', escena: 'pueblo', semilla: 5, texto: ['Hubo una ciudad de cuatrocientas dieciocho linternas. Cada una ardía por algo que alguien entendía de verdad: cómo sostener un puente, cómo ordenar un archivo, cómo hacer que una campana sonara a su hora.', 'Nadie las encendía con prisa. Para prender una había que poder explicar, con palabras propias, por qué funcionaba aquello que uno había construido.'] },
  { titulo: 'El Espejo que respondía todo', escena: 'ia', semilla: 9, texto: ['Un día llegó el Espejo. Contestaba cualquier pregunta antes de que terminaran de hacerla, y siempre en el mismo tono: seguro, amable, ordenado. A veces acertaba. A veces inventaba. Sonaba igual en los dos casos.', 'La gente empezó a copiar sus respuestas en las paredes sin leerlas. Los puentes se levantaban más rápido que nunca.'] },
  { titulo: 'La noche de las linternas apagadas', escena: 'historia', semilla: 21, texto: ['Cuando algo se rompió, nadie supo decir dónde. Preguntaron al Espejo y el Espejo respondió, como siempre, con total seguridad. Pegaron el arreglo sin mirarlo. Se rompió otra cosa.', 'Una por una, las linternas se fueron apagando. No por maldad de nadie: porque ya no quedaba quien supiera qué había dentro de las cosas.'] },
  { titulo: 'La tetera que dijo que no', escena: 'python', semilla: 14, texto: ['En una casa de té, alguien pidió café a una tetera vieja. La tetera contestó con el código 418: «soy una tetera». No fingió poder. No inventó un café.', 'La ciudad tardó en entender la lección: saber lo que uno es, y lo que no, es el principio de entender cualquier cosa. A la tetera la llamaron Chai.'] },
  { titulo: 'Volver a encender', escena: 'intro', semilla: 33, texto: ['Chai no rompió el Espejo. El Espejo es útil para quien lo mira con atención. Enseñó otra cosa: a leer antes de pegar, a adivinar antes de ejecutar, a probar los bordes, a preguntar «¿y por qué?».', 'Desde entonces, en esta academia, cada linterna que enciendes es algo que ya puedes explicar. Quedan muchas apagadas. Ahí entras tú.'] }
];

const BITACORA = [
  ['7 de agosto de 2025', 'Solo era una «Academia»', 'Todo empezó con un archivo index.html y una idea simple: una página para aprender programación. Sin nombre elegante ni grandes planes. Luces azules, tema oscuro y todo escrito a mano en el HTML, como en 1999.', '«No sabía que esto era solo el primer borrador de algo mucho más grande. Un borrón con suerte.»'],
  ['30 de agosto de 2025', 'Era basura. Punto.', 'Tres semanas mirando esa página bastaron: el diseño era feo, la lógica un nudo de condiciones y cada cosa nueva lo tumbaba todo. La decisión fue borrar y empezar de nuevo, sin mirar atrás.'],
  ['4 de septiembre de 2025', 'Nace Code Lingua', 'Cinco días después, otra vez desde cero: Tailwind, fondos animados y una estructura que dejaba respirar. El nombre sonaba profesional. Después apareció que había como 47 páginas llamadas igual.'],
  ['Mediados de septiembre de 2025', 'Amelia al rescate', 'Con un menú básico, cuatro cursos a medias y ojeras visibles desde el espacio, hacía falta ayuda con el backend. Amelia vio el caos y le gustó. Llegó con 70% de backend y 30% de frontend: el complemento perfecto.'],
  ['Finales de septiembre de 2025', 'Status Code 418', '«Code Lingua es demasiado genérico», dijo Amelia. Propuso el error HTTP 418, «I\'m a teapot», una broma del 1 de abril de 1998 que se quedó para siempre. Una academia con personalidad.'],
  ['Octubre de 2025', 'A la nube', 'El progreso vivía en cada navegador y se perdía con cualquier cambio. Amelia tomó el backend: Firestore, nueva estructura de datos y cuentas que sobreviven entre sesiones.'],
  ['Noviembre de 2025', 'Todo en vivo', 'Sincronización en tiempo real: completar un nivel en una ventana movía la tabla en la otra, sin recargar. Llegaron la clasificación, los logros y la sala de trofeos.'],
  ['Finales de noviembre de 2025', 'Cuando todo dejó de funcionar', 'Tras la migración, el mapa no aparecía y los perfiles no cargaban. Horas de revisión y café. Amelia encontró una función que nunca se ejecutaba. A la una de la mañana todo volvió.'],
  ['Enero de 2026', 'El rubí que faltaba', 'Python y Web ya no bastaban. Llegó Ruby, y detrás Bases de datos, el curso de introducción y un Web reconstruido.'],
  ['Febrero de 2026', 'Vanidad 101', 'Auras, fondos y efectos para que cada persona fuera irrepetible. «Los cosméticos no dan poderes.» «No, dan estatus. Y el estatus es poder.»'],
  ['Abril de 2026', 'La academia se completa', 'Ocho meses desde aquel primer index.html. Ya no era un proyecto: era un lugar donde aprender, con chat, tienda, retos, monedas y gente.'],
  ['Abril de 2026', 'El campo de batalla', 'Aprender sin practicar es leer libros de karate sin pelear. Nació el Hub de Desafíos: rompecabezas, cazadores de errores y predecir la salida.'],
  ['Ahora', 'La ciudad de las linternas', 'La academia se rehízo alrededor de una idea: que quien use una IA sepa lo que está haciendo. Rayos X para ver el código moverse, La Lupa para explicar lo ajeno y un curso entero sobre cómo no creerse todo.']
];

const FUNDADORES = [
  { id: 'steven', name: 'Steven', aura: 'aura-founder-steven', rol: 'El desarrollador', texto: 'Diseño, experiencia y todo lo que se ve. Cuando no está acomodando píxeles, piensa en cómo acomodar más píxeles.' },
  { id: 'amelia', name: 'Amelia', aura: 'aura-founder-amelia', rol: 'La arquitecta', texto: 'Infraestructura, lógica y tiempo real. Cuando el código falla, es quien encuentra el porqué.' }
];

export async function montar(el, ctx) {
  ctx.ancho();
  el.innerHTML = `<div class="relato">
    <section class="relato-portada">
      ${paisaje('historia', { semilla: 418, petalosN: 26, luna: [800, 130] })}
      <div class="relato-titulo">${farolillo('encendida', 'enorme')}<h1>Las 418 linternas</h1><p>La leyenda del reino, y la historia real de quienes lo construyeron.</p>
        <div class="fila" style="justify-content:center"><button type="button" class="boton farol" data-ir="leyenda">La leyenda</button><button type="button" class="boton" data-ir="bitacora">Lo que pasó de verdad</button></div></div>
    </section>

    <div id="leyenda" class="leyenda">
      ${LEYENDA.map((c, i) => `<section class="estampa-cuento ${i % 2 ? 'al-reves' : ''}">
        <figure>${paisaje(c.escena, { semilla: c.semilla, luna: [i % 2 ? 1230 : 320, 160], quieta: true, recorte: 820 })}</figure>
        <div class="cuento"><p class="cuento-numero">${['Primera', 'Segunda', 'Tercera', 'Cuarta', 'Quinta'][i]} linterna</p><h2>${esc(c.titulo)}</h2>${c.texto.map((t) => `<p>${esc(t)}</p>`).join('')}${i === 3 ? chai('guino', { clase: 'cuento-chai' }) : ''}</div>
      </section>`).join('')}
    </div>

    <section id="bitacora" class="cronica">
      <h2>Lo que pasó de verdad</h2>
      <p class="tenue centrado">La bitácora de dos personas y una academia.</p>
      <ol class="hilo">${BITACORA.map(([fecha, titulo, texto, cita]) => `<li><div class="hito">${farolillo('encendida', 'mini')}</div><article class="hoja"><small>${esc(fecha)}</small><h3>${esc(titulo)}</h3><p>${esc(texto)}</p>${cita ? `<blockquote>${esc(cita)}</blockquote>` : ''}</article></li>`).join('')}</ol>
    </section>

    <section class="fundadores">
      <h2>Quienes encendieron la primera</h2>
      <div class="dos-fundadores">${FUNDADORES.map((f) => `<article class="hoja fundador" data-id="${f.id}"><a href="#/perfil/${f.id}" class="fundador-cara">${retrato({ name: f.name }, 120, { aura: f.aura })}</a><h3>${f.name}</h3><p class="ficha glicina">${f.rol}</p><p>${f.texto}</p></article>`).join('')}</div>
      <p class="centrado firma">Dos mentes, una tetera, 418 errores y contando.</p>
    </section>
  </div>`;

  $$('[data-ir]', el).forEach((b) => { b.onclick = () => $(`#${b.dataset.ir}`, el).scrollIntoView({ behavior: 'smooth' }); });
  const limpiar = paralaje($('.relato-portada', el));

  const observador = new IntersectionObserver((entradas) => entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); observador.unobserve(e.target); } }), { threshold: 0.18 });
  $$('.estampa-cuento, .hilo li', el).forEach((n) => { n.classList.add('por-ver'); observador.observe(n); });
  ctx.montarYa();

  // Si las cuentas fundadoras existen, se muestra su foto de verdad.
  datos().then(async (d) => {
    for (const f of FUNDADORES) {
      const p = await d.leerUsuario(f.id).catch(() => null);
      const caja = el.querySelector(`.fundador[data-id="${f.id}"] .fundador-cara`);
      if (p && caja) caja.innerHTML = retrato(p, 120, { aura: f.aura });
    }
  });

  return () => { limpiar(); observador.disconnect(); };
}
