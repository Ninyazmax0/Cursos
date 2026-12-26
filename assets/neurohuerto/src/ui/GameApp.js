import { EventBus } from '../core/EventBus.js';
import { GameEngine } from '../core/GameEngine.js';
import { PythonRunner } from '../runtime/PythonRunner.js';
import { CanvasRenderer } from '../renderer/CanvasRenderer.js';
import { CodeEditor } from '../editor/CodeEditor.js';
import { AudioSystem } from '../audio/AudioSystem.js';

const STORAGE_CODE_KEY = 'neurohuerto.code.v1';
const $ = (root, selector) => root.querySelector(selector);
const safeText = (value) => String(value ?? '');

function conditionLabel(condition) {
  switch (condition.kind) {
    case 'plantWet': return `Humedad de ${condition.id}: ${condition.min}+`;
    case 'allPlantsWet': return `Todas las plantas: ${condition.min}+ de humedad`;
    case 'doorOpen': return `Abrir ${condition.id}`;
    case 'switchOn': return `Activar ${condition.id}`;
    case 'itemCollected': return `Recoger ${condition.id}`;
    case 'inventoryHas': return `Inventario: ${condition.id}`;
    case 'playerAt': return `Llegar a (${condition.x}, ${condition.y})`;
    case 'energyAtLeast': return `Conservar ${condition.value}+ de energía`;
    default: return 'Completar el objetivo';
  }
}

export class GameApp {
  constructor(container, worlds, options = {}) {
    this.container = container;
    this.worlds = worlds;
    this.options = options;
    this.events = new EventBus();
    this.engine = new GameEngine(worlds);
    this.runner = new PythonRunner({
      runtimeBaseUrl: options.runtimeBaseUrl,
      timeoutMs: options.executionTimeoutMs ?? 12000,
      actionDelay: options.actionDelay ?? 0.18,
    });
    this.renderer = null;
    this.editor = null;
    this.audio = new AudioSystem();
    this.runHadError = false;
    this.currentWorld = worlds[0];
    this.currentHint = 0;
    this.stepMode = false;
    this.stepQueue = [];
    this.workerFinished = false;
    this.executionActive = false;
    this.executionStartedAt = 0;
    this.logEntries = [];
    this.initialized = false;
    this.disposers = [];
    this.#buildShell();
    this.#connectEngine();
    this.#connectRunner();
  }

  async mount() {
    const atlasUrl = this.options.atlasUrl ?? new URL('../assets/world-atlas.png', import.meta.url).href;
    const explorerUrl = this.options.explorerSpriteUrl ?? new URL('../assets/explorer-walk.png', import.meta.url).href;
    this.renderer = new CanvasRenderer($(this.container, '[data-scene]'), atlasUrl, explorerUrl);
    this.#setZoom(this.renderer.zoom);
    this.editor = new CodeEditor($(this.container, '[data-editor]'), {
      value: this.#savedCode('sprout_01') ?? this.engine.levels[0].starterCode,
      onChange: (code) => {
        this.#saveCode(this.engine.mission?.id, code);
        this.events.emit('codeChange', { levelId: this.engine.mission?.id, code });
      },
      onRun: () => this.execute({ stepByStep: false }),
    });
    this.#wireUi();
    const initialId = this.options.initialLevel ?? 'sprout_01';
    try { this.loadLevel(initialId, { initial: true }); }
    catch { this.loadLevel('sprout_01', { initial: true }); }
    this.#renderWorlds();
    this.#renderMissionList();
    this.#renderStats();
    this.#setStatus('loading', 'Preparando Python…');
    this.initialized = true;
    return this;
  }

