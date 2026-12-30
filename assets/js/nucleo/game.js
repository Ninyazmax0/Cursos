const WORLD_WIDTH = 960;
const WORLD_HEIGHT = 540;
const CHEST_IDS = ['verde', 'ambar', 'violeta'];
const PALETTE = {
    violeta: '#8b5cf6', dorado: '#f59e0b', cian: '#22d3ee', verde: '#34d399', rosa: '#f472b6'
};
const CHEST_COLORS = { verde: '#34d399', ambar: '#fbbf24', violeta: '#a78bfa' };

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
}

function createBackground() {
    const canvas = document.createElement('canvas');
    canvas.width = WORLD_WIDTH;
    canvas.height = WORLD_HEIGHT;
    const ctx = canvas.getContext('2d');

    const sky = ctx.createLinearGradient(0, 0, 0, WORLD_HEIGHT);
    sky.addColorStop(0, '#090d23');
    sky.addColorStop(0.58, '#171538');
    sky.addColorStop(1, '#201637');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    const mist = ctx.createRadialGradient(690, 100, 10, 690, 100, 390);
    mist.addColorStop(0, 'rgba(139,92,246,.22)');
    mist.addColorStop(1, 'rgba(139,92,246,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    let seed = 418;
    const random = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 110; i++) {
        const x = random() * WORLD_WIDTH;
        const y = random() * 360;
        const radius = random() * 1.25 + 0.25;
        ctx.fillStyle = `rgba(224,231,255,${0.18 + random() * 0.55})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.strokeStyle = 'rgba(167,139,250,.07)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= WORLD_WIDTH; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 70); ctx.lineTo(x, 470); ctx.stroke();
    }
    for (let y = 70; y <= 470; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD_WIDTH, y); ctx.stroke();
    }

    const ground = ctx.createLinearGradient(0, 410, 0, 540);
    ground.addColorStop(0, '#242047');
    ground.addColorStop(1, '#0d1027');
    ctx.fillStyle = ground;
    ctx.beginPath();
    ctx.moveTo(0, 445);
    ctx.quadraticCurveTo(170, 395, 340, 440);
    ctx.quadraticCurveTo(520, 475, 700, 425);
    ctx.quadraticCurveTo(830, 400, 960, 432);
    ctx.lineTo(960, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = 'rgba(196,181,253,.18)';
    ctx.beginPath(); ctx.moveTo(0, 445); ctx.quadraticCurveTo(170, 395, 340, 440);
    ctx.quadraticCurveTo(520, 475, 700, 425); ctx.quadraticCurveTo(830, 400, 960, 432); ctx.stroke();

    return canvas;
}

export function createGame(canvas, callbacks = {}) {
    const ctx = canvas.getContext('2d');
    const background = createBackground();
    const keys = new Set();
    const particles = [];
    let raf = 0;
    let running = false;
    let lastTime = 0;
    let lastMovementCall = 0;
    let lastSnapshotNotify = 0;
    let movementPending = false;
    let movementHandler = null;
    let reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const state = {
        brain: null,
        appearance: { nombre: '', lema: '' },
        guardian: { x: 165, y: 292, nombre: 'Guardián', color: PALETTE.violeta, energia: 50, velocidad: 3 },
        movementEnabled: false,
        chests: new Set(),
        inventory: [],
        elapsed: 0
    };

    function resize() {
        const ratio = Math.min(devicePixelRatio || 1, 2);
        canvas.width = WORLD_WIDTH * ratio;
        canvas.height = WORLD_HEIGHT * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        draw();
    }

    function onKey(event, down) {
        if (event.target?.closest?.('input, textarea, [contenteditable="true"], .monaco-editor')) return;
        const accepted = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'];
        if (!accepted.includes(event.key) || !state.movementEnabled) return;
        if (event.key.startsWith('Arrow')) event.preventDefault();
        if (down) keys.add(event.key);
        else keys.delete(event.key);
    }
    const keydown = event => onKey(event, true);
    const keyup = event => onKey(event, false);

    function notify() {
        callbacks.onStateChange?.(getSnapshot());
    }

    function log(text, level = 'info') {
        callbacks.onLog?.({ level, text });
    }

    function burst(x, y, color) {
        if (reducedMotion) return;
        for (let i = 0; i < 18 && particles.length < 48; i++) {
            const angle = (Math.PI * 2 * i) / 18;
            particles.push({ x, y, vx: Math.cos(angle) * (1.5 + (i % 3)), vy: Math.sin(angle) * 2 - 1, life: 1, color });
        }
    }

    function drawBackgroundDetails(time) {
        ctx.save();
        ctx.globalAlpha = reducedMotion ? 0.45 : 0.35 + Math.sin(time * 0.0007) * 0.08;
        ctx.strokeStyle = '#a78bfa';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(480, 205, 260, 95, -0.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(480, 205, 205, 68, -0.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }

    function drawGuardian(time) {
        const g = state.guardian;
        const hover = reducedMotion ? 0 : Math.sin(time * 0.003) * 4;
        const x = g.x;
        const y = g.y + hover;

        const aura = ctx.createRadialGradient(x, y, 5, x, y, 62);
        aura.addColorStop(0, `${g.color}55`);
        aura.addColorStop(1, `${g.color}00`);
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(x, y, 62, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = 'rgba(5,8,22,.38)';
        ctx.beginPath(); ctx.ellipse(x, g.y + 48, 35, 10, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#17152f';
        ctx.beginPath();
        ctx.moveTo(x - 25, y + 4); ctx.quadraticCurveTo(x - 42, y + 34, x - 31, y + 49);
        ctx.lineTo(x + 29, y + 49); ctx.quadraticCurveTo(x + 41, y + 31, x + 24, y + 3);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = `${g.color}aa`; ctx.lineWidth = 2; ctx.stroke();

        const body = ctx.createRadialGradient(x - 10, y - 18, 4, x, y, 36);
        body.addColorStop(0, '#f4f1ff');
        body.addColorStop(0.25, g.color);
        body.addColorStop(1, '#2b2355');
        ctx.fillStyle = body;
        ctx.beginPath(); ctx.arc(x, y, 31, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.52)'; ctx.lineWidth = 1.4; ctx.stroke();

        ctx.fillStyle = '#101329';
        ctx.beginPath(); ctx.ellipse(x - 10, y - 3, 3.4, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x + 10, y - 3, 3.4, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#101329'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(x, y + 6, 8, 0.2, Math.PI - 0.2); ctx.stroke();

        ctx.fillStyle = '#eef2ff';
        ctx.font = '600 14px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(g.nombre, x, y - 54);
        if (state.appearance.lema) {
            ctx.fillStyle = 'rgba(226,232,255,.7)';
            ctx.font = '12px Inter, system-ui, sans-serif';
            ctx.fillText(state.appearance.lema.slice(0, 42), x, y - 72);
        }
    }

    function drawChest(id, x, y) {
        const open = state.chests.has(id);
        const color = CHEST_COLORS[id];
        ctx.save();
        ctx.fillStyle = 'rgba(4,7,18,.4)';
        ctx.beginPath(); ctx.ellipse(x + 40, y + 60, 47, 10, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = open ? `${color}33` : '#181b37';
        roundedRect(ctx, x, y + 20, 80, 43, 7); ctx.fill();
        ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();

        ctx.save();
        ctx.translate(x + 40, y + 22);
        ctx.rotate(open ? -0.42 : 0);
        ctx.translate(-40, -22);
        ctx.fillStyle = open ? `${color}88` : '#27234b';
        roundedRect(ctx, 0, 0, 80, 25, 8); ctx.fill();
        ctx.strokeStyle = color; ctx.stroke();
        ctx.restore();

        ctx.fillStyle = color;
        roundedRect(ctx, x + 34, y + 29, 12, 17, 3); ctx.fill();
        ctx.fillStyle = '#11152c';
        ctx.beginPath(); ctx.arc(x + 40, y + 35, 2.4, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = open ? color : 'rgba(226,232,255,.72)';
        ctx.font = '600 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(open ? 'ABIERTO' : id.toUpperCase(), x + 40, y + 82);
        ctx.restore();
    }

    function drawParticles(dt) {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; p.vy += 0.05 * dt * 60; p.life -= dt * 0.85;
            if (p.life <= 0) { particles.splice(i, 1); continue; }
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function draw(dt = 0, time = 0) {
        ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
        ctx.drawImage(background, 0, 0);
        drawBackgroundDetails(time);
        drawChest('verde', 700, 155);
        drawChest('ambar', 760, 265);
        drawChest('violeta', 690, 375);
        drawGuardian(time);
        drawParticles(dt);
    }

    function update(dt, time) {
        state.elapsed += dt;
        if (state.movementEnabled && movementHandler && keys.size > 0 && !movementPending && time - lastMovementCall > 90) {
            movementPending = true;
            lastMovementCall = time;
            Promise.resolve(movementHandler({
                estado: { velocidad: state.guardian.velocidad },
                entrada: { teclas: [...keys] }
            })).then(result => {
                if (!result || !Number.isFinite(result.x) || !Number.isFinite(result.y)) return;
                state.guardian.x = clamp(state.guardian.x + result.x * dt * 12, 55, 900);
                state.guardian.y = clamp(state.guardian.y + result.y * dt * 12, 100, 450);
                if (time - lastSnapshotNotify > 300) {
                    lastSnapshotNotify = time;
                    notify();
                }
            }).catch(error => log(`Movimiento detenido: ${error.message}`, 'error'))
              .finally(() => { movementPending = false; });
        }
    }

    function frame(time) {
        if (!running) return;
        const dt = Math.min((time - (lastTime || time)) / 1000, 0.034);
        lastTime = time;
        update(dt, time);
        draw(dt, time);
        raf = requestAnimationFrame(frame);
    }

    function start() {
        if (running || document.hidden) return;
        running = true;
        lastTime = 0;
        raf = requestAnimationFrame(frame);
    }

    function stop() {
        running = false;
        cancelAnimationFrame(raf);
    }

    function onVisibility() {
        keys.clear();
        if (document.hidden) stop();
        else start();
    }

    function clearKeys() { keys.clear(); }

    function applyBrain(config) {
        if (!config || typeof config !== 'object') return;
        state.brain = JSON.parse(JSON.stringify(config));
        state.guardian.nombre = String(config.nombre || 'Guardián').slice(0, 24);
        state.guardian.color = PALETTE[config.color] || config.color || PALETTE.violeta;
        state.guardian.energia = clamp(Number(config.energia) || 50, 1, 100);
        state.guardian.velocidad = clamp(Number(config.velocidad) || 3, 1, 10);
        reducedMotion = config.accesibilidad?.reducirMovimiento === true || matchMedia('(prefers-reduced-motion: reduce)').matches;
        draw();
        notify();
    }

    function applyAppearance(data) {
        if (!data || typeof data !== 'object') return;
        state.appearance = { nombre: String(data.nombre || '').slice(0, 80), lema: String(data.lema || '').slice(0, 180) };
        if (data.nombre) state.guardian.nombre = String(data.nombre).slice(0, 24);
        draw();
        notify();
    }

    function setInventory(items) {
        state.inventory = (Array.isArray(items) ? items : []).slice(0, 50).map(item => ({
            id: String(item?.id || '').slice(0, 60),
            nombre: String(item?.nombre || item?.id || '').slice(0, 80)
        })).filter(item => item.id);
        notify();
    }

    function openChest(id) {
        if (!CHEST_IDS.includes(id) || state.chests.has(id)) return false;
        state.chests.add(id);
        const positions = { verde: [740, 200], ambar: [800, 310], violeta: [730, 420] };
        burst(...positions[id], CHEST_COLORS[id]);
        log(`Cofre ${id} abierto.`, 'success');
        callbacks.onChestOpened?.(id);
        draw();
        notify();
        return true;
    }

    function getSnapshot() {
        return {
            brain: state.brain ? JSON.parse(JSON.stringify(state.brain)) : null,
            appearance: { ...state.appearance },
            guardian: { ...state.guardian },
            chests: [...state.chests],
            inventory: state.inventory.map(item => ({ ...item }))
        };
    }

    function restoreSnapshot(snapshot) {
        if (!snapshot || typeof snapshot !== 'object') return;
        if (snapshot.brain) applyBrain(snapshot.brain);
        if (snapshot.appearance) applyAppearance(snapshot.appearance);
        state.chests = new Set((Array.isArray(snapshot.chests) ? snapshot.chests : []).filter(id => CHEST_IDS.includes(id)));
        if (snapshot.guardian) {
            if (Number.isFinite(snapshot.guardian.x)) state.guardian.x = clamp(snapshot.guardian.x, 55, 900);
            if (Number.isFinite(snapshot.guardian.y)) state.guardian.y = clamp(snapshot.guardian.y, 100, 450);
        }
        setInventory(snapshot.inventory);
        draw();
    }

    addEventListener('keydown', keydown);
    addEventListener('keyup', keyup);
    addEventListener('blur', clearKeys);
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    resize();

    return {
        applyBrain,
        applyAppearance,
        setInventory,
        setMovementHandler(handler) { movementHandler = typeof handler === 'function' ? handler : null; },
        setMovementEnabled(enabled) { state.movementEnabled = Boolean(enabled); if (!enabled) keys.clear(); },
        openChest,
        getSnapshot,
        restoreSnapshot,
        setTouchKey(key, pressed) { if (pressed) keys.add(key); else keys.delete(key); },
        start,
        stop,
        draw,
        destroy() {
            stop();
            removeEventListener('keydown', keydown);
            removeEventListener('keyup', keyup);
            removeEventListener('blur', clearKeys);
            removeEventListener('resize', resize);
            document.removeEventListener('visibilitychange', onVisibility);
        }
    };
}
