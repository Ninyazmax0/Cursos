import { createEditor } from '../nucleo/editor.js';
import {
  TRACKS,
  CORE_TRACK_ID,
  ALL_LEVELS,
  getTrack,
  getLevelById,
  getLevelByPosition,
  getTrackForLevel,
  legacyIndexToLevelId,
  levelIdToLegacyIndex
} from './course-model.js';
import { createPythonAcademyRunner } from './py-runner.js';
import { getVozLine } from './voz-data.js';

const STORAGE_KEY = 'academia:python-duo:v1';
const STORAGE_VERSION = 2;

// Mapa de expresiones de Lumen (12 poses integradas)
const LUMEN_MOODS = {
  habla: 'assets/img/curso/lumen.png',
  explica: 'assets/img/curso/lumen-explica.png',
  presenta: 'assets/img/curso/lumen-presenta.png',
  neutral: 'assets/img/curso/lumen-neutral.png',
  pensando: 'assets/img/curso/lumen-duda.png',
  feliz: 'assets/img/curso/lumen-corazones.png',
  victoria: 'assets/img/curso/lumen-victoria.png',
  nerviosa: 'assets/img/curso/lumen-nerviosa.png',
  enfadada: 'assets/img/curso/lumen-enfadada.png',
  sorpresa: 'assets/img/curso/lumen-sorpresa.png'
};

const PRAISE_LINES = [
  '¡Exacto! Lo atrapaste al vuelo.',
  '¡Brillante! Así piensa alguien que programa de verdad.',
  '¡Correcto! Tu lógica va súper limpia.',
  '¡Eso es! Seguimos con buen ritmo.'
];

const state = {
  trackId: CORE_TRACK_ID,
  levelId: 'core-01',
  levelIndex: 0,
  lessonIndex: 0,
  tourIndex: 0,
  mode: 'lesson',
  completedLevelIds: [],
  solvedChallengeIds: [],
  drafts: {},
  xp: 0,
  streak: 0,
  hearts: 5,
  hintIndex: 0,
  quizIndex: 0,
  quizSelected: null,
  quizChecked: false,
  quizResults: [],
  running: false,
  pythonReady: false,
  lastTestResults: null,
  sidebarCollapsed: false,
  dayCount: 1,
  lastDay: ''
};

const el = {
  rutaSidebar: document.getElementById('ruta-sidebar'),
  sidebarOpenBtn: document.getElementById('sidebar-open-btn'),
  sidebarCloseBtn: document.getElementById('sidebar-close-btn'),
  trackTabs: document.getElementById('track-tabs'),
  trackTitle: document.getElementById('track-title'),
  trackTagline: document.getElementById('track-tagline'),
  levelList: document.getElementById('level-list'),
  courseProgressBar: document.getElementById('course-progress-bar'),
  courseProgressText: document.getElementById('course-progress-text'),
  unitProgressLabel: document.getElementById('unit-progress-label'),
  unitProgressBar: document.getElementById('unit-progress-bar'),
  heartsCount: document.getElementById('hearts-count'),
  streakCount: document.getElementById('streak-count'),
  xpCount: document.getElementById('xp-count'),
  courseDay: document.getElementById('course-day'),
  comboPill: document.getElementById('combo-pill'),
  guideArt: document.getElementById('guide-art'),
  lumenSprite: document.getElementById('lumen-sprite'),
  lumenSpeech: document.getElementById('lumen-speech'),
  levelBadge: document.getElementById('level-badge'),
  levelTitle: document.getElementById('level-title'),
  tabLesson: document.getElementById('tab-lesson'),
  tabChallenge: document.getElementById('tab-challenge'),
  tabQuiz: document.getElementById('tab-quiz'),
  panelLesson: document.getElementById('panel-lesson'),
  panelChallenge: document.getElementById('panel-challenge'),
  panelQuiz: document.getElementById('panel-quiz'),
  lessonTitle: document.getElementById('lesson-title'),
  lessonCounter: document.getElementById('lesson-counter'),
  lessonBody: document.getElementById('lesson-body'),
  lessonDiagram: document.getElementById('lesson-diagram'),
  lessonClave: document.getElementById('lesson-clave'),
  lessonClaveText: document.getElementById('lesson-clave-text'),
  tourBox: document.getElementById('tour-box'),
  tourLinePill: document.getElementById('tour-line-pill'),
  tourCounter: document.getElementById('tour-counter'),
  tourText: document.getElementById('tour-text'),
  tourPrev: document.getElementById('tour-prev'),
  tourNext: document.getElementById('tour-next'),
  tryExampleBtn: document.getElementById('try-example-btn'),
  lessonPrev: document.getElementById('lesson-prev'),
  lessonNext: document.getElementById('lesson-next'),
  challengeTitle: document.getElementById('challenge-title'),
  challengeBadge: document.getElementById('challenge-badge'),
  challengePrompt: document.getElementById('challenge-prompt'),
  challengeTests: document.getElementById('challenge-tests'),
  examBrief: document.getElementById('exam-brief'),
  examScenario: document.getElementById('exam-scenario'),
  examCriteria: document.getElementById('exam-criteria'),
  examRestrictions: document.getElementById('exam-restrictions'),
  hintButton: document.getElementById('hint-button'),
  hintText: document.getElementById('hint-text'),
  challengeBackLesson: document.getElementById('challenge-back-lesson'),
  challengeToQuiz: document.getElementById('challenge-to-quiz'),
  quizHeading: document.getElementById('quiz-heading'),
  quizCounter: document.getElementById('quiz-counter'),
  quizDots: document.getElementById('quiz-dots'),
  quizQuestion: document.getElementById('quiz-question'),
  quizOptions: document.getElementById('quiz-options'),
  quizFeedback: document.getElementById('quiz-feedback'),
  quizCheck: document.getElementById('quiz-check'),
  quizNext: document.getElementById('quiz-next'),
  nextLevelBtn: document.getElementById('next-level'),
  codeFilename: document.getElementById('code-filename'),
  runCodeBtn: document.getElementById('run-code'),
  resetCodeBtn: document.getElementById('reset-code'),
  clearConsoleBtn: document.getElementById('clear-console'),
  consoleOutput: document.getElementById('console-output'),
  consoleSection: document.querySelector('.cp-console'),
  runState: document.getElementById('run-state'),
  openDictBtn: document.getElementById('open-dict'),
  dictDialog: document.getElementById('dict-dialog')
};

