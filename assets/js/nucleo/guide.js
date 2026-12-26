import { getMission, LUMEN_INTRO } from './missions.js';

export function createGuide(root, callbacks = {}) {
    const text = root.querySelector('#guide-text');
    const nextButton = root.querySelector('#guide-next');
    const hintButton = root.querySelector('#guide-hint');
    const demo = document.getElementById('function-demo');
    const cycle = document.getElementById('lesson-cycle');
    const glossary = document.getElementById('glossary');
    const glossaryDefinition = document.getElementById('glossary-definition');
    let lines = [];
    let index = 0;
    let missionId = 'identidad';
    let lastError = '';
    let lesson = null;
    let hintLevel = 0;

    function setExpression(name) {
        root.dataset.expression = name;
    }

    function clearLessonDecorations() {
        document.querySelectorAll('.lesson-target').forEach(element => element.classList.remove('lesson-target'));
    }

    function renderGlossary(step) {
        glossary.innerHTML = '';
        glossaryDefinition.textContent = '';
        const terms = step.glossary || [];
        glossary.hidden = terms.length === 0;
        for (const item of terms) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'glossary-term';
            button.textContent = item.term;
            button.setAttribute('aria-label', `Definición de ${item.term}`);
            button.addEventListener('click', () => { glossaryDefinition.textContent = item.definition; });
            glossary.appendChild(button);
        }
    }

    function renderCycle() {
        if (!lesson) return;
        const progress = lesson.getProgress();
        cycle.hidden = false;
        cycle.querySelectorAll('[data-phase]').forEach((element, phaseIndex) => {
            const phases = ['Entiendo', 'Planeo', 'Escribo', 'Pruebo'];
            element.classList.toggle('is-current', element.dataset.phase === progress.phase);
            element.classList.toggle('is-done', phases.indexOf(element.dataset.phase) < phases.indexOf(progress.phase) || progress.done);
        });
    }

    function updateLessonActions(step) {
        clearLessonDecorations();
        nextButton.hidden = step.requires !== 'acknowledge';
        demo.hidden = step.id > 3;
        renderGlossary(step);
        renderCycle();
        if (step.target) document.querySelector(step.target)?.classList.add('lesson-target');
    }

    function showStep(step) {
        text.textContent = step.text;
        updateLessonActions(step);
        setExpression(step.type === 'challenge' ? 'celebrate' : step.type === 'explain' || step.type === 'demo' ? 'happy' : 'thinking');
    }

    function render() {
        if (lesson) updateLessonActions(lesson.getStep());
        else {
            clearLessonDecorations();
            cycle.hidden = true;
            demo.hidden = true;
            glossary.hidden = true;
            glossaryDefinition.textContent = '';
        }
        text.textContent = lines[index] || getMission(missionId).objective;
        if (!lesson) nextButton.hidden = index >= lines.length - 1;
        root.classList.remove('guide--speaking');
        requestAnimationFrame(() => root.classList.add('guide--speaking'));
    }

    function show(event, data = {}) {
        if (lesson && (event === 'intro' || event === 'custom')) {
            showStep(lesson.getStep());
            return;
        }
        const mission = getMission(missionId);
        if (event === 'intro') lines = LUMEN_INTRO;
        else if (event === 'mission') lines = mission.intro;
        else if (event === 'success') lines = [mission.success];
        else if (event === 'error') lines = [mission.error, String(data.error || lastError || mission.objective).slice(0, 220)];
        else if (event === 'chest') lines = [`Cofre ${data.id} abierto. Observa qué llamada lo desbloqueó y usa esa pista para el siguiente.`];
        else if (event === 'custom') lines = Array.isArray(data.lines) ? data.lines : [String(data.text || '')];
        else lines = [mission.objective];
        index = 0;
        setExpression(event === 'success' ? 'celebrate' : event === 'error' ? 'thinking' : 'happy');
        render();
    }

    function setMission(id, showIntro = true) {
        lesson = null;
        missionId = getMission(id).id;
        lastError = '';
        if (showIntro) show('mission');
    }

    function setLesson(engine) {
        lesson = engine;
        hintLevel = 0;
        showStep(lesson.getStep());
    }

    function next() {
        if (lesson) {
            callbacks.onLessonAction?.('acknowledge');
            return;
        }
        if (index < lines.length - 1) {
            index++;
            render();
        } else {
            callbacks.onFinished?.(missionId);
        }
    }

    function hint(level = 0) {
        if (lesson) {
            const safeLevel = Math.max(0, Math.min(3, level));
            showHint(safeLevel);
            return safeLevel;
        }
        const mission = getMission(missionId);
        const safeLevel = Math.max(0, Math.min(2, level));
        show('custom', { text: mission.hints[safeLevel] });
        return safeLevel;
    }

    function showHint(level) {
        if (!lesson) return '';
        const safeLevel = Math.max(0, Math.min(3, level));
        hintLevel = (safeLevel + 1) % 4;
        text.textContent = lesson.getHint(safeLevel);
        setExpression('thinking');
        return lesson.getHint(safeLevel);
    }

    nextButton.addEventListener('click', next);
    hintButton.addEventListener('click', () => lesson ? showHint(hintLevel) : hint(0));
    document.getElementById('demo-start').addEventListener('click', () => {
        document.getElementById('demo-output').textContent = '{ x: 5, y: 0 }';
        callbacks.onLessonAction?.('demo');
    });

    return {
        show,
        next,
        hint,
        showHint,
        setMission,
        setLesson,
        showStep,
        setExpression,
        celebrate() { setExpression('celebrate'); show('success'); },
        reactToError(error) {
            lastError = typeof error === 'string' ? error : error?.message || String(error);
            show('error', { error: lastError });
        },
        getCurrentText() { return text.textContent; }
    };
}
