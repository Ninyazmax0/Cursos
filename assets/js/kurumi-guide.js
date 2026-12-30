
/**
 * Professional Guide System
 * Tour funcional y claro para la interfaz de la academia.
 * Page-aware: adapta los pasos según la página actual.
 */

const GUIDE_COMPLETED_KEY = 'kurumi_academy_guide_v5_pageaware';

// Detectar página actual
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('desafios_hub')) return 'desafios';
    if (path.includes('menu_inicio')) return 'menu';
    return 'other';
}

function getTourSteps(page) {
    if (page === 'desafios') {
        return [
            {
                target: null,
                title: "Bienvenido a la Arcadia de Desafíos",
                text: "Este es el centro de minijuegos de la academia. <br>Cada desafío te ayudará a practicar lo aprendido de forma divertida.",
                position: 'center'
            },
            {
                target: '[onclick*="sandbox.html"], [href*="sandbox.html"]',
                title: "Sandbox: Entorno de Práctica",
                text: "Un editor de código libre donde puedes experimentar sin afectar tu progreso.",
                position: 'right'
            },
            {
                target: '[onclick*="estudiantes.html"], [href*="estudiantes.html"]',
                title: "Comunidad de Estudiantes",
                text: "Conecta con otros estudiantes que están aprendiendo.",
                position: 'right'
            },
            {
                target: '[onclick*="tienda.html"], [href*="tienda.html"]',
                title: "Tienda de la Academia",
                text: "Usa la XP que ganas para adquirir auras y decoraciones.",
                position: 'right'
            },
            {
                target: '#inbox-btn',
                title: "Bandeja de Entrada",
                text: "Revisa los mensajes que otros estudiantes te envían.",
                position: 'bottom'
            },
            {
                target: '#background-btn',
                title: "Personalización Visual",
                text: "Cambia el fondo animado y alterna entre tema oscuro y claro.",
                position: 'bottom'
            },
            {
                target: "[title='Ayuda / Tour']",
                title: "Botón de Ayuda",
                text: "¡Listo! Puedes reiniciar este tour en cualquier momento desde este botón.",
                position: 'bottom'
            }
        ];
    }

    // Menu inicio (default)
    return [
        {
            target: null,
            title: "Bienvenido al Dashboard Principal",
            text: "Este es tu centro de control. Aquí tienes acceso directo a todos los cursos, herramientas y tu perfil de estudiante. <br>Te guiaremos por cada sección para que conozcas todas las funciones disponibles.",
            position: 'center'
        },
        {
            target: "#course-card-arcadia",
            title: "Arcadia de Desafíos",
            text: "Minijuegos rápidos para poner a prueba lo que aprendes. Gana XP extra compitiendo.",
            position: 'right'
        },
        {
            target: "#course-card-intro",
            title: "Curso: Introducción a la Programación",
            text: "Tu punto de partida recomendado. Establece los fundamentos de lógica computacional. <br>Altamente recomendado si eres principiante.",
            position: 'right'
        },
        {
            target: "#course-card-web",
            title: "Curso: Desarrollo Web",
            text: "Aprende HTML, CSS y JavaScript en un curso integrado. <br>Incluye editor de código en vivo y diccionario interactivo.",
            position: 'right'
        },
        {
            target: "#course-card-python",
            title: "Curso: Python",
            text: "20 niveles de lógica y algoritmos. Editor Monaco, tours de código y quiz evaluativo.",
            position: 'right'
        },
        {
            target: "#course-card-ruby",
            title: "Curso: Ruby on Rails",
            text: "Desarrollo web rápido con Ruby on Rails. Ideal para quienes ya dominan otro lenguaje.",
            position: 'right'
        },
        {
            target: "#course-card-db",
            title: "Curso: Bases de Datos",
            text: "Diseño de tablas, consultas SQL y gestión de datos. Fundamental para cualquier aplicación.",
            position: 'right'
        },
        {
            target: "[onclick*='sandbox.html']",
            title: "Sandbox: Entorno de Práctica",
            text: "Editor libre para experimentar con Python, Ruby y Web sin afectar tu progreso.",
            position: 'right'
        },
        {
            target: "[onclick*='estudiantes.html']",
            title: "Comunidad de Estudiantes",
            text: "Conecta con otros estudiantes, ve perfiles y envía mensajes directos.",
            position: 'right'
        },
        {
            target: "[onclick*='tienda.html']",
            title: "Tienda de la Academia",
            text: "Usa la XP para adquirir auras, decoraciones y personalizar tu perfil.",
            position: 'right'
        },
        {
            target: "#inbox-btn",
            title: "Bandeja de Entrada",
            text: "Revisa los mensajes de otros estudiantes. El indicador rojo avisa cuando hay nuevos.",
            position: 'bottom'
        },
        {
            target: "#background-btn",
            title: "Personalización Visual",
            text: "Cambia el fondo animado y alterna entre tema oscuro y claro.",
            position: 'bottom'
        },
        {
            target: "[title='Ayuda / Tour']",
            title: "Botón de Ayuda",
            text: "¡Eso es todo! Ya conoces todas las secciones. <br>Pulsa este botón en cualquier momento para reiniciar el recorrido.",
            position: 'bottom'
        }
    ];
}