let editor = null;
let runner = null;

function currentTrack() {
  return getTrack(state.trackId);
}

function currentLevel() {
  return getLevelById(state.levelId) || currentTrack().levels[0] || null;
}

function hasTrack(trackId) {
  return TRACKS.some(track => track.id === trackId);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') return;

    if (saved.version === STORAGE_VERSION) {
      if (hasTrack(saved.trackId)) state.trackId = saved.trackId;
      if (getLevelById(saved.levelId)) state.levelId = saved.levelId;
      if (Array.isArray(saved.completedLevelIds)) {
        state.completedLevelIds = saved.completedLevelIds.filter(id => getLevelById(id));
      }
      if (Array.isArray(saved.solvedChallengeIds)) {
        state.solvedChallengeIds = saved.solvedChallengeIds.filter(id => getLevelById(id));
      }
      if (saved.drafts && typeof saved.drafts === 'object') {
        Object.entries(saved.drafts).forEach(([id, value]) => {
          if (getLevelById(id)) state.drafts[id] = value;
        });
      }
    } else {
      // Migración del guardado v1: índices numéricos del Tronco Común
      if (Array.isArray(saved.completedLevels)) {
        saved.completedLevels.forEach(idx => {
          const id = legacyIndexToLevelId(idx);
          if (id) state.completedLevelIds.push(id);
        });
      }
      if (Array.isArray(saved.solvedChallenges)) {
        saved.solvedChallenges.forEach(idx => {
          const id = legacyIndexToLevelId(idx);
          if (id) state.solvedChallengeIds.push(id);
        });
      }
      if (saved.drafts && typeof saved.drafts === 'object') {
        Object.entries(saved.drafts).forEach(([key, value]) => {
          const id = /^\d+$/.test(key) ? legacyIndexToLevelId(Number(key)) : key;
          if (id && getLevelById(id)) state.drafts[id] = value;
        });
      }
      const legacyId = legacyIndexToLevelId(Number.isInteger(saved.levelIndex) ? saved.levelIndex : 0);
      if (legacyId) state.levelId = legacyId;
      state.trackId = CORE_TRACK_ID;
    }

    state.completedLevelIds = [...new Set(state.completedLevelIds)];
    state.solvedChallengeIds = [...new Set(state.solvedChallengeIds)];

    const owner = getTrackForLevel(state.levelId);
    if (owner) state.trackId = owner.id;

    if (Number.isFinite(saved.xp)) state.xp = Math.max(0, saved.xp);
    if (Number.isFinite(saved.streak)) state.streak = Math.max(0, saved.streak);
    if (Number.isFinite(saved.hearts)) state.hearts = Math.max(1, Math.min(5, saved.hearts));
    if (typeof saved.sidebarCollapsed === 'boolean') state.sidebarCollapsed = saved.sidebarCollapsed;
    if (Number.isFinite(saved.dayCount)) state.dayCount = Math.max(1, saved.dayCount);
    if (typeof saved.lastDay === 'string') state.lastDay = saved.lastDay;
  } catch {
    // Ignorar error de localStorage
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: STORAGE_VERSION,
      trackId: state.trackId,
      levelId: state.levelId,
      levelIndex: state.levelIndex,
      completedLevelIds: state.completedLevelIds,
      solvedChallengeIds: state.solvedChallengeIds,
      drafts: state.drafts,
      completedLevels: state.completedLevelIds.map(levelIdToLegacyIndex).filter(i => i >= 0),
      solvedChallenges: state.solvedChallengeIds.map(levelIdToLegacyIndex).filter(i => i >= 0),
      xp: state.xp,
      streak: state.streak,
      hearts: state.hearts,
      sidebarCollapsed: state.sidebarCollapsed,
      dayCount: state.dayCount,
      lastDay: state.lastDay
    }));
  } catch {
    // Ignorar
  }
}

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function yesterdayKey() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const month = String(yesterday.getMonth() + 1).padStart(2, '0');
  const day = String(yesterday.getDate()).padStart(2, '0');
  return `${yesterday.getFullYear()}-${month}-${day}`;
}

function updateDayCounter() {
  const today = todayKey();
  if (state.lastDay !== today) {
    state.dayCount = state.lastDay === yesterdayKey() ? state.dayCount + 1 : 1;
    state.lastDay = today;
    saveState();
  }
  if (el.courseDay) el.courseDay.textContent = `Día ${state.dayCount}`;
}

function setSidebarCollapsed(collapsed, persist = true) {
  const isCollapsed = Boolean(collapsed);
  state.sidebarCollapsed = isCollapsed;
  document.body.classList.toggle('cp-sidebar-collapsed', isCollapsed);
  if (el.rutaSidebar) el.rutaSidebar.hidden = isCollapsed;
  if (el.sidebarOpenBtn) {
    el.sidebarOpenBtn.hidden = !isCollapsed;
    el.sidebarOpenBtn.setAttribute('aria-expanded', String(!isCollapsed));
  }
  if (el.sidebarCloseBtn) {
    el.sidebarCloseBtn.setAttribute('aria-expanded', String(!isCollapsed));
  }
  if (persist) saveState();
  window.dispatchEvent(new Event('resize'));
}

const ALLOWED_TAGS = new Set(['P', 'STRONG', 'B', 'EM', 'I', 'CODE', 'BR', 'UL', 'OL', 'LI', 'H3', 'H4', 'SPAN', 'PRE', 'DIV']);

