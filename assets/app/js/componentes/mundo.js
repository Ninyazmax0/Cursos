// Piezas compartidas del mundo: lugares, linternas y el siguiente paso de cada alumno.
import { esc } from '../ui.js';
import { paisaje } from '../arte/escenas.js';
import { icono } from '../arte/iconos.js';
import { CURSOS, cargarCurso } from '../dominio/catalogo.js';
import { hechos, nivelAbierto, nivelHecho } from '../dominio/juego.js';

let serie = 0;

/** Farolillo de papel; el estado (apagada, lista, actual, encendida, dorada) lo pinta arte.css. */
export function farolillo(estado = 'apagada', clase = '') {
  const id = `fl${++serie}`;
  return `<svg class="linterna ${estado} ${clase}" viewBox="0 0 48 68" aria-hidden="true">
    <defs><radialGradient id="${id}" cx=".5" cy=".5" r=".6"><stop class="l1" offset="0"/><stop class="l2" offset=".55"/><stop class="l3" offset="1"/></radialGradient>
    <radialGradient id="${id}h"><stop class="h1" offset="0"/><stop class="h2" offset="1"/></radialGradient></defs>
    <circle class="halo" cx="24" cy="31" r="33" fill="url(#${id}h)"/>
    <circle class="aro" cx="24" cy="31" r="26"/>
    <path class="cuerda" d="M24 0v8"/>
    <path class="papel" fill="url(#${id})" d="M15 14C2 18 2 45 15 49H33C46 45 46 18 33 14Z"/>
    <path class="costilla" d="M9.500 19q14.500 4 29 0M6.500 25q17.500 4.500 35 0M5.500 31q18.500 5 37 0M6.500 37q17.500 4.500 35 0M9.500 43q14.500 4 29 0"/>
    <path class="gajo" d="M18 14C10 24 10 39 18 49M30 14C38 24 38 39 30 49"/>
    <path class="sello" transform="translate(24 32) scale(.85)" d="M-7-3C-6-6 6-6 7-3C9-1 9 5 4 7H-4C-9 5-9-1-7-3ZM-8-2C-13-3-13 4-7 4L-7.500 2.200C-11 2.200-11-1-8 0ZM8 1C11 0 10-3 13-5L14-3.500C12-2 13 3 8 4.500ZM-1.800-7.500A1.800 1.800 0 1 0 1.800-7.500A1.800 1.800 0 1 0-1.800-7.500Z"/>
    <path class="brillo" d="M11.500 22C8.500 28 8.500 35 11.500 41"/>
    <path class="tapa" d="M17 8h14l3 7H14zM14 48h20l-3 7H17z"/>
    <path class="filete" d="M14.500 13.500h19M14.500 49.500h19"/>
    <circle class="cuenta" cx="24" cy="58" r="2.800"/>
    <path class="borla" d="M24 60l-4 7M24 60l-1.500 7.500M24 60l1.500 7.500M24 60l4 7"/>
    <path class="chispa" d="M42 8q.8 3.500 4 4q-3.200.5-4 4q-.8-3.500-4-4q3.200-.5 4-4zM5 44q.6 2.500 3 3q-2.400.4-3 3q-.6-2.600-3-3q2.400-.5 3-3z"/>
  </svg>`;
}

export const avanceDe = (usuario, curso) => Math.min(1, hechos(usuario, curso.id).size / curso.niveles);

export function tarjetaLugar(curso, usuario, { grande = false } = {}) {
  const n = hechos(usuario, curso.id).size;
  return `<a class="lugar ${grande ? 'grande' : ''}" href="#/curso/${curso.id}" style="--tono:var(${curso.color})">
    <div class="lugar-vista">${paisaje(curso.escena, { petalosN: 0, semilla: 300 + curso.niveles, luna: [260, 170], quieta: true, recorte: 1100 })}</div>
    <div class="lugar-datos">
      <span class="lugar-nombre">${icono(curso.icono)} ${esc(curso.lugar)}</span>
      <h3>${esc(curso.nombre)}</h3>
      <p>${esc(curso.resumen)}</p>
      <div class="fila sin-salto"><div class="barra crece"><i style="width:${Math.round(avanceDe(usuario, curso) * 100)}%"></i></div><span class="mono chico">${n}/${curso.niveles}</span></div>
    </div></a>`;
}

/** Primer nivel abierto y sin terminar del curso que se toco por ultima vez. */
export async function siguientePaso(usuario) {
  const ultimo = [...(usuario.quizHistory || [])].reverse().find((h) => CURSOS.some((c) => c.id === h.courseId))?.courseId;
  const orden = [...new Set([ultimo, ...CURSOS.filter((c) => hechos(usuario, c.id).size).map((c) => c.id), ...CURSOS.map((c) => c.id)].filter(Boolean))];
  for (const id of orden) {
    if (hechos(usuario, id).size >= CURSOS.find((c) => c.id === id).niveles) continue;
    const curso = await cargarCurso(id);
    const nivel = curso.todos.find((n) => !nivelHecho(usuario, n) && nivelAbierto(usuario, n));
    if (nivel) return { curso, nivel };
  }
  return null;
}

export const enlaceNivel = (nivel) => `#/leccion/${nivel.curso}/${encodeURIComponent(nivel.id)}`;

/** Numero estable para el dia de hoy. */
export function numeroDelDia() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}
