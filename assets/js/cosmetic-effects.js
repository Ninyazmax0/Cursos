/**
 * Cosmetic Effects for Status Code 418
 * Particulas de aura sobre el cursor. Solo corre mientras hay particulas
 * vivas, usa un sprite en cache por color y no repinta el canvas a cada
 * frame si no hay nada que dibujar.
 */

class CosmeticEffects {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.initialized = false;
        this.running = false;
        this.sprites = new Map();
        this.lastSpawn = 0;
        this.equippedAura = localStorage.getItem('equippedAuraCursor') || 'none';

        window.addEventListener('auraChanged', (e) => {
            this.equippedAura = e.detail.auraId;
            localStorage.setItem('equippedAuraCursor', this.equippedAura);
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) this.stop();
            else if (this.particles.length) this.start();
        });
    }

    init() {
        if (this.initialized) return;

        this.canvas = document.createElement('canvas');
        this.canvas.id = 'cosmetic-canvas';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '9999';
        document.body.appendChild(this.canvas);

        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => this.addParticle(e.clientX, e.clientY), { passive: true });
        this.initialized = true;
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    sprite(color) {
        if (this.sprites.has(color)) return this.sprites.get(color);
        const c = document.createElement('canvas');
        c.width = 24;
        c.height = 24;
        const g = c.getContext('2d');
        const grad = g.createRadialGradient(12, 12, 0, 12, 12, 12);
        grad.addColorStop(0, color);
        grad.addColorStop(0.35, color);
        grad.addColorStop(1, 'transparent');
        g.fillStyle = grad;
        g.fillRect(0, 0, 24, 24);
        this.sprites.set(color, c);
        return c;
    }

    addParticle(x, y) {
        const now = Date.now();
        if (now - this.lastSpawn < 55) return;
        this.lastSpawn = now;

        let user = {};
        try {
            user = JSON.parse(localStorage.getItem('currentUser') || '{}');
        } catch (e) { /* sesion no disponible */ }

        const aura = user.equippedAura;
        if (!aura || aura === 'aura-none') return;

        let color = '#7aa2f7';
        if (aura.includes('moon')) color = '#e2e8f0';
        if (aura.includes('bride')) color = '#ff7ac6';
        if (aura.includes('fire') || aura.includes('magma')) color = '#f7768e';
        if (aura.includes('nature')) color = '#9ece6a';
        if (aura.includes('gold') || aura.includes('time')) color = '#e0af68';
        if (aura.includes('hacker')) color = '#00ff00';

        this.particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 1.6,
            vy: (Math.random() - 0.5) * 1.6,
            size: Math.random() * 2 + 1.5,
            life: 1,
            sprite: this.sprite(color),
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: (Math.random() - 0.5) * 0.12
        });

        if (this.particles.length > 30) this.particles.shift();
        this.start();
    }

    start() {
        if (this.running || !this.ctx || document.hidden) return;
        this.running = true;
        this.lastFrame = performance.now();
        requestAnimationFrame((t) => this.frame(t));
    }

    stop() {
        this.running = false;
        if (this.ctx) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    frame(now) {
        if (!this.running) return;
        const dt = Math.min(2.5, (now - this.lastFrame) / 16.7);
        this.lastFrame = now;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.wobble += p.wobbleSpeed * dt;
            p.x += (p.vx + Math.cos(p.wobble) * 0.4) * dt;
            p.y += (p.vy + Math.sin(p.wobble) * 0.4) * dt;
            p.life -= 0.018 * dt;

            if (p.life <= 0) {
                this.particles.splice(i, 1);
                continue;
            }

            const size = p.size * (0.6 + p.life * 2.4);
            this.ctx.globalAlpha = Math.max(0, p.life);
            this.ctx.drawImage(p.sprite, p.x - size, p.y - size, size * 2, size * 2);
        }

        this.ctx.globalAlpha = 1;

        if (this.particles.length) {
            requestAnimationFrame((t) => this.frame(t));
        } else {
            this.running = false;
        }
    }
}

window.cosmeticEffects = new CosmeticEffects();
document.addEventListener('DOMContentLoaded', () => {
    let user = {};
    try {
        user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    } catch (e) { /* sesion no disponible */ }
    if (user.equippedAura && user.equippedAura !== 'aura-none') {
        window.cosmeticEffects.init();
    }
});
