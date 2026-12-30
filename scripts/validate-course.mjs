import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { ALL_LEVELS, TRACKS } from '../assets/js/curso/course-model.js';

const EXPECTED_TRACKS = 6;
const EXPECTED_LEVELS_PER_TRACK = 20;
// La ruta de proyectos es corta y no tiene pruebas situacionales.
const PROJECT_TRACK = 'P';
const PROJECT_LEVELS = 5;
const EXPECTED_TOTAL = (EXPECTED_TRACKS - 1) * EXPECTED_LEVELS_PER_TRACK + PROJECT_LEVELS;
const sizeOf = (track) => (track.id === PROJECT_TRACK ? PROJECT_LEVELS : EXPECTED_LEVELS_PER_TRACK);
const EXAM_POSITIONS = [10, 20];

const onlyTrack = (process.argv.find(arg => arg.startsWith('--track=')) || '').split('=')[1];
const trackFilter = onlyTrack ? onlyTrack.toUpperCase() : null;

const problems = [];
const notes = [];

function fail(message) {
  problems.push(message);
}

function checkLevel(level, track) {
  const where = `${track.id}-${String(level.levelId).padStart(2, '0')} (${level.id})`;

  if (level.trackId !== track.id) fail(`${where}: trackId no coincide con la ruta`);
  if (level.id !== `${track.id}-${String(level.levelId).padStart(2, '0')}`) {
    fail(`${where}: el id global debe ser ${track.id}-${String(level.levelId).padStart(2, '0')}`);
  }
  if (!level.title || level.title.length < 4) fail(`${where}: falta título`);
  if (!Array.isArray(level.lesson) || level.lesson.length < 1) fail(`${where}: necesita al menos una lesson`);
  level.lesson.forEach((card, i) => {
    if (!card.title) fail(`${where}: lesson[${i}] sin título`);
    if (!card.dialogo) fail(`${where}: lesson[${i}] sin dialogo`);
    if (card.codigo && !Array.isArray(card.tourSteps)) {
      fail(`${where}: lesson[${i}] tiene codigo pero sin tourSteps`);
    }
    if (card.tourSteps) {
      card.tourSteps.forEach((step, j) => {
        if (!step.text || !Number.isInteger(step.line)) fail(`${where}: lesson[${i}].tourSteps[${j}] inválido`);
      });
    }
  });
  if (!Array.isArray(level.quiz) || level.quiz.length < 3) fail(`${where}: necesita al menos 3 preguntas de quiz`);
  level.quiz.forEach((q, i) => {
    if (!q.question) fail(`${where}: quiz[${i}] sin pregunta`);
    if (!Array.isArray(q.options) || q.options.length < 3) fail(`${where}: quiz[${i}] necesita 3+ opciones`);
    if (!q.options?.includes(q.answer)) fail(`${where}: quiz[${i}] la respuesta no está entre las opciones`);
    const normalized = q.options.map(option => String(option).trim().toLowerCase());
    if (new Set(normalized).size !== normalized.length) fail(`${where}: quiz[${i}] tiene opciones duplicadas`);
  });

  const challenge = level.challenge;
  if (!challenge) {
    fail(`${where}: sin reto`);
    return;
  }
  ['title', 'prompt', 'starter', 'testCode'].forEach(field => {
    if (!challenge[field]) fail(`${where}: challenge sin ${field}`);
  });
  if (challenge.hints && !Array.isArray(challenge.hints)) fail(`${where}: challenge.hints debe ser array`);

  const mustBeExam = EXAM_POSITIONS.includes(level.levelId);
  if (mustBeExam !== Boolean(level.isExam)) {
    fail(`${where}: isExam debería ser ${mustBeExam}`);
  }

  if (level.isExam) {
    const exam = level.exam;
    if (!exam) {
      fail(`${where}: nivel examen sin bloque exam`);
    } else {
      if (!exam.scenario || exam.scenario.length < 80) fail(`${where}: el scenario del examen es demasiado corto`);
      if (!Array.isArray(exam.criteria) || exam.criteria.length < 3) fail(`${where}: el examen necesita 3+ criterios`);
      if (!Array.isArray(exam.restrictions) || exam.restrictions.length < 2) fail(`${where}: el examen necesita 2+ restricciones`);
      if (!exam.referenceSolution) fail(`${where}: el examen necesita referenceSolution`);
      if (!exam.trapSolution) fail(`${where}: el examen necesita trapSolution`);
    }
    if ((challenge.hints ?? []).length > 0) fail(`${where}: un examen no puede tener pistas`);
    const source = challenge.testCode ?? '';
    if (!source.includes('__USER_SOURCE__')) fail(`${where}: el testCode del examen no valida con ast`);
    if (!source.includes('Restricción')) fail(`${where}: el testCode del examen debe etiquetar las restricciones`);
    if (!source.includes('Caso borde')) fail(`${where}: el testCode del examen debe incluir casos borde`);
    if (!challenge.setupCode || !challenge.cleanupCode) {
      fail(`${where}: el examen necesita setupCode y cleanupCode (aislamiento de MemFS)`);
    }
  }
}

