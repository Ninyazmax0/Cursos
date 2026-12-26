let monacoPromise;

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = () => reject(new Error('No se pudo descargar Monaco.'));
        document.head.appendChild(script);
    });
}

function loadMonaco() {
    if (monacoPromise) return monacoPromise;
    monacoPromise = (async () => {
        if (!window.require) {
            await loadScript('https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.33.0/min/vs/loader.min.js');
        }
        window.require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.33.0/min/vs' } });
        await new Promise((resolve, reject) => {
            window.require(['vs/editor/editor.main'], resolve, reject);
        });
        return window.monaco;
    })();
    return monacoPromise;
}

export function createEditor({ textarea, monacoHost, onChange, onCursor, theme = 'arcadia-nucleo', fontSize = 12, lineHeight = 0 }) {
    let editor = null;
    let monacoApi = null;
    let value = textarea.value;
    let language = 'plaintext';
    let silent = false;
    let decorationIds = [];
    let pendingHighlight = null;

    function applyHighlight(lineNumber, kind = 'explain') {
        const line = Number(lineNumber);
        if (!Number.isFinite(line) || line < 1) {
            pendingHighlight = null;
            if (editor) decorationIds = editor.deltaDecorations(decorationIds, []);
            return;
        }
        pendingHighlight = { line, kind };
        if (editor && monacoApi) {
            const model = editor.getModel();
            const safeLine = Math.min(line, model ? model.getLineCount() : line);
            const cls = kind === 'error'
                ? 'cp-line-error'
                : kind === 'task'
                    ? 'cp-line-task'
                    : 'cp-line-explain';
            decorationIds = editor.deltaDecorations(decorationIds, [
                {
                    range: new monacoApi.Range(safeLine, 1, safeLine, 1),
                    options: {
                        isWholeLine: true,
                        className: cls,
                        linesDecorationsClassName: `${cls}-gutter`
                    }
                }
            ]);
            editor.revealLineInCenterIfOutsideViewport(safeLine);
        } else {
            const lines = textarea.value.split('\n');
            const clamped = Math.min(line, lines.length);
            let start = 0;
            for (let i = 0; i < clamped - 1; i++) start += lines[i].length + 1;
            const end = start + (lines[clamped - 1]?.length ?? 0);
            textarea.setSelectionRange(start, end);
        }
    }

    function changed(content) {
        value = content;
        if (!silent) onChange?.(value);
    }

    textarea.addEventListener('input', () => changed(textarea.value));
    textarea.addEventListener('click', reportTextareaCursor);
    textarea.addEventListener('keyup', reportTextareaCursor);

    function reportTextareaCursor() {
        const before = textarea.value.slice(0, textarea.selectionStart);
        const lines = before.split('\n');
        onCursor?.({ lineNumber: lines.length, column: lines.at(-1).length + 1 });
    }

    loadMonaco().then(monaco => {
        monacoApi = monaco;
        monaco.editor.defineTheme('arcadia-nucleo', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '66739a', fontStyle: 'italic' },
                { token: 'keyword', foreground: 'c4b5fd' },
                { token: 'string', foreground: 'a7f3d0' },
                { token: 'number', foreground: 'fbbf24' }
            ],
            colors: {
                'editor.background': '#0c1125',
                'editor.foreground': '#cdd8f5',
                'editorLineNumber.foreground': '#44516f',
                'editorLineNumber.activeForeground': '#a78bfa',
                'editor.lineHighlightBackground': '#171c35',
                'editorCursor.foreground': '#a78bfa',
                'editor.selectionBackground': '#7c3aed55'
            }
        });
        monaco.editor.defineTheme('tokyo-night', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '565f89', fontStyle: 'italic' },
                { token: 'keyword', foreground: 'bb9af7' },
                { token: 'type', foreground: '7dcfff' },
                { token: 'identifier', foreground: 'c0caf5' },
                { token: 'string', foreground: '9ece6a' },
                { token: 'number', foreground: 'ff9e64' },
                { token: 'delimiter', foreground: '89ddff' }
            ],
            colors: {
                'editor.background': '#1f2335',
                'editor.foreground': '#c0caf5',
                'editorLineNumber.foreground': '#4f5a82',
                'editorLineNumber.activeForeground': '#7dcfff',
                'editor.lineHighlightBackground': '#292e42',
                'editorCursor.foreground': '#7dcfff',
                'editor.selectionBackground': '#3d59a180',
                'editorIndentGuide.background': '#2b314a',
                'editorIndentGuide.activeBackground': '#4b557d'
            }
        });
        monaco.editor.defineTheme('sakura-night', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '6b6a86', fontStyle: 'italic' },
                { token: 'keyword', foreground: '#c59cf5' },
                { token: 'type', foreground: '#c59cf5' },
                { token: 'identifier', foreground: '#e8e4f5' },
                { token: 'string', foreground: '#a8e0a0' },
                { token: 'number', foreground: '#f0b26a' },
                { token: 'delimiter', foreground: '#f2a0c8' },
                { token: 'operator', foreground: '#f2a0c8' }
            ],
            colors: {
                'editor.background': '#191a24',
                'editor.foreground': '#e8e4f5',
                'editorLineNumber.foreground': '#5d5478',
                'editorLineNumber.activeForeground': '#b9a8e8',
                'editor.lineHighlightBackground': '#20212e',
                'editorCursor.foreground': '#c59cf5',
                'editor.selectionBackground': '#3b3454',
                'editorIndentGuide.background': '#2a2940',
                'editorIndentGuide.activeBackground': '#4a4470'
            }
        });
        editor = monaco.editor.create(monacoHost, {
            value,
            language,
            theme: theme === 'tokyo-night' ? 'tokyo-night' : theme === 'sakura-night' ? 'sakura-night' : 'arcadia-nucleo',
            automaticLayout: true,
            fontSize: fontSize || 12,
            ...(lineHeight ? { lineHeight } : {}),
            fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbersMinChars: 3,
            padding: { top: 12, bottom: 12 },
            smoothScrolling: false,
            cursorSmoothCaretAnimation: 'off'
        });
        textarea.hidden = true;
        monacoHost.hidden = false;
        editor.onDidChangeModelContent(() => changed(editor.getValue()));
        editor.onDidChangeCursorPosition(event => onCursor?.(event.position));
        if (pendingHighlight) {
            applyHighlight(pendingHighlight.line, pendingHighlight.kind);
        }
    }).catch(() => {
        textarea.hidden = false;
        monacoHost.hidden = true;
    });

    return {
        getValue() { return editor ? editor.getValue() : textarea.value; },
        setValue(content) {
            silent = true;
            value = String(content ?? '');
            textarea.value = value;
            if (editor) editor.setValue(value);
            silent = false;
        },
        setLanguage(nextLanguage) {
            language = nextLanguage || 'plaintext';
            if (editor && monacoApi) monacoApi.editor.setModelLanguage(editor.getModel(), language);
        },
        highlightLine(lineNumber, kind = 'explain') {
            applyHighlight(lineNumber, kind);
        },
        clearHighlight() {
            applyHighlight(null);
        },
        focus() { if (editor) editor.focus(); else textarea.focus(); },
        getMode() { return editor ? 'monaco' : 'textarea'; },
        dispose() { if (editor) editor.dispose(); }
    };
}