function sanitizeInto(container, htmlString) {
  container.innerHTML = '';
  const raw = String(htmlString ?? '').trim();
  if (!raw) return;
  const doc = new DOMParser().parseFromString(raw, 'text/html');
  function cloneClean(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return document.createTextNode(node.textContent);
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return null;
    if (!ALLOWED_TAGS.has(node.tagName)) {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach(c => {
        const cleaned = cloneClean(c);
        if (cleaned) frag.appendChild(cleaned);
      });
      return frag;
    }
    const cleanEl = document.createElement(node.tagName.toLowerCase());
    const className = node.getAttribute('class');
    if (className) cleanEl.setAttribute('class', className);
    node.childNodes.forEach(c => {
      const cleaned = cloneClean(c);
      if (cleaned) cleanEl.appendChild(cleaned);
    });
    return cleanEl;
  }
  doc.body.childNodes.forEach(node => {
    const cleaned = cloneClean(node);
    if (cleaned) container.appendChild(cleaned);
  });
}

const PY_KEYWORDS = new Set([
  'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'is', 'not', 'and', 'or',
  'import', 'from', 'as', 'with', 'try', 'except', 'finally', 'raise', 'pass', 'break', 'continue',
  'lambda', 'yield', 'global', 'nonlocal', 'assert', 'del', 'async', 'await'
]);
const PY_TOKEN_RE = /(#.*$)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm;

function highlightPythonSource(codeEl) {
  const source = codeEl.textContent;
  const tokens = [];
  let last = 0;
  let match;
  PY_TOKEN_RE.lastIndex = 0;
  while ((match = PY_TOKEN_RE.exec(source))) {
    const [full, comment, str, number, word] = match;
    if (match.index > last) tokens.push({ text: source.slice(last, match.index), cls: null });
    let cls = null;
    if (comment) cls = 'tok-comment';
    else if (str) cls = 'tok-string';
    else if (number) cls = 'tok-number';
    else if (word) {
      if (PY_KEYWORDS.has(word)) cls = 'tok-keyword';
      else if (['True', 'False', 'None'].includes(word)) cls = 'tok-constant';
      else if (source[match.index + full.length] === '(') cls = 'tok-function';
      else if (/^[A-Z]/.test(word)) cls = 'tok-type';
    }
    tokens.push({ text: full, cls });
    last = match.index + full.length;
  }
  if (last < source.length) tokens.push({ text: source.slice(last), cls: null });

  codeEl.textContent = '';
  for (const token of tokens) {
    if (!token.cls) {
      codeEl.appendChild(document.createTextNode(token.text));
    } else {
      const span = document.createElement('span');
      span.className = token.cls;
      span.textContent = token.text;
      codeEl.appendChild(span);
    }
  }
}

function highlightPythonBlocks(container) {
  container.querySelectorAll('pre code').forEach(highlightPythonSource);
}

function appendInlineCode(parent, text) {
  const parts = String(text).split('`');
  parts.forEach((part, index) => {
    if (!part) return;
    if (index % 2 === 1) {
      const code = document.createElement('code');
      code.textContent = part;
      parent.appendChild(code);
    } else {
      parent.appendChild(document.createTextNode(part));
    }
  });
}

function normalizeStructure(text) {
  let out = text.replace(/\s+(Requisitos técnicos:|Requisitos:|Nota:|Importante:|Recuerda:)/g, '\n\n$1');
  // Solo divide enumeraciones "(1) ... (2) ... (3) ..." completas y en orden.
  const marks = [...out.matchAll(/\((\d+)\)\s+/g)];
  const sequential = marks.length >= 2 && marks.every((m, i) => Number(m[1]) === i + 1);
  if (sequential) {
    out = out.replace(/\s*\((\d+)\)\s+/g, (m, n) => `\n${n}. `);
  }
  return out;
}

function setStructuredText(element, rawText) {
  if (!element) return;
  element.innerHTML = '';
  const raw = normalizeStructure(String(rawText ?? '').replace(/\r\n/g, '\n').trim());
  if (!raw) return;

  for (const block of raw.split(/\n{2,}/)) {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    let head = null;
    if (lines.length > 1 && lines.slice(1).every(l => /^(?:\d+[.)]|[-•*])\s+/.test(l))) {
      head = lines.shift();
    }
    const numbered = lines.every(l => /^\d+[.)]\s+/.test(l));
    const bulleted = lines.every(l => /^[-•*]\s+/.test(l));

    if (head) {
      const p = document.createElement('p');
      appendInlineCode(p, head);
      element.appendChild(p);
    }
    if ((numbered || bulleted) && lines.length) {
      const list = document.createElement(numbered ? 'ol' : 'ul');
      for (const line of lines) {
        const li = document.createElement('li');
        appendInlineCode(li, line.replace(/^(?:\d+[.)]|[-•*])\s+/, ''));
        list.appendChild(li);
      }
      element.appendChild(list);
      continue;
    }
    if (head) {
      const p = document.createElement('p');
      lines.forEach((line, i) => {
        if (i) p.appendChild(document.createElement('br'));
        appendInlineCode(p, line);
      });
      element.appendChild(p);
      continue;
    }
    const p = document.createElement('p');
    lines.forEach((line, i) => {
      if (i) p.appendChild(document.createElement('br'));
      appendInlineCode(p, line);
    });
    element.appendChild(p);
  }
}

let speechTimer = null;

function typeSpeech(text) {
  const clean = String(text ?? '').trim();
  if (speechTimer) {
    clearInterval(speechTimer);
    speechTimer = null;
  }
  if (!clean) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    el.lumenSpeech.textContent = clean;
    return;
  }
  el.lumenSpeech.textContent = '';
  let i = 0;
  speechTimer = setInterval(() => {
    i += 1;
    el.lumenSpeech.textContent = clean.slice(0, i);
    if (i >= clean.length) {
      clearInterval(speechTimer);
      speechTimer = null;
    }
  }, 14);
}

function setLumen(mood, text) {
  const src = LUMEN_MOODS[mood] ?? LUMEN_MOODS.habla;
  if (el.lumenSprite.getAttribute('src') !== src) {
    el.lumenSprite.src = src;
  }
  if (typeof text === 'string' && text.trim()) {
    typeSpeech(text);
  }
}

