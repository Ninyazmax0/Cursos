/* =========================================================
   Arcadia Nocturne - shell visual compartido.
   Se carga al final del <head> de cada pagina:
   - marca el documento con la clase de pagina,
   - devuelve el fondo local si quedo pisado con "none",
   - monta capas de ambiente (orbes, estrellas, grano),
   - decora sidebar y heroe,
   - revela tarjetas al entrar en pantalla,
   - parallax suave con puntero.
   No toca la logica de ninguna pagina.
   ========================================================= */
(function () {
    'use strict';

    var root = document.documentElement;
    var FILE = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var SLUG = (FILE.replace(/\.html?$/, '') || 'index').replace(/[^a-z0-9]+/g, '-');
    var REDUCED = false;
    try {
        REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) { /* sin matchMedia */ }

    root.classList.add('academia-ui');
    root.classList.add('ac-page-' + SLUG);

    var HERO_INDEX = {
        'menu-inicio': '01 / Cursos',
        'desafios-hub': '02 / Desafios',
        'perfil-usuario': '03 / Perfil',
        'tienda': '04 / Tienda',
        'logros': '05 / Logros',
        'ranking-desafios': '06 / Ranking'
    };

    var HERO_LABEL = {
        'menu-inicio': 'Arcadia Nocturne',
        'desafios-hub': 'Camara de retos',
        'perfil-usuario': 'Archivo personal',
        'tienda': 'Bazar lunar',
        'logros': 'Sala de trofeos',
        'ranking-desafios': 'Tabla de honor'
    };

    /* ---------- Fondo ---------- */
    function clearNoneBackgrounds() {
        ['--bg-day', '--bg-night'].forEach(function (prop) {
            var value = root.style.getPropertyValue(prop);
            if (value && /^\s*none\s*$/i.test(value)) {
                root.style.removeProperty(prop);
            }
        });

        var layers = document.querySelectorAll('.background-container, .background-day, .background-night');
        for (var i = 0; i < layers.length; i++) {
            var el = layers[i];
            var inline = el.style.getPropertyValue('background-image');
            if (inline && /^\s*none\s*$/i.test(inline)) {
                el.style.removeProperty('background-image');
            }
        }
    }

    function ensureBackgroundLayers() {
        if (!document.body) return;
        var container = document.querySelector('.background-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'background-container';
            container.setAttribute('aria-hidden', 'true');
            document.body.insertBefore(container, document.body.firstChild);
        }
        if (!container.querySelector('.background-day')) {
            var day = document.createElement('div');
            day.className = 'background-day';
            day.setAttribute('aria-hidden', 'true');
            container.appendChild(day);
        }
        if (!container.querySelector('.background-night')) {
            var night = document.createElement('div');
            night.className = 'background-night';
            night.setAttribute('aria-hidden', 'true');
            container.appendChild(night);
        }
    }

    /* ---------- Ambiente ---------- */
    function ensureAmbient() {
        if (!document.body || document.querySelector('.ac-ambient')) return;
        var ambient = document.createElement('div');
        ambient.className = 'ac-ambient';
        ambient.setAttribute('aria-hidden', 'true');
        ambient.innerHTML =
            '<div class="ac-orb ac-orb--one"></div>' +
            '<div class="ac-orb ac-orb--two"></div>' +
            '<div class="ac-orb ac-orb--three"></div>' +
            '<div class="ac-stars"></div>';
        document.body.insertBefore(ambient, document.body.firstChild);
    }

    /* ---------- Marca lateral ---------- */
    function decorateSidebar() {
        var sidebar = document.querySelector('.sidebar');
        if (!sidebar || sidebar.querySelector('.ac-side-brand')) return;
        var brand = document.createElement('a');
        brand.className = 'ac-side-brand';
        brand.href = 'menu_inicio.html';
        brand.setAttribute('aria-label', 'Arcadia - volver al inicio');
        brand.innerHTML =
            '<span class="ac-sigil">418</span>' +
            '<span class="ac-side-brand-copy">' +
                '<strong>ARCADIA</strong>' +
                '<small>Status Code 418</small>' +
            '</span>';
        sidebar.insertBefore(brand, sidebar.firstChild);
    }

    /* ---------- Heroe ---------- */
    function decorateHero() {
        var banner = document.querySelector('.welcome-banner');
        if (banner && !banner.querySelector('.ac-hero-index')) {
            var caption = document.createElement('span');
            caption.className = 'ac-hero-caption';
            caption.textContent = HERO_LABEL[SLUG] || 'Arcadia Nocturne';
            banner.appendChild(caption);

            var index = document.createElement('span');
            index.className = 'ac-hero-index';
            index.textContent = HERO_INDEX[SLUG] || '00 / Arcadia';
            banner.appendChild(index);
        }

        var courseHeader = document.querySelector('.course-header');
        if (courseHeader && !courseHeader.querySelector('.ac-hero-caption')) {
            var tag = document.createElement('span');
            tag.className = 'ac-hero-caption';
            tag.textContent = HERO_LABEL[SLUG] || 'Curso';
            courseHeader.appendChild(tag);
        }
    }

    /* ---------- Revelado ---------- */
    var REVEAL_SELECTOR = [
        '.course-card-new',
        '.achievement-card',
        '.stat-card',
        '.profile-card',
        '.pf-card',
        '.podium-card',
        '.ranking-row',
        '.active-students-section',
        '.welcome-banner',
        '.filter-bar'
    ].join(',');

    var observer = null;
    if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('ac-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }

    function decorateReveals() {
        var nodes = document.querySelectorAll(REVEAL_SELECTOR);
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.classList.contains('ac-reveal') || el.classList.contains('ac-in')) continue;
            el.classList.add('ac-reveal');
            var delay = Math.min(i * 45, 240);
            if (delay && !REDUCED) el.style.transitionDelay = delay + 'ms';
            if (observer) observer.observe(el);
            else el.classList.add('ac-in');
        }
    }

    /* ---------- Parallax ---------- */
    function initParallax() {
        if (REDUCED) return;
        var ambient = document.querySelector('.ac-ambient');
        if (!ambient) return;
        var fine = true;
        try {
            fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        } catch (e) { /* asumir puntero fino */ }
        if (!fine) return;

        var pending = false;
        var px = 0;
        var py = 0;

        function apply() {
            pending = false;
            ambient.style.setProperty('--ac-px', px.toFixed(3));
            ambient.style.setProperty('--ac-py', py.toFixed(3));
        }

        window.addEventListener('pointermove', function (event) {
            px = (event.clientX / window.innerWidth - 0.5) * 2;
            py = (event.clientY / window.innerHeight - 0.5) * 2;
            if (!pending) {
                pending = true;
                window.requestAnimationFrame(apply);
            }
        }, { passive: true });
    }

    /* ---------- Arranque ---------- */
    var timers = [];

    function boot() {
        clearNoneBackgrounds();
        ensureBackgroundLayers();
        ensureAmbient();
        decorateSidebar();
        decorateHero();
        decorateReveals();
        initParallax();

        window.setTimeout(decorateReveals, 700);
        window.setTimeout(decorateReveals, 1600);
        window.setTimeout(decorateReveals, 3000);

        if (document.body) {
            var mo = new MutationObserver(function () {
                window.clearTimeout(mo._t);
                mo._t = window.setTimeout(decorateReveals, 240);
            });
            mo.observe(document.body, { childList: true, subtree: true });
        }

        window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
                root.classList.add('ac-page-ready');
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

    [0, 400, 1200, 2400].forEach(function (ms) {
        timers.push(window.setTimeout(clearNoneBackgrounds, ms));
    });
    window.addEventListener('load', clearNoneBackgrounds);

    window.AcademiaShell = {
        refresh: function () {
            clearNoneBackgrounds();
            ensureBackgroundLayers();
            ensureAmbient();
            decorateSidebar();
            decorateHero();
            decorateReveals();
        },
        slug: SLUG
    };
})();
