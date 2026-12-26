export class CodeEditor {
  constructor(root, { value = '', onChange = () => {}, onRun = () => {} } = {}) {
    this.root = root;
    this.onChange = onChange;
    this.onRun = onRun;
    this.currentLine = 1;
    this.#build();
    this.setCode(value);
  }

  #build() {
    this.root.innerHTML = `
      <div class="code-editor-shell">
        <div class="editor-toolbar">
          <div class="editor-file"><span class="file-dot"></span><span>mission.py</span><span class="file-tag">PYTHON 3</span></div>
          <div class="editor-meta"><span class="editor-status-dot"></span><span id="editor-cursor">Línea 1 · Columna 1</span></div>
        </div>
        <div class="editor-body">
          <div class="line-numbers" aria-hidden="true"></div>
          <div class="code-surface">
            <div class="active-line" aria-hidden="true"></div>
            <pre class="code-highlight" aria-hidden="true"><code class="language-python"></code></pre>
            <textarea class="code-input" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Editor de código Python" wrap="off"></textarea>
          </div>
        </div>
        <div class="editor-footer"><span><kbd>Ctrl</kbd> + <kbd>Enter</kbd> ejecutar</span><span><kbd>Tab</kbd> indentar</span><span class="editor-language">Python · UTF-8</span></div>
      </div>`;
    this.textarea = this.root.querySelector('.code-input');
    this.code = this.root.querySelector('.code-highlight code');
    this.pre = this.root.querySelector('.code-highlight');
    this.lines = this.root.querySelector('.line-numbers');
    this.activeLine = this.root.querySelector('.active-line');
    this.cursor = this.root.querySelector('#editor-cursor');
    this.textarea.addEventListener('input', () => {
      this.#render();
      this.onChange(this.getCode());
    });
    this.textarea.addEventListener('scroll', () => this.#syncScroll());
    this.textarea.addEventListener('click', () => this.#updateCursor());
    this.textarea.addEventListener('keyup', () => this.#updateCursor());
    this.textarea.addEventListener('select', () => this.#updateCursor());
    this.textarea.addEventListener('keydown', (event) => this.#handleKey(event));
  }

  #handleKey(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      this.onRun();
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      const start = this.textarea.selectionStart;
      const end = this.textarea.selectionEnd;
      const value = this.textarea.value;
      if (event.shiftKey) {
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        if (value.slice(lineStart, lineStart + 4) === '    ') {
          this.textarea.setRangeText('', lineStart, lineStart + 4, 'end');
          this.textarea.setSelectionRange(Math.max(lineStart, start - 4), Math.max(lineStart, end - 4));
        }
      } else if (start === end) {
        this.textarea.setRangeText('    ', start, end, 'end');
      } else {
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const selected = value.slice(lineStart, end).replace(/^/gm, '    ');
        this.textarea.setRangeText(selected, lineStart, end, 'select');
      }
      this.#afterEdit();
      return;
    }
    if (event.key === 'Enter') {
      const start = this.textarea.selectionStart;
      const before = this.textarea.value.slice(0, start);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^\s*/)?.[0] ?? '';
      const extra = line.trimEnd().endsWith(':') ? '    ' : '';
      if (indent || extra) {
        event.preventDefault();
        this.textarea.setRangeText(`\n${indent}${extra}`, start, this.textarea.selectionEnd, 'end');
        this.#afterEdit();
      }
      return;
    }
  }

  #afterEdit() {
    this.#render();
    this.onChange(this.getCode());
  }

  #render() {
    const value = this.textarea.value;
    const prism = globalThis.Prism;
    this.code.innerHTML = prism?.languages?.python
      ? prism.highlight(value || ' ', prism.languages.python, 'python')
      : this.#escape(value || ' ');
    const lineCount = Math.max(1, value.split('\n').length);
    this.lines.innerHTML = Array.from({ length: lineCount }, (_, index) => `<span>${index + 1}</span>`).join('');
    this.#syncScroll();
    this.#updateCursor();
  }

  #escape(value) {
    return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  #syncScroll() {
    this.pre.scrollTop = this.textarea.scrollTop;
    this.pre.scrollLeft = this.textarea.scrollLeft;
    this.lines.style.transform = `translateY(${-this.textarea.scrollTop}px)`;
    this.activeLine.style.top = `${18 + (this.currentLine - 1) * 22.4 - this.textarea.scrollTop}px`;
  }

  #updateCursor() {
    const before = this.textarea.value.slice(0, this.textarea.selectionStart);
    const row = before.split('\n');
    this.currentLine = row.length;
    const column = row[row.length - 1].length + 1;
    this.cursor.textContent = `Línea ${this.currentLine} · Columna ${column}`;
    this.activeLine.style.top = `${18 + (this.currentLine - 1) * 22.4 - this.textarea.scrollTop}px`;
  }

  setCode(value) {
    this.textarea.value = String(value ?? '');
    this.#render();
  }

  getCode() { return this.textarea.value; }

  setCurrentLine(line) {
    if (!Number.isInteger(line) || line < 1) return;
    this.currentLine = line;
    this.activeLine.style.top = `${18 + (line - 1) * 22.4 - this.textarea.scrollTop}px`;
  }

  focus() { this.textarea.focus(); }
  destroy() { this.root.replaceChildren(); }
}