function updateStatsUI() {
  el.heartsCount.textContent = String(state.hearts);
  el.streakCount.textContent = String(state.streak);
  el.xpCount.textContent = `${state.xp} XP`;
  if (state.streak >= 2) {
    el.comboPill.hidden = false;
    el.comboPill.textContent = `🔥 Racha x${state.streak}`;
  } else {
    el.comboPill.hidden = true;
  }

  const total = ALL_LEVELS.length;
  const done = state.completedLevelIds.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  el.courseProgressBar.style.width = `${pct}%`;
  el.courseProgressText.textContent = `${done} / ${total}`;
}

function updateUnitProgress() {
  const level = currentLevel();
  if (!level) return;
  const track = currentTrack();
  const lessonCount = level.lesson.length;
  const quizCount = level.quiz.length;
  const totalUnits = lessonCount + 1 + quizCount;
  const prefix = `${track.shortTitle} · Nivel ${level.levelId}`;
  let current = 1;
  let label = `${prefix} · Aprender`;

  if (state.mode === 'lesson') {
    current = state.lessonIndex + 1;
    label = `${prefix} · Lección ${current}/${lessonCount}`;
  } else if (state.mode === 'challenge') {
    current = lessonCount + 1;
    label = `${prefix} · ${level.isExam ? 'Examen' : 'Reto Código'}`;
  } else {
    current = lessonCount + 1 + state.quizIndex + 1;
    label = `${prefix} · Quiz ${state.quizIndex + 1}/${quizCount}`;
  }

  const pct = Math.min(100, Math.round((current / Math.max(1, totalUnits)) * 100));
  el.unitProgressLabel.textContent = label;
  el.unitProgressBar.style.width = `${pct}%`;
}

function completedInTrack(track) {
  return track.levels.reduce((acc, level) => acc + (state.completedLevelIds.includes(level.id) ? 1 : 0), 0);
}

function renderTrackTabs() {
  if (!el.trackTabs) return;
  el.trackTabs.innerHTML = '';
  TRACKS.forEach(track => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cp-track-tab';
    btn.dataset.trackId = track.id;
    btn.setAttribute('role', 'tab');
    const isActive = track.id === state.trackId;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.classList.toggle('active', isActive);
    btn.style.setProperty('--track-accent', track.accent);
    btn.title = track.title;

    const dot = document.createElement('span');
    dot.className = 'cp-track-dot';
    dot.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'cp-track-tab-label';
    label.textContent = track.shortTitle;

    const count = document.createElement('span');
    count.className = 'cp-track-count';
    count.textContent = `${completedInTrack(track)}/${track.levels.length}`;

    btn.append(dot, label, count);
    btn.addEventListener('click', () => loadTrack(track.id));
    el.trackTabs.appendChild(btn);
  });
}

function renderSidebar() {
  renderTrackTabs();
  const track = currentTrack();
  if (el.trackTitle) el.trackTitle.textContent = track.title;
  if (el.trackTagline) el.trackTagline.textContent = track.tagline;
  el.levelList.innerHTML = '';
  track.levels.forEach((lvl, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cp-topic-btn';
    const isActive = lvl.id === state.levelId;
    const isDone = state.completedLevelIds.includes(lvl.id);
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('completed', isDone);
    btn.classList.toggle('is-exam', Boolean(lvl.isExam));
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');

    const num = document.createElement('span');
    num.className = 'cp-lvl-num';
    num.textContent = isDone ? '✓' : String(idx + 1).padStart(2, '0');

    const name = document.createElement('span');
    name.className = 'cp-lvl-name';
    name.textContent = lvl.title.replace(/:\s.*$/, '');

    btn.append(num, name);

    if (lvl.isExam) {
      const examTag = document.createElement('span');
      examTag.className = 'cp-lvl-exam';
      examTag.textContent = 'EX';
      examTag.title = 'Prueba situacional (examen)';
      btn.append(examTag);
    }

    btn.addEventListener('click', () => loadLevel(lvl.id));
    el.levelList.appendChild(btn);
  });
}

function setRunState(kind, text) {
  el.runState.dataset.state = kind;
  el.runState.textContent = text;
}

function setConsoleOpen(open) {
  if (!el.consoleOutput) return;
  el.consoleOutput.hidden = !open;
  el.consoleSection?.classList.toggle('is-collapsed', !open);
}

function appendConsole(text, tone = 'info') {
  const line = document.createElement('div');
  line.textContent = text;
  if (tone === 'error') line.style.color = '#f87171';
  else if (tone === 'ok') line.style.color = '#6ee7b7';
  else if (tone === 'muted') line.style.color = '#94a3b8';
  else line.style.color = '#e2e8f0';
  el.consoleOutput.appendChild(line);
  el.consoleOutput.scrollTop = el.consoleOutput.scrollHeight;
  setConsoleOpen(true);
}

function setMode(nextMode) {
  const level = currentLevel();
  let mode = ['lesson', 'challenge', 'quiz'].includes(nextMode) ? nextMode : 'lesson';
  if (level?.isExam && mode === 'lesson') mode = 'challenge';
  state.mode = mode;

  el.tabLesson.classList.toggle('active', state.mode === 'lesson');
  el.tabLesson.setAttribute('aria-selected', state.mode === 'lesson' ? 'true' : 'false');
  el.tabChallenge.classList.toggle('active', state.mode === 'challenge');
  el.tabChallenge.setAttribute('aria-selected', state.mode === 'challenge' ? 'true' : 'false');
  el.tabQuiz.classList.toggle('active', state.mode === 'quiz');
  el.tabQuiz.setAttribute('aria-selected', state.mode === 'quiz' ? 'true' : 'false');

  el.panelLesson.hidden = state.mode !== 'lesson';
  el.panelChallenge.hidden = state.mode !== 'challenge';
  el.panelQuiz.hidden = state.mode !== 'quiz';

  if (state.mode === 'lesson') {
    renderLessonCard();
  } else if (state.mode === 'challenge') {
    renderChallengePanel();
  } else {
    editor?.clearHighlight();
    renderQuizCard();
  }

  updateUnitProgress();
}

