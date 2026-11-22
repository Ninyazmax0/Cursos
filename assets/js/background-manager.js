/**
 * Background Manager - Sistema de fondo de pantalla
 *
 * El fondo por defecto es Tokyo Night local (assets/css/tokyo-night-bg.css),
 * dibujado con CSS puro: sin GIF externos ni peticiones de red.
 * Si el usuario elige una imagen propia se guarda en localStorage y se valida
 * antes de aplicarla; si la URL falla se vuelve al fondo local y se avisa.
 */

const DEFAULT_BACKGROUNDS = {
    dark: null,
    light: null
};

// Presets disponibles. El fondo local no necesita URL.
const BACKGROUND_PRESETS = {
    tokyo: null,
    kurumi: 'https://i.pinimg.com/originals/3f/1f/27/3f1f274a2cc46f1cb6dc948b89410ea8.gif'
};

class BackgroundManager {
    constructor() {
        this.customBackground = null;
        this.init();
    }

    init() {
        this.initializeCSSVariables();
        this.loadSettings();
        this.applyBackground();
        this.setupThemeListener();
        this.applyToAllPages();
    }

    initializeCSSVariables() {
        document.documentElement.style.setProperty('--bg-day', 'none');
        document.documentElement.style.setProperty('--bg-night', 'none');
        document.documentElement.style.setProperty('--bg-fallback', '#1a1b26');
    }

    loadSettings() {
        try {
            const saved = localStorage.getItem('customBackground');
            if (saved) {
                this.customBackground = JSON.parse(saved);
            }
        } catch (e) {
            console.error('Error loading background settings:', e);
        }
    }

    saveSettings() {
        try {
            localStorage.setItem('customBackground', JSON.stringify(this.customBackground));
        } catch (e) {
            console.error('Error saving background settings:', e);
        }
    }

    applyBackground() {
        const bgDay = document.querySelector('.background-day');
        const bgNight = document.querySelector('.background-night');
        const bgUrl = this.customBackground;

        if (bgUrl) {
            const cssValue = `url("${bgUrl}")`;
            [bgDay, bgNight].forEach(el => {
                if (el) el.style.setProperty('background-image', cssValue, 'important');
            });
            document.documentElement.style.setProperty('--bg-day', cssValue);
            document.documentElement.style.setProperty('--bg-night', cssValue);
        } else {
            // Sin fondo propio manda el Tokyo Night local de tokyo-night-bg.css
            [bgDay, bgNight].forEach(el => {
                if (el) el.style.removeProperty('background-image');
            });
            document.documentElement.style.setProperty('--bg-day', 'none');
            document.documentElement.style.setProperty('--bg-night', 'none');
        }
    }

    /**
     * Comprueba que una URL de imagen cargue de verdad.
     */
    validateImage(url) {
        return new Promise((resolve) => {
            if (!url || typeof url !== 'string') {
                resolve(false);
                return;
            }
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
        });
    }

    notify(message, type = 'warning') {
        if (typeof window.showGlobalToast === 'function') {
            window.showGlobalToast('Fondo', message, type);
        } else {
            console.warn('[background-manager]', message);
        }
    }

    async setCustomBackground(imageData) {
        if (!imageData) {
            this.removeCustomBackground();
            return false;
        }

        const valid = await this.validateImage(imageData);
        if (!valid) {
            this.notify('Esa imagen no se pudo cargar. Se mantiene el fondo actual.', 'error');
            return false;
        }

        this.customBackground = imageData;
        this.applyBackground();
        this.applyToAllPages();
        this.saveSettings();
        return true;
    }

    removeCustomBackground() {
        this.customBackground = null;
        this.applyBackground();
        this.applyToAllPages();
        this.saveSettings();
    }

    hasCustomBackground() {
        return this.customBackground !== null;
    }

    getCustomBackground() {
        return this.customBackground;
    }

    applyToAllPages() {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('bgUpdate', Date.now().toString());
        }
    }

    setupThemeListener() {
        let debounceTimer = null;

        const observer = new MutationObserver(() => {
            if (debounceTimer) clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                this.applyBackground();
            }, 100);
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
}

const backgroundManager = new BackgroundManager();

window.BackgroundManager = BackgroundManager;
window.backgroundManager = backgroundManager;
window.DEFAULT_BACKGROUNDS = DEFAULT_BACKGROUNDS;
window.BACKGROUND_PRESETS = BACKGROUND_PRESETS;
