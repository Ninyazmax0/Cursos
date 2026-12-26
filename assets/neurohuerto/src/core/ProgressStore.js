const STORAGE_KEY = 'neurohuerto.progress.v1';
const VERSION = 1;

function freshProgress() {
  return {
    schemaVersion: VERSION,
    completed: [],
    xp: 0,
    stars: {},
    badges: [],
    bestActions: {},
    currentLevelId: null,
    lastPlayedAt: null,
  };
}

export class ProgressStore {
  constructor(storage) {
    if (storage === undefined) {
      try { storage = globalThis.localStorage; }
      catch { storage = null; }
    }
    this.storage = storage ?? null;
    this.data = this.#read();
  }

  #read() {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY);
      if (!raw) return freshProgress();
      const parsed = JSON.parse(raw);
      if (parsed?.schemaVersion !== VERSION || !Array.isArray(parsed.completed)) return freshProgress();
      return { ...freshProgress(), ...parsed };
    } catch {
      return freshProgress();
    }
  }

  #save() {
    this.data.lastPlayedAt = new Date().toISOString();
    try { this.storage?.setItem(STORAGE_KEY, JSON.stringify(this.data)); }
    catch { /* Private browsing or storage quotas must not block play. */ }
  }

  setCurrentLevel(id) {
    this.data.currentLevelId = id;
    this.#save();
  }

  complete(mission, actionCount = 0) {
    const firstCompletion = !this.data.completed.includes(mission.id);
    const efficient = actionCount > 0 && actionCount <= 4;
    const stars = efficient ? 3 : actionCount <= 8 ? 2 : 1;
    const previousStars = this.data.stars[mission.id] ?? 0;
    this.data.stars[mission.id] = Math.max(previousStars, stars);
    if (firstCompletion) {
      this.data.completed.push(mission.id);
      this.data.xp += mission.reward?.xp ?? 25;
      const badge = mission.reward?.badge;
      if (badge && !this.data.badges.includes(badge)) this.data.badges.push(badge);
    }
    if (actionCount > 0) {
      const previous = this.data.bestActions[mission.id];
      this.data.bestActions[mission.id] = previous == null ? actionCount : Math.min(previous, actionCount);
    }
    this.#save();
    return { firstCompletion, stars: this.data.stars[mission.id], xp: this.data.xp };
  }

  isCompleted(id) { return this.data.completed.includes(id); }

  isUnlocked(mission, worlds) {
    const worldIndex = worlds.findIndex((world) => world.id === mission.worldId);
    if (worldIndex <= 0) {
      const missionIndex = worlds[0]?.levels.findIndex((item) => item.id === mission.id) ?? 0;
      return missionIndex <= 0 || this.isCompleted(worlds[0].levels[missionIndex - 1]?.id);
    }
    const previousWorld = worlds[worldIndex - 1];
    const worldUnlocked = previousWorld.levels.every((level) => this.isCompleted(level.id));
    if (!worldUnlocked) return false;
    const missionIndex = worlds[worldIndex].levels.findIndex((item) => item.id === mission.id);
    return missionIndex <= 0 || this.isCompleted(worlds[worldIndex].levels[missionIndex - 1]?.id);
  }

  worldProgress(world) {
    const completed = world.levels.filter((level) => this.isCompleted(level.id)).length;
    return { completed, total: world.levels.length, ratio: completed / world.levels.length };
  }

  getStats(worlds) {
    const totalMissions = worlds.reduce((sum, world) => sum + world.levels.length, 0);
    return {
      xp: this.data.xp,
      completed: this.data.completed.length,
      totalMissions,
      stars: Object.values(this.data.stars).reduce((sum, value) => sum + value, 0),
      badges: [...this.data.badges],
      worlds: worlds.map((world) => ({ id: world.id, ...this.worldProgress(world) })),
    };
  }

  export() { return JSON.stringify(this.data, null, 2); }

  import(raw, validLevelIds) {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (parsed?.schemaVersion !== VERSION || !Array.isArray(parsed.completed)) {
      throw new Error('El archivo de progreso no tiene un formato compatible.');
    }
    const allowed = new Set(validLevelIds);
    const completed = [...new Set(parsed.completed.filter((id) => allowed.has(id)))];
    const stars = Object.fromEntries(Object.entries(parsed.stars ?? {})
      .filter(([id]) => allowed.has(id))
      .map(([id, value]) => [id, Math.max(0, Math.min(3, Number(value) || 0))]));
    const bestActions = Object.fromEntries(Object.entries(parsed.bestActions ?? {})
      .filter(([id]) => allowed.has(id))
      .map(([id, value]) => [id, Math.max(0, Number(value) || 0)]));
    this.data = {
      ...freshProgress(),
      completed,
      stars,
      bestActions,
      xp: Math.max(0, Number(parsed.xp) || 0),
      badges: Array.isArray(parsed.badges) ? parsed.badges.filter((x) => typeof x === 'string').slice(0, 100) : [],
      currentLevelId: allowed.has(parsed.currentLevelId) ? parsed.currentLevelId : null,
    };
    this.#save();
  }

  reset() {
    this.data = freshProgress();
    try { this.storage?.removeItem(STORAGE_KEY); } catch { /* Ignore unavailable storage. */ }
  }
}