function renderTourStep() {
  const level = currentLevel();
  const card = level?.lesson?.[state.lessonIndex];
  const steps = card?.tourSteps ?? [];

  if (steps.length === 0) {
    el.tourBox.hidden = true;
    editor?.clearHighlight();
    return;
  }

  el.tourBox.hidden = false;
  const clamped = Math.max(0, Math.min(steps.length - 1, state.tourIndex));
  state.tourIndex = clamped;
  const step = steps[clamped];

  el.tourLinePill.textContent = `Línea ${step.line}`;
  el.tourCounter.textContent = `Paso ${clamped + 1} / ${steps.length}`;
  sanitizeInto(el.tourText, step.text);
  el.tourPrev.disabled = clamped === 0;
  el.tourNext.textContent = clamped >= steps.length - 1 ? 'Tour completo ✓' : 'Siguiente línea →';
  el.tourNext.disabled = clamped >= steps.length - 1;

  editor?.highlightLine(step.line, 'explain');
  setLumen('explica');
}

function renderLessonDiagram(card) {
  const diagram = card?.diagrama;
  const hasDiagram = Boolean(diagram?.antes?.codigo && diagram?.despues?.codigo);

  if (el.lessonDiagram) {
    el.lessonDiagram.innerHTML = '';
    el.lessonDiagram.hidden = !hasDiagram;
    if (hasDiagram) {
      const antes = document.createElement('div');
      antes.className = 'cp-diagram-col';
      const antesLabel = document.createElement('span');
      antesLabel.className = 'cp-diagram-label';
      antesLabel.textContent = diagram.antes.etiqueta ?? 'Antes:';
      const antesCode = document.createElement('code');
      antesCode.className = 'cp-diagram-code';
      antesCode.textContent = diagram.antes.codigo;
      antes.append(antesLabel, antesCode);

      const arrow = document.createElement('span');
      arrow.className = 'cp-diagram-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';

      const despues = document.createElement('div');
      despues.className = 'cp-diagram-col';
      const despuesLabel = document.createElement('span');
      despuesLabel.className = 'cp-diagram-label';
      despuesLabel.textContent = diagram.despues.etiqueta ?? 'Después:';
      const despuesCode = document.createElement('code');
      despuesCode.className = 'cp-diagram-code cp-diagram-code-after';
      despuesCode.textContent = diagram.despues.codigo;
      despues.append(despuesLabel, despuesCode);

      el.lessonDiagram.append(antes, arrow, despues);
    }
  }

  if (el.lessonClave) {
    const clave = typeof card?.clave === 'string' ? card.clave.trim() : '';
    el.lessonClave.hidden = !clave;
    el.lessonClaveText.textContent = clave;
  }
}

function renderLessonCard() {
  const level = currentLevel();
  const lessons = level?.lesson ?? [];
  const clamped = Math.max(0, Math.min(lessons.length - 1, state.lessonIndex));
  state.lessonIndex = clamped;
  const card = lessons[clamped];

  el.lessonTitle.textContent = card.title;
  el.lessonCounter.textContent = `${clamped + 1} / ${lessons.length}`;
  sanitizeInto(el.lessonBody, card.dialogo);
  highlightPythonBlocks(el.lessonBody);
  renderLessonDiagram(card);

  el.lessonPrev.disabled = clamped === 0;
  el.lessonNext.textContent = clamped >= lessons.length - 1 ? '¡Ir al Reto de Código! →' : 'Continuar →';

  setLumen(card.codigo ? 'explica' : 'habla', getVozLine(level.id, clamped, card));

  if (card.codigo) {
    el.codeFilename.textContent = `ejemplo_${level.trackId.toLowerCase()}_${String(level.levelId).padStart(2, '0')}_${clamped + 1}.py`;
    editor.setValue(card.codigo, true);
    state.tourIndex = 0;
    renderTourStep();
  } else {
    el.tourBox.hidden = true;
    editor?.clearHighlight();
    el.codeFilename.textContent = `nivel_${String(level.levelId).padStart(2, '0')}.py`;
    editor.setValue('');
  }
  updateUnitProgress();
}

function renderChallengeTests(results = null) {
  const level = currentLevel();
  const challenge = level?.challenge;
  el.challengeTests.innerHTML = '';

  if (!results || results.length === 0) {
    const li = document.createElement('li');
    li.className = 'cp-test-item cp-test-idle';
    li.textContent = challenge?.setupCode
      ? 'Pulsa "Ejecutar ▶" en el editor: el entorno de pruebas se prepara y se limpia solo.'
      : 'Pulsa "Ejecutar ▶" en el editor para comprobar tu solución en Python real.';
    el.challengeTests.appendChild(li);
    return;
  }

  results.forEach(item => {
    const li = document.createElement('li');
    li.className = `cp-test-item ${item.ok ? 'cp-test-pass' : 'cp-test-fail'}`;
    const icon = document.createElement('span');
    icon.textContent = item.ok ? '✓' : '✗';
    const label = document.createElement('span');
    label.textContent = item.ok ? item.label : `${item.label} — ${item.detail}`;
    li.append(icon, label);
    el.challengeTests.appendChild(li);
  });
}

function renderExamBrief(level) {
  const exam = level?.exam || {};
  if (!el.examBrief) return;
  el.examBrief.hidden = !level?.isExam;
  if (!level?.isExam) return;

  setStructuredText(el.examScenario, exam.scenario || '');
  el.examCriteria.innerHTML = '';
  (exam.criteria || []).forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    el.examCriteria.appendChild(li);
  });
  el.examRestrictions.innerHTML = '';
  (exam.restrictions || []).forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    el.examRestrictions.appendChild(li);
  });
}

