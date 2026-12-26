const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'assets', 'neurohuerto', 'src', 'data', 'levels.json');
const OUT = path.join(ROOT, 'assets', 'js', 'curso', 'missions-data.js');

const TOPIC_BY_ENGINE_ID = {
  sprout_01: 'variables',
  sprout_02: 'variables',
  sprout_03: 'variables',
  sprout_04: 'variables',
  path_01: 'condicionales',
  path_02: 'condicionales',
  path_03: 'condicionales',
  path_04: 'condicionales',
  loop_01: 'bucles',
  loop_02: 'bucles',
  loop_03: 'bucles',
  loop_04: 'bucles',
  lab_01: 'funciones',
  lab_04: 'funciones',
  lab_02: 'listas',
  lab_03: 'diccionarios'
};

const TOPIC_ORDER = ['variables', 'condicionales', 'bucles', 'funciones', 'listas', 'diccionarios'];

const raw = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const levels = raw.worlds.flatMap(world => world.levels.map(level => ({ world, level })));

const usedIds = new Set();
const missions = levels.map(({ world, level }) => {
  const topic = TOPIC_BY_ENGINE_ID[level.id];
  if (!topic) throw new Error(`Misión sin tema asignado: ${level.id}`);
  const siblings = levels.filter(item => TOPIC_BY_ENGINE_ID[item.level.id] === topic);
  const levelIndex = siblings.findIndex(item => item.level.id === level.id);
  const id = `${topic}-${String(levelIndex + 1).padStart(2, '0')}`;
  if (usedIds.has(id)) {
    throw new Error(`Id duplicado: ${id}`);
  }
  usedIds.add(id);

  const topicIndex = TOPIC_ORDER.indexOf(topic);

  return {
    id,
    engineId: level.id,
    topic,
    topicIndex: topicIndex + 1,
    levelIndex: levelIndex + 1,
    title: level.title,
    subtitle: level.objective,
    objective: level.objective,
    concept: level.concept,
    story: level.story,
    worldTitle: world.title,
    goalCount: level.goal?.all?.length ?? 0,
    energy: level.energy ?? 0,
    filename: `${topic}_${String(levelIndex + 1).padStart(2, '0')}.py`,
    levelLabel: `Nivel ${topicIndex + 1} · ${levelIndex + 1}`,
    starter: level.starterCode,
    solution: level.solutionCode,
    hints: level.hints,
    steps: [
      'Lee qué necesita el mundo y escribe tu código.',
      `Aplica ${level.concept.toLowerCase()} para resolverlo.`,
      'Ejecuta y observa cómo cambia el mundo.'
    ],
    tip: level.hints[0]
  };
});

missions.sort((a, b) => (a.topicIndex - b.topicIndex) || (a.levelIndex - b.levelIndex));

const banner = `/**
 * Catálogo de misiones del curso de Python.
 * Generado a partir de assets/neurohuerto/src/data/levels.json (motor de Neurohuerto).
 * No editar a mano: regenerar con scripts/build-missions.cjs.
 */
`;

const body = `export const MISSIONS = ${JSON.stringify(missions, null, 2)};

export const MISSION_TOPICS = ${JSON.stringify(TOPIC_ORDER, null, 2)};
`;

fs.writeFileSync(OUT, banner + body, 'utf8');
console.log(`Misiones generadas: ${missions.length}`);
console.log(`Archivo: ${OUT}`);
for (const topic of TOPIC_ORDER) {
  const list = missions.filter(m => m.topic === topic);
  console.log(`  ${topic}: ${list.map(m => m.engineId).join(', ')}`);
}
