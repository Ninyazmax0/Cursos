import { getHeroAnimation, getCompanionMotion } from './CharacterAnimation.js';

const W = 12;
const H = 8;
const TILE = 80;
const THEMES = {
  verdant: { ground: [0, 1, 0, 2], wash: 'rgba(95, 183, 111, .09)', glow: '#b6f6a0' },
  dusk: { ground: [1, 4, 2, 0], wash: 'rgba(63, 153, 166, .12)', glow: '#8fe8df' },
  glass: { ground: [0, 2, 6, 1], wash: 'rgba(196, 176, 102, .10)', glow: '#e6d48b' },
  ancient: { ground: [4, 7, 4, 1], wash: 'rgba(155, 124, 190, .12)', glow: '#c8adff' },
};

export class CanvasRenderer {
  constructor(canvas, atlasUrl, explorerUrl = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.atlas = new Image();
    this.atlas.src = atlasUrl;
    this.atlasLoaded = false;
    this.atlas.onload = () => { this.atlasLoaded = true; this.draw(); };
    this.explorerSheet = explorerUrl ? new Image() : null;
    this.explorerSheetLoaded = false;
    if (this.explorerSheet) {
      this.explorerSheet.onload = () => { this.explorerSheetLoaded = true; this.draw(); };
      this.explorerSheet.src = explorerUrl;
    }
    this.state = null;
    this.mission = null;
    this.time = 0;
    this.effects = [];
    this.beams = [];
    this.floatingLabels = [];
    this.scanPulses = [];
    this.ripples = [];
    this.scanCones = [];
    this.celebrateUntil = 0;
    this.zoom = 1;
    this.autoCamera = false;
    this.camera = { x: (W * TILE) / 2, y: (H * TILE) / 2, zoom: 1, ready: false };
    this.ambientMotes = Array.from({ length: 38 }, (_, index) => ({
      x: ((index * 173 + 31) % 960),
      y: ((index * 97 + 53) % 640),
      phase: index * 1.71,
      speed: 0.12 + (index % 5) * 0.035,
      radius: 1 + (index % 3) * 0.55,
      tint: index % 4 === 0 ? '#c8f5a8' : index % 4 === 1 ? '#f4df91' : '#a9e9d6',
    }));
    this.companion = { x: 0, y: 0, ready: false };
    this.displayPlayer = { x: 0, y: 0, ready: false };
    this.playerSpeed = 0;
    this.playerActionUntil = 0;
    this.companionActionUntil = 0;
    this.hoverTile = null;
    this.lastFrame = 0;
    this.frameId = 0;
    this.boundPointerMove = (event) => this.#onPointerMove(event);
    this.boundPointerLeave = () => this.#onPointerLeave();
    canvas.addEventListener('mousemove', this.boundPointerMove);
    canvas.addEventListener('mouseleave', this.boundPointerLeave);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.resize();
    this.loop = this.loop.bind(this);
    this.frameId = requestAnimationFrame(this.loop);
  }