function applyExamMode(level) {
  const isExam = Boolean(level?.isExam);
  el.tabLesson.hidden = isExam;
  el.challengeBackLesson.hidden = isExam;
  el.hintButton.hidden = isExam;
  el.hintText.hidden = true;
  el.hintText.textContent = '';
  document.body.classList.toggle('cp-exam-mode', isExam);
  renderExamBrief(level);
}

function renderChallengePanel() {
  const level = currentLevel();
  const challenge = level?.challenge;
  if (!challenge) {
    el.challengeTitle.textContent = 'Reto en preparación';
    el.challengePrompt.textContent = 'Este nivel todavía no tiene reto configurado.';
    el.challengeTests.innerHTML = '';
    return;
  }
  const isSolved = state.solvedChallengeIds.includes(level.id);

  el.challengeTitle.textContent = challenge.title;
  setStructuredText(el.challengePrompt, challenge.prompt);
  el.challengeBadge.textContent = isSolved ? 'Completado ✓' : (level.isExam ? 'Examen' : 'Pendiente');
  el.challengeBadge.classList.toggle('done', isSolved);
  el.hintText.hidden = true;
  el.hintText.textContent = '';

  el.codeFilename.textContent = `reto_${level.trackId.toLowerCase()}_${String(level.levelId).padStart(2, '0')}.py`;
  const draft = state.drafts[level.id] ?? challenge.starter;
  editor.setValue(draft);
  editor?.clearHighlight();

  renderChallengeTests(state.lastTestResults);

  if (level.isExam) {
    setLumen('presenta', 'Examen: sin teoría y sin pistas. Lee los criterios, resuelve el caso real y comprueba.');
  } else {
    setLumen(
      isSolved ? 'victoria' : 'presenta',
      isSolved
        ? '¡Este reto ya lo superaste! Puedes mejorarlo o pasar al Quiz.'
        : 'Ahora te toca escribir Python de verdad. Lee el reto y pulsa Ejecutar ▶.'
    );
  }
}

function renderQuizCard() {
  const level = currentLevel();
  const quiz = level?.quiz ?? [];
  const clamped = Math.max(0, Math.min(quiz.length - 1, state.quizIndex));
  state.quizIndex = clamped;
  const q = quiz[clamped];

  el.quizCounter.textContent = `${clamped + 1} / ${quiz.length}`;
  el.quizQuestion.textContent = q.question;
  el.quizFeedback.hidden = true;
  el.quizFeedback.className = 'cp-quiz-feedback';
  el.quizCheck.hidden = false;
  el.quizCheck.disabled = state.quizSelected === null;
  el.quizNext.hidden = true;
  el.nextLevelBtn.hidden = true;

  el.quizDots.innerHTML = '';
  quiz.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'cp-q-dot';
    if (state.quizResults[i] === true) dot.classList.add('ok');
    else if (state.quizResults[i] === false) dot.classList.add('bad');
    if (i === clamped) dot.classList.add('active');
    el.quizDots.appendChild(dot);
  });

  el.quizOptions.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cp-quiz-opt';
    if (state.quizSelected === idx) btn.classList.add('selected');

    const num = document.createElement('span');
    num.className = 'cp-opt-idx';
    num.textContent = String(idx + 1);

    const text = document.createElement('span');
    text.className = 'cp-opt-text';
    text.textContent = opt;

    btn.append(num, text);
    btn.addEventListener('click', () => {
      if (state.quizChecked) return;
      state.quizSelected = idx;
      [...el.quizOptions.children].forEach((child, cIdx) => {
        child.classList.toggle('selected', cIdx === idx);
      });
      el.quizCheck.disabled = false;
    });
    el.quizOptions.appendChild(btn);
  });

  if (!state.quizChecked) {
    setLumen('pensando', `Pregunta ${clamped + 1}: elige la respuesta correcta.`);
  }
}

function checkQuizAnswer() {
  if (state.quizSelected === null || state.quizChecked) return;
  const level = currentLevel();
  const quiz = level?.quiz ?? [];
  const q = quiz[state.quizIndex];
  const chosenText = q.options[state.quizSelected];
  const isCorrect = chosenText === q.answer;

  state.quizChecked = true;
  state.quizResults[state.quizIndex] = isCorrect;

  [...el.quizOptions.children].forEach((btn, idx) => {
    const optText = q.options[idx];
    btn.disabled = true;
    if (optText === q.answer) btn.classList.add('correct');
    else if (idx === state.quizSelected && !isCorrect) btn.classList.add('wrong');
  });

  el.quizFeedback.hidden = false;
  if (isCorrect) {
    state.xp += 15;
    state.streak += 1;
    el.quizFeedback.classList.add('ok');
    el.quizFeedback.textContent = '¡Correcto! +15 XP';
    const praise = PRAISE_LINES[state.quizIndex % PRAISE_LINES.length];
    setLumen('feliz', praise);
  } else {
    state.streak = 0;
    state.hearts -= 1;
    el.quizFeedback.classList.add('bad');
    el.quizFeedback.textContent = `Respuesta correcta: "${q.answer}"`;
    if (state.hearts <= 0) {
      state.hearts = 5;
      setLumen('sorpresa', '¡Se acabaron las vidas! Te recargo los 5 corazones y seguimos.');
    } else {
      setLumen('enfadada', 'Casi... la respuesta correcta está justo debajo, léela bien.');
    }
  }

  saveState();
  updateStatsUI();

  el.quizCheck.hidden = true;
  if (state.quizIndex >= quiz.length - 1) {
    completeCurrentLevel();
  } else {
    el.quizNext.hidden = false;
  }

  renderQuizDotsOnly();
}

function renderQuizDotsOnly() {
  const quiz = currentLevel()?.quiz ?? [];
  el.quizDots.innerHTML = '';
  quiz.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'cp-q-dot';
    if (state.quizResults[i] === true) dot.classList.add('ok');
    else if (state.quizResults[i] === false) dot.classList.add('bad');
    if (i === state.quizIndex) dot.classList.add('active');
    el.quizDots.appendChild(dot);
  });
}

