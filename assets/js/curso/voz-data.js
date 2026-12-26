/**
 * Voz de Lumen: una línea propia por cada paso de lección.
 * No repite el texto de la tarjeta ni el detalle del tour; es su voz.
 * @module curso/voz-data
 */

import { VOZ_CORE } from './voz/voz-core.js';
import { VOZ_TRACKS } from './voz/voz-tracks.js';

export const VOZ_LINES = {
  'core-01': [
    'Empecemos por lo importante: programar es dar instrucciones precisas. Sin prisa, que esto se pega.',
    'Una variable es una caja con nombre. Mira cómo la llenas y cómo la lees.',
    'Y aquí viene lo bueno: el mismo nombre puede guardar algo distinto después.',
    'Todo script termina hablando con alguien. Eso lo cambia todo.',
    'Con input() el programa se detiene y te escucha. Fíjate en cómo te pregunta.',
    'Ojo con esto: lo que entra por input() siempre es texto, aunque escribas números.',
    'Nivel 1 completado. Ya sabes guardar, cambiar y mostrar datos. Respira y seguimos.'
  ],
  'core-02': [
    'Python calcula rapidísimo. Vamos a ver cómo se le pide.',
    'Las variables pueden apoyarse unas en otras: una se calcula con la otra.',
    'Estos dos operadores hacen cosas que la división normal no puede darte.',
    'Si sumas dos textos, Python no suma letras: las pega. Ahí es donde se engaña la gente.',
    'Cuando necesitas un número de verdad, lo transmutes con una función de casting.'
  ],
  'core-03': [
    'Los robots no deciden: comparan. Y con eso ya decides tú también.',
    'Comparar es todo: te devuelve True o False, y con eso se decide el camino.',
    'Aquí empieza lo divertido: si esto pasa, haz aquello.',
    'Cuatro espacios. Ni uno más. Si te sales de la columna, Python se queja.',
    'Y cuando no se cumple, tienes plan B: else. elif es el plan C.'
  ],
  'core-04': [
    'Un bucle es repetir sin repetirte. Eso es lo que ahorra horas.',
    'while repite mientras le digas que sí. Ojo: puede no parar nunca.',
    'Todo bucle necesita una salida. La condición es la que decide cuándo parar.',
    'Los contadores son atajos: guardan un número y lo suben por su cuenta.',
    'break es el freno de emergencia: el bucle se acaba ahí mismo.'
  ],
  'core-05': [
    'for y while hacen lo mismo con ropa distinta. Mira cuándo conviene cada uno.',
    'for desmenuza textos y listas: te pasa cada elemento por turno.',
    'range es la máquina de contar: te da una secuencia de números.',
    'range tiene mil truco. Vamos con los que de verdad se usan.',
    'Ya sabes cuándo usar for y cuándo while. Eso era lo importante de este nivel.'
  ],
  ...VOZ_CORE,
  ...VOZ_TRACKS
};

const VOZ_FALLBACK_CODIGO = 'Mira este ejemplo con calma: lo vamos a ver línea por línea.';
const VOZ_FALLBACK_TEORIA = 'Antes de escribir código, quédate con la idea.';

export function getVozLine(levelId, stepIndex, card = {}) {
  const line = VOZ_LINES[levelId]?.[stepIndex];
  if (line) return line;
  return card.codigo ? VOZ_FALLBACK_CODIGO : VOZ_FALLBACK_TEORIA;
}
