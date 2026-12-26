export function createFeedback({ output, counter, toastRegion }) {
    let count = 0;

    function addLog(entry) {
        const level = ['info', 'success', 'error', 'api', 'warn'].includes(entry.level) ? entry.level : 'info';
        const line = document.createElement('div');
        line.className = `console-line console-line--${level}`;
        const label = document.createElement('span');
        label.textContent = level === 'success' ? 'ÉXITO' : level === 'error' ? 'ERROR' : level === 'api' ? 'API' : level === 'warn' ? 'AVISO' : 'NÚCLEO';
        const text = document.createElement('p');
        text.textContent = String(entry.text || '').slice(0, 1600);
        line.append(label, text);
        output.appendChild(line);
        count++;
        while (output.children.length > 120) output.firstElementChild.remove();
        counter.textContent = `${count} ${count === 1 ? 'línea' : 'líneas'}`;
        output.scrollTop = output.scrollHeight;
    }

    function toast(text, type = 'info') {
        const element = document.createElement('div');
        element.className = `toast toast--${type}`;
        element.textContent = text;
        toastRegion.appendChild(element);
        setTimeout(() => element.remove(), 3800);
    }

    return {
        addLog,
        toast,
        clear() {
            output.innerHTML = '';
            count = 0;
            counter.textContent = '0 líneas';
        },
        renderTests(container, tests) {
            container.innerHTML = '';
            for (const test of tests) {
                const chip = document.createElement('span');
                chip.className = `test-chip ${test.status === 'pass' ? 'is-pass' : test.status === 'fail' ? 'is-fail' : ''}`;
                chip.textContent = test.label;
                const statusLabel = test.status === 'pass' ? 'superada' : test.status === 'fail' ? 'fallida' : 'pendiente';
                chip.setAttribute('aria-label', `${test.label}: ${statusLabel}${test.detail ? `. ${test.detail}` : ''}`);
                chip.title = test.detail || test.label;
                container.appendChild(chip);
            }
        }
    };
}