export function initKurumiGuide(force = false) {
    if (!force && localStorage.getItem(GUIDE_COMPLETED_KEY)) return;
    if (document.getElementById('guide-overlay')) return;

    const page = getCurrentPage();
    const steps = getTourSteps(page);

    const overlay = document.createElement('div');
    overlay.id = 'guide-overlay';
    overlay.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 2147483646;
        opacity: 0; transition: opacity 0.3s; pointer-events: auto;
    `;

    const guideBox = document.createElement('div');
    guideBox.id = 'guide-box';
    guideBox.className = 'guide-dialog';
    guideBox.innerHTML = `
        <div class="guide-content">
            <h3 id="guide-title"></h3>
            <p id="guide-text"></p>
            <div class="guide-actions">
                <button id="guide-skip-btn" class="secondary">Saltar</button>
                <div class="flex-spacer"></div>
                <span id="guide-progress" class="progress-text">1/${steps.length}</span>
                <button id="guide-next-btn" class="primary">Siguiente ➝</button>
            </div>
        </div>
    `;

    const style = document.createElement('style');
    style.textContent = `
        .guide-dialog {
            position: fixed;
            background: #1a1b26;
            border: 1px solid #414868;
            border-top: 3px solid #7aa2f7;
            border-radius: 8px;
            padding: 24px;
            width: 380px;
            max-width: 90vw;
            box-shadow: 0 10px 40px rgba(0,0,0,0.5), 0 0 0 9999px rgba(0,0,0,0.3);
            z-index: 2147483647;
            display: flex;
            flex-direction: column;
            gap: 16px;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            color: #c0caf5;
            font-family: 'Inter', sans-serif;
        }

        .guide-content h3 {
            color: #fff;
            margin: 0 0 8px 0;
            font-size: 1.1rem;
            font-weight: 600;
            letter-spacing: 0.02em;
        }

        .guide-content p {
            margin: 0;
            line-height: 1.6;
            font-size: 0.9rem;
            color: #a9b1d6;
        }

        .guide-actions {
            display: flex;
            align-items: center;
            margin-top: 8px;
            gap: 12px;
        }

        .flex-spacer { flex: 1; }

        .progress-text {
            font-size: 0.8rem;
            color: #565f89;
            font-family: 'JetBrains Mono', monospace;
        }

        button.primary {
            background: #3b82f6;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            font-weight: 500;
            cursor: pointer;
            transition: background 0.2s;
        }

        button.primary:hover { background: #2563eb; }

        button.secondary {
            background: transparent;
            color: #565f89;
            border: none;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 0.9rem;
            cursor: pointer;
            transition: color 0.2s;
        }

        button.secondary:hover {
            color: #a9b1d6;
            background: rgba(255,255,255,0.05);
        }

        .guide-highlight {
            position: relative;
            z-index: 2147483646 !important;
            box-shadow: 0 0 0 2px #3b82f6, 0 0 0 4px rgba(59, 130, 246, 0.3) !important;
            border-radius: 6px;
            background: #1f2937;
            transition: all 0.3s;
        }
    `;

    if (!document.getElementById('guide-styles')) {
        style.id = 'guide-styles';
        document.head.appendChild(style);
    }
    
    document.body.appendChild(overlay);
    document.body.appendChild(guideBox);

    let currentStepIndex = 0;
    let stepToken = 0;

    /**
     * Busca el destino de un paso reintentando durante unos segundos.
     * Las tarjetas de los cursos se inyectan despues del DOMContentLoaded,
     * asi que el primer intento suelen fallar.
     */
    function findTarget(selector, attemptsLeft = 20) {
        return new Promise((resolve) => {
            const attempt = (remaining) => {
                const el = document.querySelector(selector);
                if (el) {
                    resolve(el);
                    return;
                }
                if (remaining <= 0) {
                    resolve(null);
                    return;
                }
                setTimeout(() => attempt(remaining - 1), 250);
            };
            attempt(attemptsLeft);
        });
    }

    function centerGuide() {
        guideBox.style.top = '50%';
        guideBox.style.left = '50%';
        guideBox.style.transform = 'translate(-50%, -50%)';
    }

    function showStep(index) {
        if (index >= steps.length) {
            finishTour();
            return;
        }

        const step = steps[index];
        const titleEl = document.getElementById('guide-title');
        const textEl = document.getElementById('guide-text');
        const nextBtn = document.getElementById('guide-next-btn');
        const progressEl = document.getElementById('guide-progress');

        // Reset highlights
        document.querySelectorAll('.guide-highlight').forEach(el => el.classList.remove('guide-highlight'));

        // Reset positioning properties from previous steps
        guideBox.style.right = 'auto';
        guideBox.style.bottom = 'auto';
        guideBox.style.left = 'auto';
        guideBox.style.top = 'auto';
        guideBox.style.transform = 'none';

        // Update content
        titleEl.textContent = step.title;
        textEl.innerHTML = step.text;
        nextBtn.textContent = index === steps.length - 1 ? "Finalizar" : "Siguiente";
        progressEl.textContent = `${index + 1}/${steps.length}`;

        if (step.target) {
            const token = ++stepToken;
            findTarget(step.target).then((targetEl) => {
                if (token !== stepToken) return;

                if (targetEl) {
                    targetEl.classList.add('guide-highlight');
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    const rect = targetEl.getBoundingClientRect();

                    if (step.position === 'right') {
                        guideBox.style.top = `${rect.top}px`;
                        guideBox.style.left = `${rect.right + 20}px`;
                    } else if (step.position === 'bottom') {
                        guideBox.style.top = `${rect.bottom + 20}px`;
                        guideBox.style.left = `${rect.left}px`;
                    } else {
                        guideBox.style.top = '50%';
                        guideBox.style.left = '50%';
                        guideBox.style.transform = 'translate(-50%, -50%)';
                    }

                    // Edge detection
                    const BOX_WIDTH = 380;
                    const BOX_HEIGHT = 200;

                    if (step.position === 'right' && parseFloat(guideBox.style.left) + BOX_WIDTH > window.innerWidth) {
                        guideBox.style.left = 'auto';
                        guideBox.style.right = '20px';
                    }

                    if (parseFloat(guideBox.style.top) + BOX_HEIGHT > window.innerHeight) {
                        guideBox.style.top = 'auto';
                        guideBox.style.bottom = '20px';
                    }
                } else {
                    console.warn('Guide target not found:', step.target);
                    centerGuide();
                }

                overlay.style.opacity = '1';
                guideBox.style.opacity = '1';
            });
        } else {
            centerGuide();
            overlay.style.opacity = '1';
            guideBox.style.opacity = '1';
        }
    }

    function finishTour() {
        localStorage.setItem(GUIDE_COMPLETED_KEY, 'true');
        closeGuide();
    }

    function closeGuide() {
        const ov = document.getElementById('guide-overlay');
        const bx = document.getElementById('guide-box');
        if (ov) ov.style.opacity = '0';
        if (bx) bx.style.opacity = '0';
        
        setTimeout(() => {
            if (ov) ov.remove();
            if (bx) bx.remove();
            document.querySelectorAll('.guide-highlight').forEach(el => el.classList.remove('guide-highlight'));
        }, 300);
    }

    document.getElementById('guide-next-btn').onclick = () => {
        currentStepIndex++;
        showStep(currentStepIndex);
    };

    document.getElementById('guide-skip-btn').onclick = () => {
        finishTour();
    };

    setTimeout(() => showStep(0), 500);
}