function completeCurrentLevel() {
  const level = currentLevel();
  if (!level) return;
  if (!state.completedLevelIds.includes(level.id)) {
    state.completedLevelIds.push(level.id);
    state.xp += 50;
  }
  saveState();
  updateStatsUI();
  renderSidebar();

  const okCount = state.quizResults.filter(Boolean).length;
  const total = level.quiz?.length ?? 0;
  setLumen('victoria', `¡Nivel ${level.levelId} completado (${okCount}/${total} aciertos)! +50 XP de bono.`);

  const track = currentTrack();
  const hasNext = state.levelIndex < track.levels.length - 1;
  el.nextLevelBtn.hidden = !hasNext;
}

function resolveLevel(target) {
  if (typeof target === 'string') return getLevelById(target);
  const numeric = Number(target);
  if (!Number.isInteger(numeric)) return null;
  return getLevelByPosition(state.trackId, numeric) || getLevelById(legacyIndexToLevelId(numeric));
}

function loadTrack(trackId) {
  const track = getTrack(trackId);
  if (!track) return;
  state.trackId = track.id;
  const target = track.levels.find(level => !state.completedLevelIds.includes(level.id)) || track.levels[0];
  loadLevel(target.id);
}

function loadLevel(target) {
  const level = resolveLevel(target);
  if (!level) return;
  state.levelId = level.id;
  state.trackId = level.trackId;
  state.levelIndex = level.index;
  state.lessonIndex = 0;
  state.tourIndex = 0;
  state.hintIndex = 0;
  state.quizIndex = 0;
  state.quizSelected = null;
  state.quizChecked = false;
  state.quizResults = [];
  state.lastTestResults = null;

  el.levelBadge.textContent = level.isExam
    ? `Nivel ${String(level.levelId).padStart(2, '0')} · Examen`
    : `Nivel ${String(level.levelId).padStart(2, '0')}`;
  el.levelTitle.textContent = level.title;
  el.consoleOutput.textContent = '';
  setConsoleOpen(true);
  setRunState('idle', state.pythonReady ? 'Listo' : 'Cargando...');

  applyExamMode(level);
  saveState();
  renderSidebar();
  updateStatsUI();
  setMode(level.isExam ? 'challenge' : 'lesson');
  document.querySelectorAll('.cp-duo-card').forEach(card => { card.scrollTop = 0; });
}

async function runCode() {
  if (state.running) return;
  const level = currentLevel();
  const source = editor.getValue();
  const isChallenge = state.mode === 'challenge';
  const challenge = isChallenge ? level?.challenge : null;

  if (isChallenge && level) {
    state.drafts[level.id] = source;
    saveState();
  }

  state.running = true;
  el.runCodeBtn.disabled = true;
  editor?.clearHighlight();
  el.consoleOutput.textContent = '';
  setConsoleOpen(true);
  setRunState('running', 'Ejecutando...');
  setLumen('pensando', 'Ejecutando tu código en Python...');

  try {
    const res = await runner.execute({
      code: source,
      inputs: ['Steven', '17', 'Python'],
      testCode: isChallenge ? (challenge?.testCode ?? '') : '',
      setupCode: isChallenge ? (challenge?.setupCode ?? '') : '',
      cleanupCode: isChallenge ? (challenge?.cleanupCode ?? '') : ''
    });

    if (!res.ok) {
      const err = res.error;
      setRunState('error', err?.name || 'Error');
      appendConsole(`${err?.name ?? 'Error'}: ${err?.message ?? 'Fallo en Python'}`, 'error');
      if (err?.explanation) appendConsole(err.explanation, 'muted');
      if (Number.isFinite(err?.line)) {
        editor?.highlightLine(err.line, 'error');
      }
      setLumen('nerviosa', 'Ups, tu código no llegó a correr. El error exacto está en la consola.');
      if (isChallenge) {
        state.lastTestResults = null;
        renderChallengeTests(null);
      }
      return;
    }

    if (isChallenge) {
      const tests = res.tests ?? [];
      state.lastTestResults = tests;
      renderChallengeTests(tests);

      const passedAll = tests.length > 0 && tests.every(t => t.ok);
      if (passedAll) {
        setRunState('success', level.isExam ? '¡Examen superado!' : '¡Reto aprobado!');
        appendConsole('✓ Todas las pruebas automáticas pasaron.', 'ok');
        if (!state.solvedChallengeIds.includes(level.id)) {
          state.solvedChallengeIds.push(level.id);
          state.xp += 30;
          state.streak += 1;
        }
        el.challengeBadge.textContent = 'Completado ✓';
        el.challengeBadge.classList.add('done');
        saveState();
        updateStatsUI();
        renderSidebar();
        setLumen('victoria', level.isExam
          ? '¡Prueba situacional superada! Sin trampas y con los casos difíciles resueltos.'
          : '¡Perfecto! Pasaste todas las pruebas reales. Ahora vamos al Quiz rápido.');
      } else {
        setRunState('error', 'Falta ajustar');
        const firstFail = tests.find(t => !t.ok);
        const restrictionFail = tests.find(t => !t.ok && String(t.label).startsWith('Restricción'));
        if (restrictionFail) {
          setLumen('enfadada', 'Ojo con el enunciado: revisa abajo la prueba que se ha quedado en rojo.');
        } else {
          setLumen('nerviosa', 'Casi lo tienes. Mira abajo qué prueba se ha quedado en rojo.');
        }
      }
    } else {
      setRunState('success', 'Ejecutado');
      if (!el.consoleOutput.textContent.trim()) {
        appendConsole('(El código corrió sin errores ni salida impresa)', 'muted');
      }
      setLumen('feliz', '¡Ejecutado! Mira el resultado en la consola.');
    }
  } finally {
    state.running = false;
    el.runCodeBtn.disabled = false;
  }
}

