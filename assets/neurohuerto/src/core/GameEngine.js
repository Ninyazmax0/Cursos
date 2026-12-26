import { EventBus } from './EventBus.js';
import { ProgressStore } from './ProgressStore.js';

const clone = (value) => structuredClone(value);

export class GameEngine {
  constructor(worlds, { progress = new ProgressStore() } = {}) {
    this.worlds = worlds;
    this.levels = worlds.flatMap((world) => world.levels);
    this.events = new EventBus();
    this.progress = progress;
    this.mission = null;
    this.state = null;
    this.initialState = null;
    this.completedThisRun = false;
    this.actionCount = 0;
    this.actionLog = [];
  }

  loadLevel(id) {
    const mission = this.levels.find((level) => level.id === id);
    if (!mission) throw new Error(`Misión desconocida: ${id}`);
    if (!this.progress.isUnlocked(mission, this.worlds)) {
      throw new Error('Completa las misiones anteriores para desbloquear esta zona.');
    }
    this.mission = mission;
    this.progress.setCurrentLevel(id);
    this.reset({ emit: false });
    this.events.emit('levelLoaded', { mission, state: this.getState() });
    return this.getState();
  }

  reset({ emit = true } = {}) {
    if (!this.mission) return null;
    this.state = {
      player: { ...this.mission.player, facing: 'down', moving: false },
      plants: Object.fromEntries(this.mission.plants.map((plant) => [plant.id, { ...plant }])),
      doors: Object.fromEntries(this.mission.doors.map((door) => [door.id, { ...door }])),
      switches: Object.fromEntries(this.mission.switches.map((item) => [item.id, { ...item }])),
      items: Object.fromEntries(this.mission.items.map((item) => [item.id, { ...item, collected: false }])),
      inventory: [],
      sensors: { ...this.mission.sensors },
      detected: { enemy: Boolean(this.mission.sensors?.enemigo) },
      energy: this.mission.energy ?? 10,
      map: clone(this.mission.map),
      actionCount: 0,
      lastAction: null,
    };
    this.initialState = clone(this.state);
    this.completedThisRun = false;
    this.actionCount = 0;
    this.actionLog = [];
    if (emit) this.events.emit('stateChanged', { state: this.getState(), reason: 'reset' });
    return this.getState();
  }

  getState() { return this.state ? clone(this.state) : null; }

  getRuntimeState() {
    if (!this.state) return null;
    return this.getState();
  }

  canMove(direction, state = this.state) {
    const offset = ({ arriba: [0, -1], abajo: [0, 1], izquierda: [-1, 0], derecha: [1, 0] })[direction];
    if (!offset) return false;
    const x = state.player.x + offset[0];
    const y = state.player.y + offset[1];
    if (x < 0 || y < 0 || x >= state.map.width || y >= state.map.height) return false;
    if ((state.map.walls ?? []).some(([wx, wy]) => wx === x && wy === y)) return false;
    return !Object.values(state.doors).some((door) => door.x === x && door.y === y && !door.open);
  }

  applyRuntimeState(snapshot) {
    if (!snapshot || !this.state) return;
    this.state = {
      ...this.state,
      ...clone(snapshot),
      player: { ...this.state.player, ...clone(snapshot.player) },
    };
    this.actionCount = this.state.actionCount ?? this.actionCount;
    this.events.emit('stateChanged', { state: this.getState(), reason: 'runtime' });
  }

  handleRuntimeMessage(message) {
    if (!message || !this.state) return;
    if (message.state) this.applyRuntimeState(message.state);
    if (message.type === 'action') {
      this.actionCount = Math.max(this.actionCount, Number(this.state.actionCount) || this.actionCount + 1);
      this.state.actionCount = this.actionCount;
      this.state.lastAction = message.action;
      this.actionLog.push({ action: message.action, payload: message.payload, at: Date.now() });
      this.events.emit('action', { action: message.action, payload: message.payload, state: this.getState() });
      this.#checkGoal();
    }
    if (message.type === 'stdout') this.events.emit('stdout', { text: message.text ?? '' });
    if (message.type === 'notice') this.events.emit('notice', { text: message.text ?? '' });
    if (message.type === 'sensor_read') this.events.emit('sensorRead', { sensor: message.sensor, value: message.value });
    if (message.type === 'line') this.events.emit('line', { line: message.line });
    if (message.type === 'error') this.events.emit('executionError', message.error);
    if (message.type === 'done') {
      this.events.emit('executionDone', { state: this.getState(), actionCount: this.actionCount });
      this.#checkGoal();
    }
  }

  #checkGoal() {
    if (!this.mission || this.completedThisRun) return;
    const conditions = this.mission.goal?.all ?? [];
    const complete = conditions.every((condition) => this.#testCondition(condition));
    this.events.emit('goalProgress', {
      complete,
      satisfied: conditions.filter((condition) => this.#testCondition(condition)).length,
      total: conditions.length,
    });
    if (!complete) return;
    this.completedThisRun = true;
    const reward = this.progress.complete(this.mission, this.actionCount);
    const data = {
      missionId: this.mission.id,
      title: this.mission.title,
      reward,
      actionCount: this.actionCount,
      state: this.getState(),
      nextLevelId: this.#nextUnlockedLevelId(),
    };
    this.events.emit('levelCompleted', data);
  }

  #testCondition(condition) {
    const s = this.state;
    switch (condition.kind) {
      case 'plantWet': return (s.plants[condition.id]?.moisture ?? -1) >= condition.min;
      case 'allPlantsWet': return condition.ids.every((id) => (s.plants[id]?.moisture ?? -1) >= condition.min);
      case 'doorOpen': return Boolean(s.doors[condition.id]?.open);
      case 'switchOn': return Boolean(s.switches[condition.id]?.active);
      case 'itemCollected': return Boolean(s.items[condition.id]?.collected);
      case 'inventoryHas': return s.inventory.includes(condition.id);
      case 'playerAt': return s.player.x === condition.x && s.player.y === condition.y;
      case 'energyAtLeast': return s.energy >= condition.value;
      default: return false;
    }
  }

  #nextUnlockedLevelId() {
    const index = this.levels.findIndex((level) => level.id === this.mission.id);
    return this.levels.slice(index + 1).find((level) => this.progress.isUnlocked(level, this.worlds))?.id ?? null;
  }

  loadNextLevel() {
    const next = this.#nextUnlockedLevelId();
    return next ? this.loadLevel(next) : null;
  }

  getStats() { return this.progress.getStats(this.worlds); }
  exportProgress() { return this.progress.export(); }
  importProgress(data) { this.progress.import(data, this.levels.map((level) => level.id)); }
  on(event, listener) { return this.events.on(event, listener); }
  destroy() { this.events.clear(); this.state = null; this.mission = null; }
}