  #buildShell() {
    this.container.classList.add('nh-game-root');
    this.container.innerHTML = `
      <div class="nh-app">
        <header class="nh-topbar">
          <div class="nh-brand">
            <span class="brand-mark"><span></span><span></span><span></span><span></span></span>
            <div><strong>NEUROHUERTO</strong><small>LABORATORIO DE CÓDIGO VIVO</small></div>
          </div>
          <div class="topbar-center"><span class="live-indicator"></span><span>EXPLORACIÓN ACTIVA</span><span class="topbar-divider"></span><span class="topbar-world" data-world-short>EL PRIMER BROTE</span></div>
          <div class="topbar-right">
            <div class="xp-pill"><span class="xp-spark">✳</span><strong data-xp>0</strong><small>XP</small></div>
            <button class="icon-button audio-button" type="button" data-audio title="Activar música y efectos" aria-label="Activar música y efectos" aria-pressed="false">♫</button>
            <button class="icon-button" type="button" data-export title="Exportar progreso" aria-label="Exportar progreso">⇧</button>
            <button class="icon-button" type="button" data-import title="Importar progreso" aria-label="Importar progreso">⇩</button>
            <input type="file" data-import-file accept="application/json,.json" hidden>
          </div>
        </header>
        <main class="nh-layout">
          <aside class="mission-rail">
            <div class="rail-heading"><span>01 / MAPA DE APRENDIZAJE</span><span class="rail-orbit">◌</span></div>
            <div class="world-list" data-world-list></div>
            <div class="rail-divider"></div>
            <div class="mission-list-head"><span>MISIONES</span><span data-world-count>0 / 4</span></div>
            <div class="mission-list" data-mission-list></div>
            <div class="profile-mini">
              <div class="profile-icon"><span>✦</span></div>
              <div class="profile-copy"><strong>Explorador del huerto</strong><small data-completion>0 de 16 misiones</small></div>
              <div class="profile-progress"><div data-total-progress></div></div>
            </div>
          </aside>

          <section class="center-stack">
            <section class="stage-panel">
              <div class="panel-topline">
                <div><span class="eyebrow">ZONA DE EXPERIMENTACIÓN</span><h1 data-stage-title>El primer brote</h1></div>
                <div class="stage-metrics"><span class="metric-chip"><i class="metric-dot energy-dot"></i><span data-energy>8</span><small>ENERGÍA</small></span><span class="metric-chip"><i class="metric-dot pulse-dot"></i><span data-position>02 · 06</span><small>POSICIÓN</small></span></div>
              </div>
              <div class="scene-frame">
                <canvas data-scene aria-label="Escenario interactivo de Neurohuerto"></canvas>
                <div class="scene-corner scene-corner-left"><span class="scene-live-dot"></span><span data-scene-status>SIMULACIÓN EN ESPERA</span></div>
                <div class="scene-corner scene-corner-right scene-zoom-control">
                  <button type="button" data-zoom-out aria-label="Alejar escenario" title="Alejar">−</button>
                  <span data-zoom-level>100%</span>
                  <button type="button" data-zoom-in aria-label="Acercar escenario" title="Acercar">+</button>
                </div>
                <div class="scene-quest-overlay"><span>OBJETIVO ACTIVO</span><strong data-scene-quest>Restaurar el jardín</strong><i><b data-scene-goal-bar></b></i></div>
                <div class="scene-compass"><span>N</span><b>↑</b><small>12 × 8</small></div>
                <div class="scene-toast" data-scene-toast aria-live="polite"></div>
              </div>
              <div class="scene-caption"><span class="caption-icon">⌁</span><span data-scene-caption>El escenario está listo. Tu código decidirá qué sucede.</span><span class="scene-caption-right" data-goal-progress>0 / 1 objetivos</span></div>
            </section>

            <section class="code-panel">
              <div class="code-panel-heading">
                <div class="code-heading-copy"><span class="eyebrow">02 / CONSOLA DE PROGRAMACIÓN</span><h2>Escribe el comportamiento</h2></div>
                <div class="code-actions">
                  <button class="action-button action-run" type="button" data-run><span class="button-play">▶</span> Ejecutar <kbd>Ctrl ↵</kbd></button>
                  <button class="action-button" type="button" data-step-start title="Ejecutar y revisar cada evento">Paso a paso</button>
                  <button class="action-button action-icon" type="button" data-reset title="Reiniciar misión">↺</button>
                  <button class="action-button action-icon action-stop" type="button" data-stop title="Detener ejecución" disabled>■</button>
                </div>
              </div>
              <div class="editor-mount" data-editor></div>
              <div class="execution-strip">
                <div class="execution-state"><span class="execution-dot" data-execution-dot></span><span data-execution-status>Esperando instrucciones</span></div>
                <button class="step-next" type="button" data-step-next disabled>Avanzar un paso <span>→</span></button>
                <span class="execution-runtime" data-runtime-version>Python WebAssembly</span>
              </div>
              <div class="console-wrap">
                <div class="console-heading"><div><span class="console-chevron">›</span><strong>CONSOLA</strong><span class="console-count" data-console-count>0</span></div><button type="button" data-clear-console>Limpiar</button></div>
                <div class="console-output" data-console aria-live="polite"><div class="console-welcome"><span>●</span> La salida de tu programa aparecerá aquí.</div></div>
              </div>
            </section>
          </section>

          <aside class="inspector-rail">
            <section class="mission-brief card-panel">
              <div class="card-panel-head"><span class="eyebrow">MISIÓN ACTUAL</span><span class="mission-index" data-mission-index>01 / 16</span></div>
              <h2 data-mission-title>Una gota de esperanza</h2>
              <p data-mission-story></p>
              <div class="objective-block"><div class="objective-label"><span>OBJETIVO</span><span class="objective-mark">◎</span></div><p data-objective></p><div class="objective-list" data-objective-list></div></div>
              <button class="hint-button" type="button" data-hint><span>✧</span><span data-hint-label>Revelar pista</span><span class="hint-arrow">↗</span></button>
              <div class="hint-content" data-hint-content hidden></div>
            </section>

            <section class="concept-panel card-panel">
              <div class="card-panel-head"><span class="eyebrow">EN ESTA MISIÓN</span><span class="concept-spark">✳</span></div>
              <h3 data-concept-title>Variables</h3>
              <p data-concept-copy>Guarda información para reutilizarla en tu programa.</p>
              <div class="concept-tags" data-concept-tags></div>
            </section>

            <section class="companion-panel card-panel">
              <div class="companion-header"><span class="eyebrow">COMPAÑERO DE CAMPO</span><span class="companion-status">EN LÍNEA</span></div>
              <div class="companion-row"><div class="robot-avatar"><span class="robot-antenna"></span><span class="robot-eye left"></span><span class="robot-eye right"></span><span class="robot-mouth"></span></div><div><strong>BYTE</strong><small>Guía de sistemas vivos</small></div></div>
              <p data-companion-message>¡Hola! Soy Byte. Tu programa es el control remoto de este mundo. Observa lo que cambia.</p>
            </section>

            <section class="inventory-panel card-panel">
              <div class="card-panel-head"><span class="eyebrow">ESTADO DEL EXPLORADOR</span><span class="inventory-count" data-inventory-count>0 OBJETOS</span></div>
              <div class="inventory-slots" data-inventory></div>
              <div class="energy-track"><div><span>ENERGÍA DEL DRON</span><strong data-energy-wide>8 / 10</strong></div><div class="energy-bar"><span data-energy-bar></span></div></div>
            </section>

            <section class="reward-panel card-panel" data-reward-panel hidden>
              <div class="reward-icon">✦</div><div><strong>¡Misión completada!</strong><p data-reward-copy>Has restaurado un sistema del huerto.</p></div>
              <button type="button" data-next-level>Continuar →</button>
            </section>
          </aside>
        </main>
        <div class="nh-footer"><span>NEUROHUERTO / PROTOTIPO JUGABLE</span><span>PYTHON REAL · MUNDO REACTIVO · 4 MUNDOS / 16 MISIONES</span><span data-footer-status>LOCAL SESSION</span></div>
      </div>`;
  }

  #wireUi() {
    const on = (selector, event, callback) => $(this.container, selector).addEventListener(event, callback);
    on('[data-run]', 'click', () => this.execute({ stepByStep: false }));
    on('[data-step-start]', 'click', () => this.execute({ stepByStep: true }));
    on('[data-step-next]', 'click', () => this.stepForward());
    on('[data-reset]', 'click', () => this.reset());
    on('[data-stop]', 'click', () => this.stop());
    on('[data-hint]', 'click', () => this.revealHint());
    on('[data-zoom-in]', 'click', () => this.#setZoom(this.renderer?.zoomBy(0.08) ?? 1));
    on('[data-zoom-out]', 'click', () => this.#setZoom(this.renderer?.zoomBy(-0.08) ?? 1));
    on('[data-clear-console]', 'click', () => this.clearConsole());
    on('[data-audio]', 'click', async () => {
      const enabled = await this.audio.toggle();
      const button = $('[data-audio]', this.container);
      button.classList.toggle('is-enabled', enabled);
      button.setAttribute('aria-pressed', String(enabled));
      button.title = enabled ? 'Desactivar música y efectos' : 'Activar música y efectos';
      this.#setCompanion(enabled ? 'El ambiente sonoro está activo. Puedes silenciarlo en cualquier momento.' : 'Sonido desactivado. El huerto sigue funcionando con normalidad.');
    });
    on('[data-export]', 'click', () => this.downloadProgress());
    on('[data-import]', 'click', () => $('[data-import-file]', this.container).click());
    on('[data-import-file]', 'change', (event) => this.importProgressFile(event.target.files?.[0]));
    on('[data-next-level]', 'click', () => this.nextLevel());
  }

  #connectEngine() {
    this.disposers.push(this.engine.on('stateChanged', ({ state }) => this.#syncHud(state)));
    this.disposers.push(this.engine.on('goalProgress', (data) => {
      $('[data-goal-progress]', this.container).textContent = `${data.satisfied} / ${data.total} objetivos`;
      this.#renderObjectiveList();
    }));
    this.disposers.push(this.engine.on('action', (data) => {
      this.renderer?.playAction(data.action, data.payload);
      this.audio.playAction(data.action);
      this.events.emit('action', data);
      const label = this.#actionLabel(data.action, data.payload);
      this.#log('action', label);
      this.#setSceneCaption(label);
      if (data.action === 'regar') this.#setCompanion('¡El agua llegó a la planta! Fíjate en cómo cambia su medidor de humedad.');
      if (data.action === 'activar') this.#setCompanion('Circuito activo. Una instrucción ha cambiado el estado del mecanismo.');
      if (data.action === 'abrir') this.#setCompanion('La compuerta se abrió: ahora el mapa tiene un nuevo camino.');
      if (data.action === 'recoger') this.#setCompanion('Recurso guardado. El inventario también forma parte del estado del mundo.');
    }));
    this.disposers.push(this.engine.on('levelCompleted', (data) => this.#onLevelCompleted(data)));
    this.disposers.push(this.engine.on('executionError', (error) => {
      this.runHadError = true;
      if (error.line) this.editor?.setCurrentLine(error.line);
      this.#log('error', `${error.name}${error.line ? ` · línea ${error.line}` : ''}: ${error.message}`);
      this.#log('explain', error.explanation);
      this.#setStatus('error', `Error de Python · ${error.name}`);
      this.events.emit('executionError', error);
    }));
    this.disposers.push(this.engine.on('line', ({ line }) => this.editor?.setCurrentLine(line)));
    this.disposers.push(this.engine.on('stdout', ({ text }) => this.#log('stdout', text)));
    this.disposers.push(this.engine.on('executionDone', ({ actionCount }) => {
      this.events.emit('programFinished', { actionCount, state: this.engine.getState() });
    }));
  }

  #connectRunner() {
    this.disposers.push(this.runner.on('ready', (data) => {
      this.#setStatus('ready', `Python ${data.pythonVersion} listo`);
      $('[data-runtime-version]', this.container).textContent = `CPython ${data.pythonVersion} · WebAssembly`;
      this.events.emit('runtimeReady', data);
    }));
    this.disposers.push(this.runner.on('runtimeError', (data) => {
      this.runHadError = true;
      this.#setStatus('error', 'Motor Python no disponible');
      this.#log('error', `No se pudo iniciar Pyodide: ${data.message}`);
      this.#log('explain', 'Comprueba tu conexión o configura runtimeBaseUrl para servir Pyodide desde tu propio servidor. El escenario y las misiones siguen disponibles.');
      this.events.emit('runtimeError', data);
    }));
    this.disposers.push(this.runner.on('message', (message) => {
      if (this.stepMode && this.executionActive) {
        this.stepQueue.push(message);
        if (message.type === 'done') this.workerFinished = true;
        this.#updateStepUi();
      } else {
        this.#processMessage(message);
      }
    }));
    this.disposers.push(this.runner.on('timeout', (data) => {
      this.#log('error', data.message);
      this.#finishExecution(false);
    }));
    this.disposers.push(this.runner.on('stopped', () => {
      this.stepQueue = [];
      this.workerFinished = false;
      this.#finishExecution(false, 'Ejecución detenida');
    }));
  }

  #renderWorlds() {
    const list = $('[data-world-list]', this.container);
    list.replaceChildren();
    this.worlds.forEach((world, index) => {
      const progress = this.engine.progress.worldProgress(world);
      const unlocked = index === 0 || this.worlds[index - 1].levels.every((level) => this.engine.progress.isCompleted(level.id));
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `world-entry ${world.id === this.currentWorld.id ? 'is-active' : ''} ${unlocked ? '' : 'is-locked'}`;
      button.disabled = !unlocked;
      button.innerHTML = `<span class="world-entry-number">0${index + 1}</span><span class="world-entry-copy"><strong></strong><small></small><i class="world-progress"><span></span></i></span><span class="world-entry-state">${unlocked ? (progress.completed === 4 ? '✓' : `${progress.completed}/4`) : '⌑'}</span>`;
      button.querySelector('strong').textContent = world.title;
      button.querySelector('small').textContent = world.subtitle;
      button.querySelector('.world-progress span').style.width = `${progress.ratio * 100}%`;
      button.addEventListener('click', () => this.selectWorld(world.id));
      list.append(button);
    });
  }

  #renderMissionList() {
    const list = $('[data-mission-list]', this.container);
    list.replaceChildren();
    const progress = this.engine.progress.worldProgress(this.currentWorld);
    $('[data-world-count]', this.container).textContent = `${progress.completed} / ${progress.total}`;
    this.currentWorld.levels.forEach((mission, index) => {
      const unlocked = this.engine.progress.isUnlocked(mission, this.worlds) || mission.id === this.engine.mission?.id;
      const completed = this.engine.progress.isCompleted(mission.id);
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = !unlocked;
      button.className = `mission-entry ${mission.id === this.engine.mission?.id ? 'is-current' : ''} ${completed ? 'is-complete' : ''} ${unlocked ? '' : 'is-locked'}`;
      const number = this.engine.levels.findIndex((item) => item.id === mission.id) + 1;
      button.innerHTML = `<span class="mission-entry-number">${String(index + 1).padStart(2, '0')}</span><span class="mission-entry-name"></span><span class="mission-entry-stars">${completed ? '✦'.repeat(this.engine.progress.data.stars[mission.id] ?? 1) : (unlocked ? '·' : '⌑')}</span>`;
      button.querySelector('.mission-entry-name').textContent = mission.title;
      button.title = `Misión ${number}: ${mission.title}`;
      button.addEventListener('click', () => this.loadLevel(mission.id));
      list.append(button);
    });
  }

  #renderMissionDetails() {
    const mission = this.engine.mission;
    if (!mission) return;
    const index = this.engine.levels.findIndex((item) => item.id === mission.id) + 1;
    $('[data-world-short]', this.container).textContent = this.currentWorld.title.toUpperCase();
    $('[data-stage-title]', this.container).textContent = mission.title;
    $('[data-scene-quest]', this.container).textContent = mission.objective;
    $('[data-mission-title]', this.container).textContent = mission.title;
    $('[data-mission-story]', this.container).textContent = mission.story;
    $('[data-objective]', this.container).textContent = mission.objective;
    $('[data-mission-index]', this.container).textContent = `${String(index).padStart(2, '0')} / 16`;
    $('[data-concept-title]', this.container).textContent = mission.concept.split(' · ')[0];
    $('[data-concept-copy]', this.container).textContent = mission.concept;
    $('[data-concept-tags]', this.container).innerHTML = mission.concept.split(' · ').map((item) => `<span>${item}</span>`).join('');
    $('[data-hint-content]', this.container).hidden = true;
    $('[data-hint-content]', this.container).textContent = '';
    this.currentHint = 0;
    $('[data-hint-label]', this.container).textContent = `Revelar pista · 0/${mission.hints.length}`;
    $('[data-reward-panel]', this.container).hidden = true;
    this.#renderObjectiveList();
    this.#renderStats();
    this.#setCompanion(`Esta misión trabaja ${mission.concept.toLowerCase()}. Prueba una instrucción y observa su consecuencia en el escenario.`);
    this.#setSceneCaption('El escenario está listo. Tu código decidirá qué sucede.');
    this.#renderMissionList();
  }

  #renderObjectiveList() {
    const list = $('[data-objective-list]', this.container);
    if (!list || !this.engine.mission || !this.engine.state) return;
    list.replaceChildren();
    const goals = this.engine.mission.goal?.all ?? [];
    const satisfied = goals.filter((condition) => this.#conditionMet(condition, this.engine.state)).length;
    $('[data-goal-progress]', this.container).textContent = `${satisfied} / ${goals.length} objetivos`;
    $('[data-scene-goal-bar]', this.container).style.width = `${goals.length ? satisfied / goals.length * 100 : 0}%`;
    $('[data-scene-quest]', this.container).classList.toggle('is-complete', goals.length > 0 && satisfied === goals.length);
    goals.forEach((condition) => {
      const done = this.#conditionMet(condition, this.engine.state);
      const item = document.createElement('div');
      item.className = `objective-row ${done ? 'is-done' : ''}`;
      item.innerHTML = `<span class="objective-check">${done ? '✓' : '○'}</span><span></span>`;
      item.querySelector('span:last-child').textContent = conditionLabel(condition);
      list.append(item);
    });
  }

  #conditionMet(condition, state) {
    switch (condition.kind) {
      case 'plantWet': return (state.plants[condition.id]?.moisture ?? -1) >= condition.min;
      case 'allPlantsWet': return condition.ids.every((id) => (state.plants[id]?.moisture ?? -1) >= condition.min);
      case 'doorOpen': return Boolean(state.doors[condition.id]?.open);
      case 'switchOn': return Boolean(state.switches[condition.id]?.active);
      case 'itemCollected': return Boolean(state.items[condition.id]?.collected);
      case 'inventoryHas': return state.inventory.includes(condition.id);
      case 'playerAt': return state.player.x === condition.x && state.player.y === condition.y;
      case 'energyAtLeast': return state.energy >= condition.value;
      default: return false;
    }
  }

  #syncHud(state) {
    if (!state) return;
    $('[data-energy]', this.container).textContent = state.energy;
    $('[data-energy-wide]', this.container).textContent = `${state.energy} / ${this.engine.mission?.energy ?? 10}`;
    $('[data-energy-bar]', this.container).style.width = `${Math.max(0, Math.min(100, state.energy / Math.max(1, this.engine.mission?.energy ?? 10) * 100))}%`;
    $('[data-position]', this.container).textContent = `${String(state.player.x).padStart(2, '0')} · ${String(state.player.y).padStart(2, '0')}`;
    $('[data-inventory-count]', this.container).textContent = `${state.inventory.length} OBJETOS`;
    const inventory = $('[data-inventory]', this.container);
    inventory.replaceChildren();
    if (!state.inventory.length) {
      const empty = document.createElement('span');
      empty.className = 'inventory-empty';
      empty.textContent = 'Los objetos que recojas aparecerán aquí.';
      inventory.append(empty);
    } else {
      state.inventory.forEach((id) => {
        const slot = document.createElement('span');
        slot.className = 'inventory-item';
        slot.textContent = id;
        inventory.append(slot);
      });
    }
    this.renderer?.setState(state);
    this.#renderObjectiveList();
  }

  #renderStats() {
    const stats = this.engine.getStats();
    $('[data-xp]', this.container).textContent = stats.xp;
    $('[data-completion]', this.container).textContent = `${stats.completed} de ${stats.totalMissions} misiones`;
    $('[data-total-progress]', this.container).style.width = `${stats.completed / Math.max(1, stats.totalMissions) * 100}%`;
    this.#renderWorlds();
  }

  selectWorld(id) {
    const index = this.worlds.findIndex((world) => world.id === id);
    if (index < 0) return false;
    if (index > 0 && !this.worlds[index - 1].levels.every((level) => this.engine.progress.isCompleted(level.id))) return false;
    this.currentWorld = this.worlds[index];
    const next = this.currentWorld.levels.find((level) => this.engine.progress.isUnlocked(level, this.worlds));
    if (next) this.loadLevel(next.id);
    this.#renderWorlds();
    this.#renderMissionList();
    return true;
  }

  loadLevel(id, { initial = false } = {}) {
    if (this.executionActive) this.stop();
    const state = this.engine.loadLevel(id);
    this.currentWorld = this.worlds.find((world) => world.id === this.engine.mission.worldId) ?? this.worlds[0];
    this.#renderMissionDetails();
    const saved = this.#savedCode(id);
    this.editor?.setCode(saved ?? this.engine.mission.starterCode);
    this.renderer?.setScene(this.engine.mission, state);
    this.#syncHud(state);
    this.#renderWorlds();
    this.#renderMissionList();
    if (!initial) {
      this.clearConsole();
      this.#setStatus(this.runner.ready ? 'ready' : 'loading', this.runner.ready ? 'Misión cargada' : 'Preparando Python…');
    }
    this.events.emit('levelLoaded', { levelId: id, mission: this.engine.mission, state });
    return state;
  }

  revealHint() {
    const mission = this.engine.mission;
    if (!mission) return;
    if (this.currentHint < mission.hints.length) {
      const hint = mission.hints[this.currentHint];
      this.currentHint += 1;
      const content = $('[data-hint-content]', this.container);
      content.hidden = false;
      content.textContent = hint;
      $('[data-hint-label]', this.container).textContent = this.currentHint >= mission.hints.length ? 'Ver pista final' : `Siguiente pista · ${this.currentHint}/${mission.hints.length}`;
      if (this.currentHint === mission.hints.length) this.#setCompanion('Esa era la orientación más concreta. Intenta entender por qué esa estructura resuelve el problema.');
      else this.#setCompanion('Pista progresiva: no tienes que copiar una solución; busca la relación entre el concepto y el objetivo.');
    } else {
      $('[data-hint-content]', this.container).textContent = `Una solución posible:\n${mission.solutionCode}`;
      $('[data-hint-label]', this.container).textContent = 'Solución explicada';
      this.#setCompanion('Esta es una solución válida, pero puedes resolver la misión de otra forma. Lee cada instrucción antes de probarla.');
    }
  }

  async execute({ stepByStep = false } = {}) {
    if (this.executionActive) return;
    if (!this.runner.worker) {
      this.#setStatus('error', 'El worker de Python no está disponible');
      return;
    }
    const code = this.editor.getCode();
    if (!code.trim()) {
      this.#log('error', 'Escribe algunas instrucciones antes de ejecutar.');
      return;
    }
    this.engine.reset();
    this.renderer?.setScene(this.engine.mission, this.engine.getState());
    this.#syncHud(this.engine.getState());
    this.clearConsole();
    this.stepMode = stepByStep;
    this.stepQueue = [];
    this.workerFinished = false;
    this.executionActive = true;
    this.runHadError = false;
    this.executionStartedAt = performance.now();
    this.#setStatus('running', stepByStep ? 'Ejecutando · preparando pasos' : 'Ejecutando tu programa…');
    this.#setSceneStatus('PROGRAMA EN EJECUCIÓN');
    this.#setControls(true);
    this.events.emit('executionStarted', { levelId: this.engine.mission.id, code });
    try {
      const result = await this.runner.execute(code, this.engine.getRuntimeState());
      if (result?.stopped) return result;
      if (this.stepMode && this.stepQueue.length) {
        this.workerFinished = true;
        this.#updateStepUi();
      } else if (this.executionActive) {
        this.#finishExecution(result.ok !== false);
      }
      return result;
    } catch (error) {
      if (this.executionActive) {
        this.#log('error', error.message);
        this.#finishExecution(false);
      }
      return { ok: false, error };
    }
  }

  #processMessage(message) {
    if (message.type === 'notice') {
      this.#log('notice', message.text);
      return;
    }
    if (message.type === 'stderr') {
      this.#log('error', message.text);
      return;
    }
    this.engine.handleRuntimeMessage(message);
    if (message.type === 'done') {
      if (message.ok === false) this.#setStatus('error', 'Programa terminado con errores');
    }
  }

  stepForward() {
    if (!this.stepMode || !this.stepQueue.length) return false;
    const message = this.stepQueue.shift();
    this.#processMessage(message);
    this.#updateStepUi();
    if (this.workerFinished && this.stepQueue.length === 0) {
      this.#finishExecution(true, 'Recorrido paso a paso completado');
    }
    return true;
  }

  #updateStepUi() {
    const button = $('[data-step-next]', this.container);
    button.disabled = this.stepQueue.length === 0;
    button.textContent = this.stepQueue.length ? `Avanzar un paso (${this.stepQueue.length}) →` : (this.workerFinished ? 'Pasos revisados ✓' : 'Esperando el siguiente paso…');
    if (this.workerFinished && this.stepQueue.length === 0) this.#finishExecution(true, 'Recorrido paso a paso completado');
    else this.#setStatus('paused', `${this.stepQueue.length} eventos pendientes de revisar`);
  }

  #finishExecution(ok, label) {
    this.executionActive = false;
    this.stepMode = false;
    this.stepQueue = [];
    this.workerFinished = false;
    this.#setControls(false);
    this.#setSceneStatus('SIMULACIÓN EN ESPERA');
    if (label) this.#setStatus(ok || label === 'Ejecución detenida' ? 'ready' : 'error', label);
    else if (!ok || this.runHadError) this.#setStatus('error', 'Ejecución finalizada con errores');
    else if (ok && !this.engine.completedThisRun) this.#setStatus('ready', 'Programa finalizado · revisa el objetivo');
    this.events.emit('executionFinished', { ok, state: this.engine.getState(), completed: this.engine.completedThisRun });
  }

  #setControls(running) {
    $('[data-run]', this.container).disabled = running;
    $('[data-step-start]', this.container).disabled = running;
    $('[data-stop]', this.container).disabled = !running;
    $('[data-step-next]', this.container).disabled = !running || !this.stepQueue.length;
    $('[data-step-next]', this.container).textContent = 'Avanzar un paso →';
  }

  reset() {
    if (this.executionActive) this.stop();
    const state = this.engine.reset();
    this.renderer?.setScene(this.engine.mission, state);
    this.#syncHud(state);
    this.clearConsole();
    $('[data-reward-panel]', this.container).hidden = true;
    this.#setSceneCaption('Misión reiniciada. El escenario volvió a su estado inicial.');
    this.#setStatus(this.runner.ready ? 'ready' : 'loading', 'Escenario reiniciado');
    this.events.emit('reset', { levelId: this.engine.mission.id, state });
  }

  stop() {
    const stopped = this.runner.stop();
    if (stopped) {
      this.#log('notice', 'Ejecución detenida por el explorador.');
      this.#setSceneCaption('El programa se detuvo. El estado alcanzado se conserva hasta reiniciar.');
      return true;
    }
    if (this.executionActive) {
      this.stepQueue = [];
      this.workerFinished = false;
      this.#finishExecution(false, 'Ejecución detenida');
      this.#log('notice', 'Reproducción de pasos detenida.');
      return true;
    }
    return false;
  }

  nextLevel() {
    const nextId = this.engine.mission && this.engine.levels[this.engine.levels.findIndex((level) => level.id === this.engine.mission.id) + 1]?.id;
    if (nextId && this.engine.progress.isUnlocked(this.engine.levels.find((level) => level.id === nextId), this.worlds)) {
      this.loadLevel(nextId);
      return true;
    }
    return false;
  }

  setLanguage(language) {
    if (language !== 'python') throw new Error(`El adaptador ${language} todavía no está disponible; usa \"python\".`);
    return 'python';
  }

  setCode(code) {
    this.editor.setCode(code);
    return this;
  }

  getCode() { return this.editor?.getCode() ?? ''; }
  getState() { return this.engine.getState(); }
  getStats() { return this.engine.getStats(); }
  getProgress() { return this.engine.exportProgress(); }
  getMission() { return this.engine.mission; }
  getExecutionState() { return { running: this.executionActive, pythonReady: this.runner.ready, queuedSteps: this.stepQueue.length }; }

  on(event, listener) { return this.events.on(event, listener); }

  downloadProgress() {
    const blob = new Blob([this.engine.exportProgress()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'neurohuerto-progreso.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  importProgress(data) {
    this.engine.importProgress(data);
    this.#renderStats();
    this.#renderMissionList();
    this.events.emit('progressImported', this.engine.getStats());
    return this.engine.getStats();
  }

  async importProgressFile(file) {
    if (!file) return;
    try {
      this.engine.importProgress(await file.text());
      this.#renderStats();
      this.#renderMissionList();
      this.#setStatus('ready', 'Progreso importado correctamente');
      this.events.emit('progressImported', this.engine.getStats());
    } catch (error) {
      this.#log('error', `No se pudo importar el progreso: ${error.message}`);
    } finally {
      $('[data-import-file]', this.container).value = '';
    }
  }

  #savedCode(id) {
    if (!id) return null;
    try {
      const cache = JSON.parse(localStorage.getItem(STORAGE_CODE_KEY) ?? '{}');
      return typeof cache[id] === 'string' ? cache[id] : null;
    } catch { return null; }
  }

  #saveCode(id, code) {
    if (!id) return;
    try {
      const cache = JSON.parse(localStorage.getItem(STORAGE_CODE_KEY) ?? '{}');
      cache[id] = code;
      localStorage.setItem(STORAGE_CODE_KEY, JSON.stringify(cache));
    } catch { /* Code remains available for the current session. */ }
  }

  clearConsole() {
    this.logEntries = [];
    $('[data-console]', this.container).replaceChildren();
    $('[data-console-count]', this.container).textContent = '0';
  }

  #log(kind, message) {
    const text = safeText(message);
    if (!text) return;
    const consoleRoot = $('[data-console]', this.container);
    const row = document.createElement('div');
    row.className = `console-line console-${kind}`;
    const marker = document.createElement('span');
    marker.className = 'console-marker';
    marker.textContent = kind === 'error' ? '!' : kind === 'action' ? '↳' : kind === 'stdout' ? '›' : '·';
    const content = document.createElement('span');
    content.className = 'console-text';
    content.textContent = text;
    row.append(marker, content);
    consoleRoot.append(row);
    while (consoleRoot.children.length > 80) consoleRoot.firstElementChild.remove();
    consoleRoot.scrollTop = consoleRoot.scrollHeight;
    this.logEntries.push({ kind, text });
    $('[data-console-count]', this.container).textContent = String(this.logEntries.length);
  }

  #actionLabel(action, payload = {}) {
    const labels = {
      mover: `Explorador → ${payload.direction ?? 'movimiento'}${payload.blocked ? ' · bloqueado' : ''}`,
      saltar: `Salto → ${payload.direction ?? 'movimiento'}${payload.blocked ? ' · bloqueado' : ''}`,
      regar: `Riego · ${payload.id ?? 'planta'} +${payload.amount ?? 0} humedad`,
      recoger: `Recurso · ${payload.id ?? 'objeto'}`,
      abrir: `Compuerta · ${payload.id ?? 'puerta'} abierta`,
      activar: `Mecanismo · ${payload.id ?? 'interruptor'} activado`,
      esperar: `Espera · ${payload.seconds ?? 0}s`,
    };
    return labels[action] ?? `Acción · ${action}`;
  }

  #setStatus(status, text) {
    const dot = $('[data-execution-dot]', this.container);
    const label = $('[data-execution-status]', this.container);
    dot.className = `execution-dot status-${status}`;
    label.textContent = text;
    $('[data-footer-status]', this.container).textContent = status === 'error' ? 'RUNTIME / ERROR' : status === 'running' ? 'RUNTIME / RUNNING' : status === 'ready' ? 'RUNTIME / READY' : 'LOCAL SESSION';
  }

  #setZoom(value) {
    $('[data-zoom-level]', this.container).textContent = `${Math.round(value * 100)}%`;
    $('[data-zoom-in]', this.container).disabled = value >= 1.22;
    $('[data-zoom-out]', this.container).disabled = value <= 0.9;
  }

  #setSceneStatus(text) { $('[data-scene-status]', this.container).textContent = text; }
  #setSceneCaption(text) { $('[data-scene-caption]', this.container).textContent = text; }
  #setCompanion(text) { $('[data-companion-message]', this.container).textContent = text; }

  #onLevelCompleted(data) {
    this.#renderStats();
    this.#renderMissionList();
    const reward = $('[data-reward-panel]', this.container);
    reward.hidden = false;
    $('[data-reward-copy]', this.container).textContent = `+${data.reward.firstCompletion ? this.engine.mission.reward.xp : 0} XP · ${data.reward.stars} estrellas · ${this.engine.mission.reward.badge}`;
    $('[data-next-level]', this.container).disabled = !data.nextLevelId;
    $('[data-next-level]', this.container).textContent = data.nextLevelId ? 'Siguiente misión →' : 'Mundo completado ✓';
    this.audio.playVictory();
    this.renderer?.playVictory();
    this.#setStatus('ready', 'Objetivo alcanzado · misión completada');
    this.#setSceneCaption('El escenario respondió a tu código. Has restaurado una parte del Neurohuerto.');
    this.#setCompanion('¡Lo conseguiste! No era una respuesta correcta: tu programa transformó el estado del mundo.');
    this.events.emit('levelCompleted', data);
    this.events.emit('progress', this.engine.getStats());
  }

  destroy() {
    this.runner.destroy();
    this.audio.destroy();
    this.renderer?.destroy();
    this.editor?.destroy();
    this.disposers.forEach((dispose) => dispose());
    this.events.clear();
    this.engine.destroy();
    this.container.replaceChildren();
    this.container.classList.remove('nh-game-root');
  }
}