if (!trackFilter) {
  if (TRACKS.length !== EXPECTED_TRACKS) fail(`Se esperaban ${EXPECTED_TRACKS} rutas y hay ${TRACKS.length}`);
  if (ALL_LEVELS.length !== EXPECTED_TOTAL) {
    fail(`Se esperaban ${EXPECTED_TOTAL} niveles y hay ${ALL_LEVELS.length}`);
  }
}

const ids = new Set();
for (const track of TRACKS) {
  if (trackFilter && track.id.toUpperCase() !== trackFilter) continue;
  if (track.levels.length !== sizeOf(track)) {
    fail(`Ruta ${track.id}: tiene ${track.levels.length} niveles y debería tener ${sizeOf(track)}`);
  }
  track.levels.forEach(level => {
    if (ids.has(level.id)) fail(`Id duplicado: ${level.id}`);
    ids.add(level.id);
    checkLevel(level, track);
  });
}

const examCount = trackFilter
  ? TRACKS.filter(t => t.id.toUpperCase() === trackFilter).flatMap(t => t.levels).filter(level => level.isExam).length
  : ALL_LEVELS.filter(level => level.isExam).length;
if (!trackFilter && examCount !== 10) fail(`Se esperaban 10 pruebas situacionales y hay ${examCount}`);
if (trackFilter && trackFilter !== PROJECT_TRACK && examCount !== 2) fail(`La ruta ${trackFilter} debería tener 2 pruebas situacionales y tiene ${examCount}`);

notes.push(`Rutas: ${TRACKS.map(t => `${t.id}(${t.levels.length})`).join(' ')}`);
notes.push(`Niveles totales: ${ALL_LEVELS.length}`);
notes.push(`Pruebas situacionales: ${examCount}`);

if (problems.length) {
  console.error('VALIDACION FALLIDA');
  problems.forEach(problem => console.error('  - ' + problem));
  console.error(`\n${problems.length} problema(s).`);
  process.exit(1);
}

console.log('VALIDACION OK');
notes.forEach(note => console.log('  ' + note));

const here = path.dirname(fileURLToPath(import.meta.url));
const dumpPath = process.env.COURSE_DUMP || path.join(here, '.testcode-dump.json');
const dump = {};
for (const level of ALL_LEVELS) {
  dump[level.id] = {
    testCode: level.challenge?.testCode || '',
    referenceSolution: level.exam?.referenceSolution || '',
    trapSolution: level.exam?.trapSolution || '',
    setupCode: level.challenge?.setupCode || '',
    cleanupCode: level.challenge?.cleanupCode || ''
  };
}
writeFileSync(dumpPath, JSON.stringify(dump, null, 2), 'utf8');
console.log(`  Dump de testCode: ${dumpPath}`);
