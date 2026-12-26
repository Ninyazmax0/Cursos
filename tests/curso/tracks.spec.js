const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = 'C:\\Users\\steve\\AppData\\Local\\Temp\\opencode';

let browser;
const pageErrors = [];

async function runSolution(page, levelId, source, expectedState) {
  await page.evaluate(({ levelId, source }) => {
    window.cursoPython.loadLevelById(levelId);
    window.cursoPython.setMode('challenge');
    window.cursoPython.editor.setValue(source);
  }, { levelId, source });

  await page.click('#run-code');
  await page.waitForFunction(
    wanted => document.getElementById('run-state').dataset.state === wanted,
    expectedState,
    { timeout: 60000 }
  );
}

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', error => {
    console.log('PAGEERROR', error.message);
    pageErrors.push(error.message);
  });

  await page.goto(BASE + '/curso_python.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.cursoPython, null, { timeout: 20000 });
  await page.waitForFunction(() => window.cursoPython.state.pythonReady === true, null, { timeout: 60000 });

  const tracks = await page.evaluate(() =>
    window.cursoPython.TRACKS.map(track => ({
      id: track.id,
      title: track.title,
      levels: track.levels.length,
      exams: track.levels.filter(level => level.isExam).map(level => level.id)
    }))
  );

  assert.equal(tracks.length, 5, 'Deben existir 5 rutas');
  tracks.forEach(track => {
    assert.equal(track.levels, 20, `La ruta ${track.id} debe tener 20 niveles`);
    assert.equal(track.exams.length, 2, `La ruta ${track.id} debe tener 2 pruebas situacionales`);
  });

  const totalLevels = tracks.reduce((acc, track) => acc + track.levels, 0);
  assert.equal(totalLevels, 100, 'Deben existir 100 niveles en total');

  const exams = await page.evaluate(() =>
    window.cursoPython.TRACKS.flatMap(track =>
      track.levels
        .filter(level => level.isExam)
        .map(level => ({
          id: level.id,
          title: level.title,
          reference: level.exam?.referenceSolution || '',
          trap: level.exam?.trapSolution || ''
        }))
    )
  );
  assert.equal(exams.length, 10, 'Deben existir 10 pruebas situacionales');

  for (const exam of exams) {
    assert.ok(exam.reference.trim().length > 40, `${exam.id}: falta solución de referencia`);
    assert.ok(exam.trap.trim().length > 20, `${exam.id}: falta solución trampa`);

    await runSolution(page, exam.id, exam.reference, 'success');
    console.log(`OK ${exam.id}: solución de referencia aprobada`);

    await runSolution(page, exam.id, exam.trap, 'error');
    console.log(`OK ${exam.id}: solución trampa rechazada`);
  }

  // Modo examen: sin pestaña de teoría ni pistas
  const examUi = await page.evaluate(() => {
    window.cursoPython.loadLevelById(window.cursoPython.TRACKS.flatMap(t => t.levels).find(l => l.isExam).id);
    return {
      lessonTabHidden: document.getElementById('tab-lesson').hidden,
      hintHidden: document.getElementById('hint-button').hidden,
      briefVisible: !document.getElementById('exam-brief').hidden,
      criteria: document.querySelectorAll('#exam-criteria li').length,
      restrictions: document.querySelectorAll('#exam-restrictions li').length,
      mode: window.cursoPython.state.mode
    };
  });
  assert.equal(examUi.lessonTabHidden, true, 'En examen la pestaña Aprender debe estar oculta');
  assert.equal(examUi.hintHidden, true, 'En examen las pistas deben estar ocultas');
  assert.equal(examUi.briefVisible, true, 'En examen debe verse el brief con criterios');
  assert.ok(examUi.criteria >= 3, 'Deben listarse los criterios del examen');
  assert.ok(examUi.restrictions >= 2, 'Deben listarse las restricciones del examen');
  assert.equal(examUi.mode, 'challenge', 'Al entrar a un examen se entra directo al reto');

  // Selector de rutas: cambiar de ruta cambia la lista de niveles
  const routeSwitch = await page.evaluate(() => {
    window.cursoPython.loadTrack('A');
    const visible = [...document.querySelectorAll('.cp-topic-btn .cp-lvl-name')].map(n => n.textContent);
    return {
      count: visible.length,
      trackTitle: document.getElementById('track-title').textContent,
      activeTabs: document.querySelectorAll('.cp-track-tab.active').length
    };
  });
  assert.equal(routeSwitch.count, 20, 'Cada ruta muestra sus 20 niveles');
  assert.ok(routeSwitch.trackTitle.includes('Ruta A'), 'El título del panel debe cambiar con la ruta');
  assert.equal(routeSwitch.activeTabs, 1, 'Solo una ruta debe estar activa');

  // Persistencia: el progreso se guarda por id único de nivel
  const persisted = await page.evaluate(() => {
    window.cursoPython.loadLevelById('core-05');
    window.cursoPython.setMode('challenge');
    window.cursoPython.editor.setValue('total = 0\nfor i in range(1, 6):\n    total += i\nprint("Total:", total)');
    return true;
  });
  assert.equal(persisted, true);
  await page.click('#run-code');
  await page.waitForFunction(() => document.getElementById('run-state').dataset.state === 'success', null, { timeout: 30000 });

  const storage = await page.evaluate(() => JSON.parse(localStorage.getItem('academia:python-duo:v1')));
  assert.equal(storage.version, 2, 'El guardado debe usar la version 2');
  assert.ok(storage.solvedChallengeIds.includes('core-05'), 'El reto superado se guarda por id de nivel');
  assert.ok(Array.isArray(storage.completedLevels), 'Debe mantenerse el puente legacy completedLevels');

  // Completar el nivel: aprobar el quiz marca el nivel como completado
  const quizDone = await page.evaluate(() => {
    window.cursoPython.setMode('quiz');
    const level = window.cursoPython.currentLevel();
    const q = level.quiz[0];
    const idx = q.options.indexOf(q.answer);
    document.querySelectorAll('#quiz-options .cp-quiz-opt')[idx].click();
    document.getElementById('quiz-check').click();
    return document.getElementById('quiz-feedback').classList.contains('ok');
  });
  assert.equal(quizDone, true, 'La respuesta correcta del quiz debe aceptarse');

  const completed = await page.evaluate(() => {
    const level = window.cursoPython.currentLevel();
    for (let i = 1; i < level.quiz.length; i++) {
      document.getElementById('quiz-next').click();
      const q = level.quiz[i];
      const idx = q.options.indexOf(q.answer);
      document.querySelectorAll('#quiz-options .cp-quiz-opt')[idx].click();
      document.getElementById('quiz-check').click();
    }
    return JSON.parse(localStorage.getItem('academia:python-duo:v1'));
  });
  assert.ok(completed.completedLevelIds.includes('core-05'), 'El nivel aprobado se guarda como completado');
  assert.ok(completed.completedLevels.includes(4), 'El puente legacy guarda el indice numerico');

  // Migración desde el guardado v1 (índices numéricos)
  const migrated = await page.evaluate(() => {
    localStorage.setItem('academia:python-duo:v1', JSON.stringify({
      levelIndex: 4,
      completedLevels: [0, 1, 2],
      solvedChallenges: [0],
      drafts: { '0': 'print("hola")' },
      xp: 120,
      streak: 3,
      hearts: 4,
      sidebarCollapsed: false
    }));
    return true;
  });
  assert.equal(migrated, true);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.cursoPython, null, { timeout: 20000 });
  const migratedState = await page.evaluate(() => ({
    levelId: window.cursoPython.state.levelId,
    trackId: window.cursoPython.state.trackId,
    completed: window.cursoPython.state.completedLevelIds,
    solved: window.cursoPython.state.solvedChallengeIds,
    drafts: Object.keys(window.cursoPython.state.drafts),
    xp: window.cursoPython.state.xp
  }));
  assert.equal(migratedState.levelId, 'core-05', 'El nivel guardado v1 debe migrar a core-05');
  assert.equal(migratedState.trackId, 'core', 'La migración v1 debe dejar en el Tronco Común');
  assert.deepEqual(migratedState.completed, ['core-01', 'core-02', 'core-03'], 'Los niveles completados v1 deben migrar');
  assert.deepEqual(migratedState.solved, ['core-01'], 'Los retos resueltos v1 deben migrar');
  assert.deepEqual(migratedState.drafts, ['core-01'], 'Los borradores v1 deben migrar por id');
  assert.equal(migratedState.xp, 120, 'La XP debe conservarse');

  // Responsive móvil sin overflow horizontal
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.cursoPython, null, { timeout: 20000 });
  await page.waitForTimeout(900);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 2, `Overflow horizontal <= 2px, fue ${overflow}px`);
  await page.screenshot({ path: path.join(OUT_DIR, 'curso-python-mobile-tracks.png'), fullPage: true });

  assert.equal(pageErrors.length, 0, 'Cero page errors: ' + pageErrors.join('; '));
  console.log('OK: Rutas, pruebas situacionales, persistencia y responsive pasaron.');
  await browser.close();
  process.exit(0);
})().catch(err => {
  console.error(err);
  if (browser) browser.close();
  process.exit(1);
});