function showHint() {
  const level = currentLevel();
  if (level?.isExam) {
    setLumen('enfadada', 'Este es un examen: no hay pistas. Confía en lo que ya sabes y lee el enunciado.');
    return;
  }
  const challenge = level?.challenge;
  const source = editor.getValue().trim();
  const hints = challenge?.hints ?? [];

  if (!source || source === (challenge?.starter ?? '').trim()) {
    const text = hints[0] ?? 'Lee el enunciado del reto y empieza escribiendo la primera instrucción.';
    el.hintText.textContent = text;
    el.hintText.hidden = false;
    setLumen('explica', 'Te dejo una pista aquí abajo; mírala y vuelve a intentarlo.');
    return;
  }

  const idx = state.hintIndex % Math.max(1, hints.length);
  const text = hints[idx] ?? 'Revisa los nombres exactos de variables o funciones que pide el reto.';
  state.hintIndex += 1;
  el.hintText.textContent = `Pista ${idx + 1}/${hints.length}: ${text}`;
  el.hintText.hidden = false;
  setLumen('explica', `Pista ${idx + 1} de ${hints.length}: la tienes abajo.`);
}

function resetCode() {
  const level = currentLevel();
  if (state.mode === 'challenge') {
    const challenge = level?.challenge;
    editor.setValue(challenge?.starter ?? '');
    if (level) {
      state.drafts[level.id] = challenge?.starter ?? '';
      saveState();
    }
    state.lastTestResults = null;
    renderChallengeTests(null);
    setLumen('neutral', 'Código del reto restablecido. ¡Vamos de nuevo!');
  } else {
    const card = level?.lesson?.[state.lessonIndex];
    if (card?.codigo) {
      editor.setValue(card.codigo);
      setLumen('neutral', 'Ejemplo de la lección restaurado.');
    } else {
      editor.setValue('# Escribe y prueba Python libremente aquí\nprint("Hola Python")\n');
    }
  }
  editor?.clearHighlight();
  setRunState('idle', 'Listo');
}

function setupLumenSprite() {
  const img = el.lumenSprite;
  const art = el.guideArt;
  const onOk = () => { art.classList.add('has-sprite'); art.classList.remove('missing'); img.classList.remove('missing'); };
  const onErr = () => { art.classList.add('missing'); art.classList.remove('has-sprite'); img.classList.add('missing'); };
  img.addEventListener('load', onOk);
  img.addEventListener('error', onErr);
  if (img.complete) {
    if (img.naturalWidth > 0) onOk();
    else onErr();
  }
}

function setupEvents() {
  el.tabLesson.addEventListener('click', () => setMode('lesson'));
  el.tabChallenge.addEventListener('click', () => setMode('challenge'));
  el.tabQuiz.addEventListener('click', () => setMode('quiz'));

  el.tourPrev.addEventListener('click', () => {
    state.tourIndex -= 1;
    renderTourStep();
  });
  el.tourNext.addEventListener('click', () => {
    state.tourIndex += 1;
    renderTourStep();
  });
  el.tryExampleBtn.addEventListener('click', runCode);

  el.lessonPrev.addEventListener('click', () => {
    state.lessonIndex -= 1;
    renderLessonCard();
  });
  el.lessonNext.addEventListener('click', () => {
    const total = currentLevel()?.lesson?.length ?? 0;
    if (state.lessonIndex >= total - 1) {
      setMode('challenge');
    } else {
      state.lessonIndex += 1;
      renderLessonCard();
    }
  });

  el.hintButton.addEventListener('click', showHint);
  el.challengeBackLesson.addEventListener('click', () => setMode('lesson'));
  el.challengeToQuiz.addEventListener('click', () => setMode('quiz'));

  el.quizCheck.addEventListener('click', checkQuizAnswer);
  el.quizNext.addEventListener('click', () => {
    state.quizIndex += 1;
    state.quizSelected = null;
    state.quizChecked = false;
    renderQuizCard();
    updateUnitProgress();
  });
  el.nextLevelBtn.addEventListener('click', () => {
    const track = currentTrack();
    const next = track.levels[state.levelIndex + 1];
    if (next) loadLevel(next.id);
  });

  el.runCodeBtn.addEventListener('click', runCode);
  el.resetCodeBtn.addEventListener('click', resetCode);
  el.clearConsoleBtn.addEventListener('click', () => {
    el.consoleOutput.textContent = '';
  });

  el.openDictBtn.addEventListener('click', () => el.dictDialog.showModal());
  el.sidebarCloseBtn?.addEventListener('click', () => setSidebarCollapsed(true));
  el.sidebarOpenBtn?.addEventListener('click', () => setSidebarCollapsed(false));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  });

  window.addEventListener('pagehide', () => runner?.destroy());
}

function init() {
  loadState();
  updateDayCounter();
  setSidebarCollapsed(state.sidebarCollapsed, false);
  setupLumenSprite();
  setupEvents();

  editor = createEditor({
    textarea: document.getElementById('python-code'),
    monacoHost: document.getElementById('monaco-host'),
    theme: 'sakura-night',
    fontSize: 14,
    lineHeight: 24,
    onChange: (value) => {
      if (state.mode === 'challenge' && state.levelId) {
        state.drafts[state.levelId] = value;
        saveState();
      }
    }
  });
  editor.setLanguage('python');

  runner = createPythonAcademyRunner({
    onEvent: (event) => {
      if (event.type === 'ready') {
        state.pythonReady = true;
        if (el.runState.dataset.state === 'idle') setRunState('idle', 'Listo');
      } else if (event.type === 'stdout') {
        appendConsole(event.text, 'info');
      } else if (event.type === 'stderr') {
        appendConsole(event.text, 'error');
      } else if (event.type === 'runtime-error') {
        appendConsole(event.message, 'error');
        setRunState('error', 'Error runtime');
      }
    }
  });

  loadLevel(state.levelId);

  window.cursoPython = {
    editor,
    runner,
    get state() { return state; },
    loadLevel,
    loadLevelById: (id) => loadLevel(id),
    loadTrack,
    setMode,
    runCode,
    setSidebarCollapsed,
    getTrack: (id) => getTrack(id),
    getLevel: (id) => getLevelById(id),
    currentLevel,
    TRACKS,
    LEVELS_COUNT: ALL_LEVELS.length
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