  #getViewTransform() {
    const targetWidth = W * TILE;
    const targetHeight = H * TILE;
    const baseScale = Math.min(this.canvas.width / targetWidth, this.canvas.height / targetHeight);
    const activeZoom = this.autoCamera && this.camera.ready ? this.camera.zoom : this.zoom;
    const scale = baseScale * activeZoom;
    if (this.autoCamera && this.camera.ready) {
      return { scale, originX: this.canvas.width / 2 - this.camera.x * scale, originY: this.canvas.height / 2 - this.camera.y * scale };
    }
    return {
      scale,
      originX: (this.canvas.width - targetWidth * scale) / 2,
      originY: (this.canvas.height - targetHeight * scale) / 2,
    };
  }

  #onPointerMove(event) {
    if (!this.state) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const cx = (event.clientX - rect.left) * (this.canvas.width / rect.width);
    const cy = (event.clientY - rect.top) * (this.canvas.height / rect.height);
    const { scale, originX, originY } = this.#getViewTransform();
    const wx = (cx - originX) / scale;
    const wy = (cy - originY) / scale;
    const tx = Math.floor(wx / TILE);
    const ty = Math.floor(wy / TILE);
    if (tx >= 0 && ty >= 0 && tx < W && ty < H) {
      this.hoverTile = { x: tx, y: ty };
    } else {
      this.hoverTile = null;
    }
  }

  #onPointerLeave() {
    this.hoverTile = null;
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width * Math.min(devicePixelRatio || 1, 2)));
    const height = Math.round(width * 2 / 3);
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.draw();
  }

  setScene(mission, state) {
    this.mission = mission;
    this.state = state;
    this.effects = [];
    this.beams = [];
    this.floatingLabels = [];
    this.scanPulses = [];
    this.ripples = [];
    this.scanCones = [];
    this.celebrateUntil = 0;
    this.displayPlayer = { x: state.player.x, y: state.player.y, ready: true };
    this.playerSpeed = 0;
    this.playerActionUntil = 0;
    this.companionActionUntil = 0;
    this.companion = {
      x: (state.player.x + 1.2) * TILE,
      y: (state.player.y + 0.55) * TILE,
      ready: true,
    };
    const camTarget = this.#computeCameraTarget();
    this.camera = { ...camTarget, ready: true };
    this.draw();
  }

  setAutoCamera(enabled) {
    this.autoCamera = Boolean(enabled);
    if (this.state) {
      this.camera = { ...this.#computeCameraTarget(), ready: true };
    }
    this.draw();
  }

  #computeCameraTarget() {
    const worldW = W * TILE;
    const worldH = H * TILE;
    if (!this.autoCamera || !this.state) {
      return { x: worldW / 2, y: worldH / 2, zoom: 1 };
    }
    const points = [{ x: this.state.player.x, y: this.state.player.y }];
    for (const p of Object.values(this.state.plants ?? {})) points.push({ x: p.x, y: p.y });
    for (const d of Object.values(this.state.doors ?? {})) points.push({ x: d.x, y: d.y });
    for (const s of Object.values(this.state.switches ?? {})) points.push({ x: s.x, y: s.y });
    for (const it of Object.values(this.state.items ?? {})) if (!it.collected) points.push({ x: it.x, y: it.y });

    let minX = Math.min(...points.map(p => p.x));
    let maxX = Math.max(...points.map(p => p.x));
    let minY = Math.min(...points.map(p => p.y));
    let maxY = Math.max(...points.map(p => p.y));

    const spanX = Math.max(4.4, (maxX - minX) + 3.2);
    const spanY = Math.max(3.2, (maxY - minY) + 2.6);
    const zoom = Math.max(1.25, Math.min(1.68, Math.min(W / spanX, H / spanY)));

    const centerX = ((minX + maxX + 1) / 2) * TILE;
    const centerY = ((minY + maxY + 1) / 2) * TILE;
    const halfViewW = worldW / (2 * zoom);
    const halfViewH = worldH / (2 * zoom);

    return {
      x: Math.max(halfViewW, Math.min(worldW - halfViewW, centerX)),
      y: Math.max(halfViewH, Math.min(worldH - halfViewH, centerY)),
      zoom
    };
  }

  playScan(sensor, value) {
    if (!this.state) return;
    this.companionActionUntil = this.time + 720;
    const bx = this.companion.ready ? this.companion.x : (this.state.player.x + 0.5) * TILE;
    const by = this.companion.ready ? this.companion.y : (this.state.player.y + 0.35) * TILE;
    this.scanPulses.push({ x: bx, y: by, age: 0, life: 680 });
    const firstPlant = Object.values(this.state.plants ?? {})[0];
    const target = sensor?.startsWith?.('humedad:')
      ? this.state.plants?.[sensor.split(':', 2)[1]]
      : (sensor === 'humedad' ? firstPlant : null);
    const tx = target ? (target.x + 0.5) * TILE : (this.state.player.x + 0.5) * TILE;
    const ty = target ? (target.y + 0.65) * TILE : (this.state.player.y + 0.7) * TILE;
    this.scanCones.push({ x1: bx, y1: by - 8, x2: tx, y2: ty, age: 0, life: 650 });
    const shortName = String(sensor).replace(/^humedad:/, '').replace(/^camino:/, 'camino ');
    const displayVal = typeof value === 'boolean' ? (value ? 'Sí' : 'No') : value;
    this.floatingLabels.push({
      x: bx,
      y: by - 28,
      text: `${shortName} = ${displayVal}`,
      color: '#67e8f9',
      age: 0,
      life: 1150,
    });
  }

  setState(state) {
    this.state = state;
    if (!this.displayPlayer.ready) this.displayPlayer = { x: state.player.x, y: state.player.y, ready: true };
    this.draw();
  }

  setZoom(value) {
    this.zoom = Math.max(0.9, Math.min(1.22, Number(value) || 1));
    this.draw();
    return this.zoom;
  }

  zoomBy(amount) { return this.setZoom(this.zoom + amount); }

  playVictory() {
    if (!this.state) return;
    this.celebrateUntil = this.time + 1800;
    const x = (this.state.player.x + 0.5) * TILE;
    const y = (this.state.player.y + 0.35) * TILE;
    for (let index = 0; index < 28; index += 1) {
      const angle = (Math.PI * 2 * index) / 28;
      const speed = 0.8 + Math.random() * 2.2;
      this.effects.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        age: 0,
        life: 900 + Math.random() * 700,
        color: ['#e7d18a', '#a9e6a2', '#d3f4dc'][index % 3],
        radius: 2 + Math.random() * 3,
      });
    }
  }

  playAction(action, payload = {}) {
    if (!this.state) return;
    this.playerActionUntil = this.time + (action === 'saltar' ? 620 : 420);
    this.companionActionUntil = this.time + 560;
    const blocked = Boolean(payload.blocked);
    const target = payload.id
      ? this.state.plants?.[payload.id] ?? this.state.switches?.[payload.id] ?? this.state.doors?.[payload.id] ?? this.state.items?.[payload.id]
      : null;
    const x = target?.x ?? this.state.player.x;
    const y = target?.y ?? this.state.player.y;
    const tx = (x + 0.5) * TILE;
    const ty = (y + 0.45) * TILE;

    if (blocked) {
      const bump = ({ arriba: [0, -0.22], abajo: [0, 0.22], izquierda: [-0.22, 0], derecha: [0.22, 0] })[payload.direction];
      if (bump && this.displayPlayer.ready) {
        this.displayPlayer.x += bump[0];
        this.displayPlayer.y += bump[1];
      }
      for (let index = 0; index < 12; index += 1) {
        this.effects.push({
          x: (this.state.player.x + 0.5) * TILE,
          y: (this.state.player.y + 0.45) * TILE,
          vx: (Math.random() - 0.5) * 3.0,
          vy: -Math.random() * 2.2 - 0.4,
          age: 0,
          life: 480 + Math.random() * 260,
          color: index % 2 === 0 ? '#f87171' : '#fbbf24',
          radius: 2.5 + Math.random() * 2,
        });
      }
      this.floatingLabels.push({
        x: (this.state.player.x + 0.5) * TILE,
        y: (this.state.player.y + 0.1) * TILE,
        text: action === 'mover' || action === 'saltar' ? 'Bloqueado' : 'Muy lejos',
        color: '#fca5a5',
        age: 0,
        life: 950,
      });
      return;
    }

    if (action === 'regar' && target) {
      const px = (this.state.player.x + 0.5) * TILE;
      const py = (this.state.player.y + 0.42) * TILE;
      this.beams.push({ x1: px, y1: py, x2: tx, y2: ty, age: 0, life: 420, color: '#7dd3fc' });
      this.ripples.push({ x: tx, y: (y + 0.72) * TILE, age: 0, life: 760, color: '#67e8f9' });
      const amount = Number(payload.amount ?? 0);
      this.floatingLabels.push({
        x: tx,
        y: (y + 0.05) * TILE,
        text: `+${amount}% agua`,
        color: '#a5f3fc',
        age: 0,
        life: 1050,
      });
    } else if (action === 'abrir' || action === 'activar' || action === 'recoger') {
      const labelMap = { abrir: 'Abierto', activar: 'Activo', recoger: '+1' };
      this.floatingLabels.push({
        x: tx,
        y: (y + 0.08) * TILE,
        text: labelMap[action],
        color: '#fde68a',
        age: 0,
        life: 950,
      });
    } else if (action === 'esperar') {
      this.floatingLabels.push({
        x: (this.state.player.x + 0.5) * TILE,
        y: (this.state.player.y + 0.05) * TILE,
        text: '...',
        color: '#c4b5fd',
        age: 0,
        life: 700,
      });
    }

    const palette = action === 'regar' ? ['#8adfff', '#c7f4ff'] : action === 'recoger' ? ['#ffdf79', '#fff5c8'] : ['#91e9e5', '#d5fff3'];
    for (let index = 0; index < 14; index += 1) {
      this.effects.push({
        x: tx,
        y: ty,
        vx: (Math.random() - 0.5) * 2.4,
        vy: -Math.random() * 2.8 - 0.3,
        age: 0,
        life: 550 + Math.random() * 450,
        color: palette[index % palette.length],
        radius: 2 + Math.random() * 3,
      });
    }
  }

  loop(now) {
    const delta = Math.min(40, now - (this.lastFrame || now));
    this.lastFrame = now;
    this.time += delta;
    if (this.state?.player && this.displayPlayer.ready) {
      const target = this.state.player;
      const dx = target.x - this.displayPlayer.x;
      const dy = target.y - this.displayPlayer.y;
      const blend = 1 - Math.exp(-delta / 105);
      this.displayPlayer.x += dx * blend;
      this.displayPlayer.y += dy * blend;
      this.playerSpeed = Math.hypot(dx, dy) * blend * (1000 / Math.max(1, delta));
    }
    for (const particle of this.effects) {
      particle.age += delta;
      particle.x += particle.vx * delta * 0.05;
      particle.y += particle.vy * delta * 0.05;
      particle.vy += delta * 0.00012;
    }
    this.effects = this.effects.filter((particle) => particle.age < particle.life);
    for (const beam of this.beams) beam.age += delta;
    this.beams = this.beams.filter((beam) => beam.age < beam.life);
    for (const label of this.floatingLabels) {
      label.age += delta;
      label.y -= delta * 0.022;
    }
    this.floatingLabels = this.floatingLabels.filter((label) => label.age < label.life);
    for (const pulse of this.scanPulses) pulse.age += delta;
    this.scanPulses = this.scanPulses.filter((pulse) => pulse.age < pulse.life);
    for (const ripple of this.ripples) ripple.age += delta;
    this.ripples = this.ripples.filter((ripple) => ripple.age < ripple.life);
    for (const cone of this.scanCones) cone.age += delta;
    this.scanCones = this.scanCones.filter((cone) => cone.age < cone.life);
    if (this.autoCamera && this.state) {
      const targetCam = this.#computeCameraTarget();
      const camBlend = 1 - Math.exp(-delta / 180);
      this.camera.x += (targetCam.x - this.camera.x) * camBlend;
      this.camera.y += (targetCam.y - this.camera.y) * camBlend;
      this.camera.zoom += (targetCam.zoom - this.camera.zoom) * camBlend;
    }
    this.draw();
    this.frameId = requestAnimationFrame(this.loop);
  }

  sprite(row, column, x, y, width = TILE, height = TILE, inset = 3) {
    if (!this.atlasLoaded) return false;
    const cellW = this.atlas.width / 8;
    const cellH = this.atlas.height / 8;
    const sourceX = column * cellW + inset;
    const sourceY = row * cellH + inset;
    this.ctx.drawImage(this.atlas, sourceX, sourceY, cellW - inset * 2, cellH - inset * 2, x, y, width, height);
    return true;
  }

  drawTerrain() {
    const ctx = this.ctx;
    const themeName = this.mission?.map?.theme ?? 'verdant';
    const theme = THEMES[themeName] ?? THEMES.verdant;
    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        const noise = (x * 13 + y * 7 + (this.mission?.order ?? 0) * 5) % theme.ground.length;
        let row = 0;
        let col = theme.ground[noise];
        if (y === 0 || x === 0 || y === H - 1 || x === W - 1) {
          row = themeName === 'ancient' ? 0 : 0;
          col = themeName === 'ancient' ? 4 : 2;
        }
        this.sprite(row, col, x * TILE, y * TILE, TILE, TILE, 4);
        ctx.fillStyle = theme.wash;
        ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
      }
    }

    // A restrained path gives each map a readable visual spine.
    ctx.save();
    ctx.globalAlpha = 0.32;
    if (themeName === 'ancient') {
      for (let x = 1; x < W - 1; x += 1) this.sprite(0, 4, x * TILE, 5 * TILE, TILE, TILE, 8);
    } else if (themeName === 'dusk') {
      for (let y = 1; y < H - 1; y += 1) this.sprite(0, 4, 5 * TILE, y * TILE, TILE, TILE, 8);
    } else {
      for (let x = 1; x < W - 1; x += 1) this.sprite(0, 3, x * TILE, 6 * TILE, TILE, TILE, 9);
    }
    ctx.restore();

    // Decorative trees and stones vary with the mission seed.
    const decor = [
      [1, 1, 2, 0], [10, 1, 2, 1], [10, 6, 2, 0], [1, 6, 2, 4],
      [9, 2, 2, 5], [2, 2, 2, 6], [9, 5, 2, 7],
    ];
    decor.forEach(([x, y, row, col], index) => {
      if ((index + (this.mission?.order ?? 0)) % 3 === 0) return;
      const sway = Math.sin(this.time / 1150 + index * 1.7) * 0.018;
      ctx.save();
      ctx.translate(x * TILE + TILE / 2, y * TILE + TILE / 2 + 7);
      ctx.rotate(sway);
      this.sprite(row, col, -(TILE + 18) / 2, -(TILE + 28) / 2, TILE + 18, TILE + 28, 3);
      ctx.restore();
    });

    // Fine ground texture breaks the repeated tile pattern without obscuring walkable cells.
    ctx.save();
    for (let y = 1; y < H - 1; y += 1) {
      for (let x = 1; x < W - 1; x += 1) {
        const seed = (x * 37 + y * 19 + (this.mission?.order ?? 0) * 11) % 9;
        if (seed < 3) continue;
        const gx = x * TILE + 12 + ((seed * 13) % 48);
        const gy = y * TILE + 14 + ((seed * 17) % 43);
        ctx.globalAlpha = 0.12 + (seed % 3) * 0.035;
        ctx.strokeStyle = seed % 2 ? '#d4eea6' : '#244e36';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(gx, gy + 5); ctx.quadraticCurveTo(gx - 3, gy, gx + 1, gy - 5);
        ctx.moveTo(gx + 3, gy + 5); ctx.quadraticCurveTo(gx + 7, gy + 1, gx + 5, gy - 4);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawAmbient() {
    const ctx = this.ctx;
    const themeName = this.mission?.map?.theme ?? 'verdant';
    const tint = themeName === 'dusk' ? '105, 220, 230' : themeName === 'ancient' ? '202, 170, 255' : '195, 241, 154';
    ctx.save();
    // Distant light pools add depth to the flat tile plane.
    const pools = [
      [190, 145, 190, 0.10], [760, 210, 230, 0.07], [510, 540, 210, 0.055],
    ];
    pools.forEach(([x, y, radius, alpha], index) => {
      const drift = Math.sin(this.time / 1800 + index * 2) * 12;
      const glow = ctx.createRadialGradient(x + drift, y, 8, x + drift, y, radius);
      glow.addColorStop(0, `rgba(${tint}, ${alpha})`);
      glow.addColorStop(1, `rgba(${tint}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(x - radius + drift, y - radius, radius * 2, radius * 2);
    });

    // Floating pollen / fireflies move continuously through the garden.
    this.ambientMotes.forEach((mote, index) => {
      const x = (mote.x + this.time * mote.speed * 0.035 + Math.sin(this.time / 1300 + mote.phase) * 9) % 960;
      const y = mote.y + Math.sin(this.time / 760 + mote.phase) * 10;
      const pulse = 0.22 + (Math.sin(this.time / 390 + mote.phase) + 1) * 0.23;
      ctx.globalAlpha = pulse;
      ctx.fillStyle = mote.tint;
      ctx.shadowColor = mote.tint;
      ctx.shadowBlur = index % 4 === 0 ? 12 : 5;
      ctx.beginPath(); ctx.arc(x, y, mote.radius, 0, Math.PI * 2); ctx.fill();
    });
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;

    // A few drifting leaves provide a foreground sense of wind.
    for (let index = 0; index < 7; index += 1) {
      const x = (index * 181 + this.time * (0.008 + index * 0.0005)) % 1000 - 20;
      const y = 90 + (index * 83) % 480 + Math.sin(this.time / 800 + index) * 18;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(this.time / 520 + index) * 0.65);
      ctx.globalAlpha = 0.20;
      ctx.fillStyle = index % 2 ? '#b9e28b' : '#e1d68b';
      ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  drawEntities() {
    if (!this.state) return;
    const ctx = this.ctx;
    const drawables = [];
    for (const plant of Object.values(this.state.plants)) drawables.push({ kind: 'plant', ...plant });
    for (const door of Object.values(this.state.doors)) drawables.push({ kind: 'door', ...door });
    for (const item of Object.values(this.state.items)) if (!item.collected) drawables.push({ kind: 'item', ...item });
    for (const item of Object.values(this.state.switches)) drawables.push({ kind: 'switch', ...item });
    for (const object of drawables.sort((a, b) => a.y - b.y)) {
      const px = object.x * TILE;
      const py = object.y * TILE;
      if (object.kind === 'plant') {
        const wet = object.moisture >= 60;
        const spriteIndex = object.sprite ?? 0;
        if (!wet) {
          const pulse = 0.25 + (Math.sin(this.time / 320 + object.x) + 1) * 0.14;
          ctx.save();
          ctx.strokeStyle = `rgba(251, 191, 36, ${pulse})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(px + 40, py + 62, 28, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.fillStyle = 'rgba(52, 211, 153, 0.18)';
          ctx.beginPath();
          ctx.ellipse(px + 40, py + 62, 30, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        if (object.moisture < 25) {
          ctx.save();
          ctx.translate(px + 40, py + 60);
          ctx.rotate(Math.sin(this.time / 780 + object.y) * 0.018);
          this.sprite(1, 4, -32, -55, 64, 64);
          ctx.restore();
          ctx.fillStyle = 'rgba(197, 121, 59, .16)';
          ctx.beginPath(); ctx.ellipse(px + 40, py + 62, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          this.sprite(1, wet ? (spriteIndex % 4) : 5, px + 3, py - 4, 74, 74);
          if (wet) {
            ctx.fillStyle = 'rgba(115, 234, 177, .15)';
            ctx.beginPath(); ctx.arc(px + 40, py + 35, 35, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.fillStyle = 'rgba(5, 22, 18, .78)';
        ctx.beginPath(); ctx.roundRect(px + 9, py + 68, 62, 7, 4); ctx.fill();
        const meter = ctx.createLinearGradient(px + 9, py, px + 71, py);
        meter.addColorStop(0, wet ? '#83d9a4' : '#c58a54');
        meter.addColorStop(1, wet ? '#c3f39b' : '#e2c47d');
        ctx.fillStyle = meter;
        ctx.beginPath(); ctx.roundRect(px + 9, py + 68, 62 * Math.min(1, object.moisture / 100), 7, 4); ctx.fill();
        if (wet) {
          ctx.globalAlpha = 0.55 + Math.sin(this.time / 210 + object.x) * 0.18;
          ctx.fillStyle = '#d9ffe7';
          ctx.beginPath(); ctx.arc(px + 17 + Math.sin(this.time / 330 + object.y) * 2, py + 14, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.font = 'bold 10px ui-monospace, monospace';
        const plantTag = `${object.id} · ${Math.round(object.moisture)}%`;
        const labelWidth = Math.max(54, ctx.measureText(plantTag).width + 14);
        ctx.fillStyle = 'rgba(5, 18, 16, .82)';
        ctx.beginPath(); ctx.roundRect(px + 40 - labelWidth / 2, py + 79, labelWidth, 16, 5); ctx.fill();
        ctx.fillStyle = wet ? '#a7f3d0' : '#fde68a'; ctx.textAlign = 'center'; ctx.fillText(plantTag, px + 40, py + 90);
      } else if (object.kind === 'door') {
        if (object.open) {
          const halo = 0.15 + (Math.sin(this.time / 220) + 1) * 0.08;
          ctx.fillStyle = `rgba(109, 237, 208, ${halo})`;
          ctx.beginPath(); ctx.ellipse(px + 40, py + 36, 37, 43, 0, 0, Math.PI * 2); ctx.fill();
        }
        this.sprite(3, object.open ? 7 : 6, px + 2, py - 8, 76, 88, 4);
        const doorTag = `${object.id} · ${object.open ? 'Abierta' : 'Cerrada'}`;
        ctx.font = 'bold 10px ui-monospace, monospace';
        const dw = Math.max(58, ctx.measureText(doorTag).width + 14);
        ctx.fillStyle = 'rgba(5, 18, 16, .82)';
        ctx.beginPath(); ctx.roundRect(px + 40 - dw / 2, py + 74, dw, 16, 5); ctx.fill();
        ctx.fillStyle = object.open ? '#6ee7b7' : '#fca5a5';
        ctx.textAlign = 'center';
        ctx.fillText(doorTag, px + 40, py + 85);
      } else if (object.kind === 'switch') {
        this.sprite(4, object.active ? 3 : 0, px + 8, py + 4, 64, 64);
        if (object.active) {
          ctx.strokeStyle = 'rgba(101, 245, 222, .7)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(px + 40, py + 35, 30 + Math.sin(this.time / 150) * 3, 0, Math.PI * 2); ctx.stroke();
        }
        const swTag = `${object.id} · ${object.active ? 'ON' : 'OFF'}`;
        ctx.font = 'bold 10px ui-monospace, monospace';
        const swW = Math.max(54, ctx.measureText(swTag).width + 14);
        ctx.fillStyle = 'rgba(5, 18, 16, .82)';
        ctx.beginPath(); ctx.roundRect(px + 40 - swW / 2, py + 74, swW, 16, 5); ctx.fill();
        ctx.fillStyle = object.active ? '#67e8f9' : '#fde68a';
        ctx.textAlign = 'center';
        ctx.fillText(swTag, px + 40, py + 85);
      } else if (object.kind === 'item') {
        const frame = Math.sin(this.time / 230) * 3;
        this.sprite(4, object.sprite ?? 5, px + 7, py - 1 + frame, 66, 66);
        ctx.strokeStyle = 'rgba(145, 235, 255, .45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px + 40, py + 36, 26 + Math.sin(this.time / 170) * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.font = 'bold 10px ui-monospace, monospace';
        const iw = Math.max(54, ctx.measureText(object.id).width + 14);
        ctx.fillStyle = 'rgba(5, 18, 16, .82)';
        ctx.beginPath(); ctx.roundRect(px + 40 - iw / 2, py + 74, iw, 16, 5); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.textAlign = 'center';
        ctx.fillText(object.id, px + 40, py + 85);
      }
    }

    for (const [x, y] of this.state.map.walls ?? []) {
      this.sprite(2, 6, x * TILE + 3, y * TILE - 6, TILE - 6, TILE + 12);
    }

    const player = this.state.player;
    const playerX = this.displayPlayer.ready ? this.displayPlayer.x : player.x;
    const playerY = this.displayPlayer.ready ? this.displayPlayer.y : player.y;
    const celebrating = this.time < this.celebrateUntil;
    const walking = this.playerSpeed > 0.42;
    const animation = getHeroAnimation({
      time: this.time,
      speed: this.playerSpeed,
      facing: player.facing,
      actionUntil: this.playerActionUntil,
      celebrateUntil: this.celebrateUntil,
    });
    // The walk frames already contain the leg/torso movement. Keep their feet
    // on a fixed ground line instead of adding a second vertical bounce.
    const idleBob = walking ? 0 : Math.sin(this.time / 265) * 0.8;
    const heroBob = celebrating ? Math.abs(Math.sin(this.time / 52)) * 5 : idleBob;
    const heroX = playerX * TILE + 1;
    // Sprite feet end at source y=124; with this scale they land at about
    // tileY + 79.5. Keep the sprite's original anchor and align shadow there.
    const heroY = playerY * TILE - 29 + heroBob;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 18, 16, .46)';
    ctx.beginPath();
    ctx.ellipse((playerX + .5) * TILE, (playerY + .99) * TILE, walking ? 19 : 20, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    if (this.explorerSheetLoaded) {
      // 4 directions × 4 real pixel-art frames; the columns form the walking cycle.
      ctx.drawImage(
        this.explorerSheet,
        animation.frame * 128, animation.row * 128, 128, 128,
        heroX, heroY, 78, 112,
      );
    } else {
      const facingColumn = ({ down: 3, up: 4, left: 5, right: 6 })[player.facing] ?? 3;
      this.sprite(5, facingColumn, playerX * TILE + 3, playerY * TILE - 4 + heroBob, 74, 84, 2);
    }
    if (walking && Math.floor(this.time / 145) % 2 === 0) {
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#d8e8b8';
      ctx.beginPath(); ctx.ellipse((playerX + .22) * TILE, (playerY + .99) * TILE, 4, 2, -.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse((playerX + .78) * TILE, (playerY + .99) * TILE, 3, 1.6, .2, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    if (this.time < this.playerActionUntil) {
      const pulse = 0.22 + (Math.sin(this.time / 65) + 1) * 0.12;
      ctx.strokeStyle = `rgba(125, 232, 220, ${pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc((playerX + .5) * TILE, (playerY + .42) * TILE, 28 + Math.sin(this.time / 70) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    // Byte follows with a spring, then animates a four-beat hover/tilt cycle.
    const targetX = (playerX + (player.facing === 'left' ? 0.72 : -0.72) + 0.5) * TILE;
    const targetY = (playerY + 0.55) * TILE;
    if (!this.companion.ready) this.companion = { x: targetX, y: targetY, ready: true };
    this.companion.x += (targetX - this.companion.x) * 0.045;
    this.companion.y += (targetY - this.companion.y) * 0.045;
    const reacting = this.time < this.companionActionUntil || celebrating;
    const robotMotion = getCompanionMotion(this.time, reacting);
    const robotX = this.companion.x - 28;
    const robotY = this.companion.y - 34 + robotMotion.hover;
    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = 'rgba(4, 18, 16, .30)';
    ctx.beginPath(); ctx.ellipse(this.companion.x, this.companion.y + 23, 15 - robotMotion.pulse * 2, 5, 0, 0, Math.PI * 2); ctx.fill();
    // Cyan hover light and a responsive antenna pulse make the companion feel alive.
    const robotGlow = ctx.createRadialGradient(this.companion.x, this.companion.y + 19, 2, this.companion.x, this.companion.y + 19, 25);
    robotGlow.addColorStop(0, `rgba(92, 224, 255, ${robotMotion.pulse * 0.25})`);
    robotGlow.addColorStop(1, 'rgba(92, 224, 255, 0)');
    ctx.fillStyle = robotGlow;
    ctx.fillRect(this.companion.x - 28, this.companion.y - 8, 56, 42);
    ctx.translate(this.companion.x, this.companion.y - 4);
    ctx.rotate(robotMotion.tilt);
    ctx.scale(1, robotMotion.scaleY);
    this.sprite(5, 2, -28, -30, 56, 60, 3);
    ctx.restore();

  }

  drawLighting() {
    const ctx = this.ctx;
    ctx.save();
    const player = this.state?.player ?? { x: 6, y: 4 };
    const centerX = (player.x + 0.5) * TILE;
    const centerY = (player.y + 0.5) * TILE;
    const light = ctx.createRadialGradient(centerX, centerY, 40, centerX, centerY, 460);
    light.addColorStop(0, 'rgba(255, 239, 184, .07)');
    light.addColorStop(1, 'rgba(2, 13, 14, .32)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W * TILE, H * TILE);
    const theme = THEMES[this.mission?.map?.theme ?? 'verdant'] ?? THEMES.verdant;
    const ambience = ctx.createRadialGradient(760, 80, 10, 760, 80, 460);
    ambience.addColorStop(0, 'rgba(206, 239, 161, .11)');
    ambience.addColorStop(1, 'rgba(206, 239, 161, 0)');
    ctx.fillStyle = ambience;
    ctx.fillRect(0, 0, W * TILE, H * TILE);
    ctx.globalAlpha = 0.10;
    ctx.fillStyle = theme.glow;
    ctx.fillRect(0, 0, W * TILE, H * TILE);
    ctx.globalAlpha = 1;
    const vignette = ctx.createRadialGradient(W * TILE / 2, H * TILE / 2, 220, W * TILE / 2, H * TILE / 2, 620);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,.34)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W * TILE, H * TILE);
    // Gentle light shafts sweep across the canopy.
    ctx.globalAlpha = 0.045;
    for (let index = 0; index < 4; index += 1) {
      const x = (index * 290 + (this.time * 0.012) % 1160) - 120;
      const ray = ctx.createLinearGradient(x, 0, x + 180, 620);
      ray.addColorStop(0, 'rgba(237,255,199,0)');
      ray.addColorStop(0.5, 'rgba(237,255,199,.8)');
      ray.addColorStop(1, 'rgba(237,255,199,0)');
      ctx.fillStyle = ray;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 95, 0); ctx.lineTo(x + 355, 640); ctx.lineTo(x + 220, 640); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  drawEffects() {
    const ctx = this.ctx;
    for (const beam of this.beams) {
      const progress = Math.min(1, beam.age / beam.life);
      const alpha = 1 - progress;
      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = beam.color;
      ctx.lineWidth = 4 - progress * 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(beam.x1, beam.y1);
      ctx.quadraticCurveTo((beam.x1 + beam.x2) / 2, Math.min(beam.y1, beam.y2) - 48, beam.x2, beam.y2);
      ctx.stroke();
      ctx.restore();
    }
    for (const particle of this.effects) {
      const alpha = Math.max(0, 1 - particle.age / particle.life);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.beginPath(); ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const cone of this.scanCones) {
      const p = Math.min(1, cone.age / cone.life);
      const alpha = (1 - p) * 0.34;
      ctx.save();
      ctx.globalAlpha = alpha;
      const grad = ctx.createLinearGradient(cone.x1, cone.y1, cone.x2, cone.y2);
      grad.addColorStop(0, '#67e8f9');
      grad.addColorStop(1, 'rgba(103, 232, 249, 0.05)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cone.x1, cone.y1);
      ctx.lineTo(cone.x2 - 22, cone.y2);
      ctx.lineTo(cone.x2 + 22, cone.y2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    for (const ripple of this.ripples) {
      const p = Math.min(1, ripple.age / ripple.life);
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.75;
      ctx.strokeStyle = ripple.color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(ripple.x, ripple.y, 12 + p * 34, 5 + p * 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    for (const pulse of this.scanPulses) {
      const p = Math.min(1, pulse.age / pulse.life);
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, 14 + p * 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (this.hoverTile && this.state) {
      const { x, y } = this.hoverTile;
      const hx = x * TILE;
      const hy = y * TILE;
      ctx.save();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.78)';
      ctx.lineWidth = 2;
      ctx.strokeRect(hx + 2, hy + 2, TILE - 4, TILE - 4);
      const hitPlant = Object.values(this.state.plants ?? {}).find(o => o.x === x && o.y === y);
      const hitDoor = Object.values(this.state.doors ?? {}).find(o => o.x === x && o.y === y);
      const hitSwitch = Object.values(this.state.switches ?? {}).find(o => o.x === x && o.y === y);
      const hitItem = Object.values(this.state.items ?? {}).find(o => !o.collected && o.x === x && o.y === y);
      const dx = x - this.state.player.x;
      const dy = y - this.state.player.y;
      const steps = Math.abs(dx) + Math.abs(dy);
      let info = `(${x}, ${y})`;
      if (hitPlant) info = `${hitPlant.id} · ${Math.round(hitPlant.moisture)}%`;
      else if (hitDoor) info = `${hitDoor.id} · ${hitDoor.open ? 'Abierta' : 'Cerrada'}`;
      else if (hitSwitch) info = `${hitSwitch.id} · ${hitSwitch.active ? 'ON' : 'OFF'}`;
      else if (hitItem) info = `${hitItem.id}`;
      if (steps > 0) info += ` · ${steps} paso${steps > 1 ? 's' : ''}`;
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(info).width + 14;
      const tx = Math.max(tw / 2 + 6, Math.min(W * TILE - tw / 2 - 6, hx + TILE / 2));
      const ty = Math.max(24, hy - 8);
      ctx.fillStyle = 'rgba(13, 10, 29, 0.9)';
      ctx.beginPath(); ctx.roundRect(tx - tw / 2, ty - 14, tw, 18, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#ece8fb';
      ctx.fillText(info, tx, ty - 1);
      ctx.restore();
    }
    for (const label of this.floatingLabels) {
      const alpha = Math.max(0, 1 - label.age / label.life);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 13px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(8, 12, 24, 0.82)';
      const w = ctx.measureText(label.text).width + 14;
      ctx.beginPath(); ctx.roundRect(label.x - w / 2, label.y - 14, w, 20, 6); ctx.fill();
      ctx.fillStyle = label.color;
      ctx.fillText(label.text, label.x, label.y);
      ctx.restore();
    }
  }

  draw() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const targetWidth = W * TILE;
    const targetHeight = H * TILE;
    ctx.save();
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.imageSmoothingEnabled = false;
    const baseScale = Math.min(this.canvas.width / targetWidth, this.canvas.height / targetHeight);
    const activeZoom = this.autoCamera && this.camera.ready ? this.camera.zoom : this.zoom;
    const scale = baseScale * activeZoom;
    if (this.autoCamera && this.camera.ready) {
      ctx.translate(this.canvas.width / 2, this.canvas.height / 2);
      ctx.scale(scale, scale);
      ctx.translate(-this.camera.x, -this.camera.y);
    } else {
      const offsetX = (this.canvas.width - targetWidth * scale) / 2;
      const offsetY = (this.canvas.height - targetHeight * scale) / 2;
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);
    }
    if (this.atlasLoaded) {
      this.drawTerrain();
      this.drawAmbient();
      this.drawEntities();
      this.drawLighting();
      this.drawEffects();
    } else {
      ctx.fillStyle = '#0e2624';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.fillStyle = '#d7e5d6';
      ctx.font = '22px sans-serif';
      ctx.fillText('Cargando atlas pixel-art…', 250, 315);
    }
    ctx.restore();
  }

  destroy() {
    cancelAnimationFrame(this.frameId);
    this.resizeObserver?.disconnect();
    this.canvas?.removeEventListener('mousemove', this.boundPointerMove);
    this.canvas?.removeEventListener('mouseleave', this.boundPointerLeave);
    this.atlas.onload = null;
    if (this.explorerSheet) this.explorerSheet.onload = null;
    this.ctx = null;
  }
}
