import { GameApp } from '../ui/GameApp.js';

const DEFAULT_LEVELS_URL = new URL('../data/levels.json', import.meta.url);
const DEFAULT_ATLAS_URL = new URL('../assets/world-atlas.png', import.meta.url);

/** Public integration facade. It does not assume any host-page CSS or navigation. */
export class NeurohuertoGame {
  constructor(app) { this.app = app; }

  static async create(options = {}) {
    const container = options.container;
    if (!container || typeof container.appendChild !== 'function') {
      throw new TypeError('NeurohuertoGame.create requiere un elemento container válido.');
    }
    if (options.height) container.style.setProperty('--nh-game-height', typeof options.height === 'number' ? `${options.height}px` : String(options.height));
    if (options.language && options.language !== 'python') {
      throw new Error(`El adaptador ${options.language} todavía no está disponible; usa "python".`);
    }
    let worlds = options.worlds;
    if (!worlds) {
      const url = options.levelsUrl ?? DEFAULT_LEVELS_URL;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`No se pudo cargar el catálogo de misiones (${response.status}).`);
      const data = await response.json();
      worlds = data.worlds;
    }
    if (!Array.isArray(worlds) || !worlds.length) throw new Error('El catálogo de mundos está vacío o no es válido.');
    const app = new GameApp(container, worlds, {
      ...options,
      atlasUrl: options.atlasUrl ?? DEFAULT_ATLAS_URL.href,
    });
    await app.mount();
    return new NeurohuertoGame(app);
  }

  loadLevel(id) { return this.app.loadLevel(id); }
  setLanguage(language) { this.app.setLanguage(language); return this; }
  setCode(code) { this.app.setCode(code); return this; }
  getCode() { return this.app.getCode(); }
  execute(options = {}) { return this.app.execute(options); }
  stop() { return this.app.stop(); }
  reset() { return this.app.reset(); }
  getState() { return this.app.getState(); }
  getMission() { return this.app.getMission(); }
  getStats() { return this.app.getStats(); }
  getProgress() { return this.app.getProgress(); }
  getExecutionState() { return this.app.getExecutionState(); }
  exportProgress() { return this.app.getProgress(); }
  importProgress(data) {
    this.app.importProgress(data);
    return this;
  }
  on(event, listener) { return this.app.on(event, listener); }
  destroy() { this.app.destroy(); }
}

export default NeurohuertoGame;
