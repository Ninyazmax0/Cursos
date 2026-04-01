/**
 * MASTER PATCHER - Status Code 418 Academy
 * 
 * Applies these changes to all course HTML files:
 * 1. Remove challenge button HTML
 * 2. Inject dictionaries.js script tag
 * 3. Add showNextLevelButton() call in showResults()
 * 4. Expose courseData as window.courseData
 * 5. Inject sandbox button into Monaco code block header
 * 6. Wire showKeywordTooltip to use globalDictionary  
 * 7. Fix language-specific keyword dict selection
 */

const fs = require('fs');

const courses = [
    { file: 'python_course.html', courseId: 'python', language: 'python' },
    { file: 'database_course.html', courseId: 'database', language: 'sql' },
    { file: 'ruby_course.html', courseId: 'ruby', language: 'ruby' },
    { file: 'web_course.html', courseId: 'web', language: 'html' }
];

courses.forEach(course => {
    let text = fs.readFileSync(course.file, 'utf8');
    
    console.log(`\n=== Processing ${course.file} ===`);
    
    // -------------------------------------------------------
    // 1. REMOVE challenge button HTML (the <a id="code-challenge-btn"> tag)
    // -------------------------------------------------------
    const challengeBtnRegex = /<a id="code-challenge-btn"[\s\S]*?<\/a>\s*/g;
    const countBefore = (text.match(challengeBtnRegex) || []).length;
    text = text.replace(challengeBtnRegex, '');
    console.log(`  ✅ Removed ${countBefore} challenge button(s)`);

    // -------------------------------------------------------
    // 2. INJECT dictionaries.js + dictionaries hook BEFORE </script> on the main script
    //    We inject after <script src="assets/js/course_system.js">
    // -------------------------------------------------------
    if (!text.includes('assets/js/dictionaries.js')) {
        text = text.replace(
            '<script src="assets/js/course_system.js"></script>',
            '<script src="assets/js/course_system.js"></script>\n    <script src="assets/js/dictionaries.js"></script>'
        );
        console.log('  ✅ Injected dictionaries.js script tag');
    } else {
        console.log('  ℹ️  dictionaries.js already present');
    }

    // -------------------------------------------------------
    // 3. PATCH showResults() to call showNextLevelButton()
    //    We find "markLevelCompleted(currentLevel);" and add after it
    // -------------------------------------------------------
    const markLevelTarget = 'markLevelCompleted(currentLevel);';
    const nextLevelCall = `markLevelCompleted(currentLevel);\n        // Show Next Level Button\n        showNextLevelButton(currentLevel);`;
    if (text.includes(markLevelTarget) && !text.includes('showNextLevelButton')) {
        text = text.replace(markLevelTarget, nextLevelCall);
        console.log('  ✅ Patched showResults() -> showNextLevelButton()');
    } else {
        if (text.includes('showNextLevelButton')) {
            console.log('  ℹ️  showNextLevelButton already patched');
        } else {
            console.log('  ⚠️  Could not find markLevelCompleted target');
        }
    }

    // -------------------------------------------------------
    // 4. EXPOSE courseData as window.courseData
    // -------------------------------------------------------
    const courseDataConsoleLog = `console.log("✅ courseData loaded successfully"`;
    const windowCourseDataPatch = `window.courseData = courseData;\nconsole.log("✅ courseData loaded successfully"`;
    if (text.includes(courseDataConsoleLog) && !text.includes('window.courseData = courseData;')) {
        text = text.replace(courseDataConsoleLog, windowCourseDataPatch);
        console.log('  ✅ Exposed courseData as window.courseData');
    }

    // -------------------------------------------------------
    // 5. PATCH showKeywordTooltip to use global dictionary by course
    //    Find the line: const doc = keywordDocs[word];
    //    Replace with universal dict lookup
    // -------------------------------------------------------
    const oldKeywordLookup = 'const doc = keywordDocs[word];';
    const newKeywordLookup = `// Use global dictionary for the correct course language
    const langDict = (window.globalDictionary && window.globalDictionary['${course.courseId}']) || {};
    const doc = langDict[word] || (typeof keywordDocs !== 'undefined' ? keywordDocs[word] : null);`;
    if (text.includes(oldKeywordLookup)) {
        text = text.replace(oldKeywordLookup, newKeywordLookup);
        console.log('  ✅ Patched showKeywordTooltip to use globalDictionary');
    } else if (!text.includes('langDict')) {
        console.log('  ⚠️  Could not find keywordDocs lookup');
    }

    // -------------------------------------------------------
    // 6. ADD sandbox button to Monaco code block header
    //    Find the header.innerHTML assignment and add sandbox button
    // -------------------------------------------------------
    const sandboxTarget = `<span class="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded border border-gray-700">Preview</span>`;
    const sandboxReplacement = `<div class="flex items-center gap-2">
                <button 
                    onclick="(function(btn){ const edId = btn.closest('.code-block-monaco-wrapper').querySelector('[id^=code-block-monaco]')?.id; const ed = monaco.editor.getEditors ? monaco.editor.getEditors().find(e => e.getContainerDomNode()?.id === edId || e.getContainerDomNode()?.parentElement?.id === edId) : null; const code = ed ? ed.getValue() : ''; const lang = btn.dataset.lang || '${course.language}'; window.open('sandbox.html?lang=' + lang + '&code=' + btoa(unescape(encodeURIComponent(code))), '_blank'); })(this)" 
                    data-lang="${course.language}"
                    class="flex items-center gap-1 px-2 py-1 bg-accent/20 hover:bg-accent/40 text-accent text-xs rounded border border-accent/30 transition-all"
                    title="Abrir en Sandbox">
                    <i data-lucide="external-link" class="w-3 h-3"></i> Sandbox
                </button>
                <span class="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded border border-gray-700">Preview</span>
            </div>`;
    
    if (text.includes(sandboxTarget) && !text.includes('data-lang=')) {
        // Replace only instance in initializeCodeBlockMonaco header
        text = text.replace(sandboxTarget, sandboxReplacement);
        console.log('  ✅ Added sandbox button to Monaco code block');
    } else {
        if (text.includes('data-lang=')) {
            console.log('  ℹ️  Sandbox button already present');
        } else {
            console.log('  ⚠️  Could not find Preview span target');
        }
    }

    // -------------------------------------------------------
    // 7. PATCH the monaco lesson editor language for non-python courses
    // -------------------------------------------------------
    if (course.courseId !== 'python') {
        // Fix the main lesson Monaco editor language if it's still 'python'
        const lessonEditorLangOld = `language: 'python',\n                                theme: 'tokyo-night',\n                                readOnly: true,\n                                minimap: { enabled: false }`;
        const lessonEditorLangNew = `language: '${course.language}',\n                                theme: 'tokyo-night',\n                                readOnly: true,\n                                minimap: { enabled: false }`;
        if (text.includes(lessonEditorLangOld)) {
            text = text.replace(new RegExp(lessonEditorLangOld, 'g'), lessonEditorLangNew);
            console.log(`  ✅ Fixed main lesson Monaco language to '${course.language}'`);
        }
        
        // Also fix the startChat session Monaco detection language
        const legacyLangOld = "language: 'python'";
        const legacyLangNew = `language: '${course.language}'`;
        const countLang = (text.match(/language: 'python'/g) || []).length;
        if (countLang > 0) {
            text = text.replace(/language: 'python'/g, legacyLangNew);
            console.log(`  ✅ Changed ${countLang} occurrences of language: 'python' to '${course.language}'`);
        }
    }

    // -------------------------------------------------------
    // 8. Fix COURSE_ID in progress saving (match the correct course)
    // -------------------------------------------------------
    const pythonProgressKeyOld = `'pythonCourseProgress'`;
    const correctProgressKey = `'${course.courseId}CourseProgress'`;
    if (course.courseId !== 'python' && text.includes(pythonProgressKeyOld)) {
        text = text.replace(new RegExp(pythonProgressKeyOld, 'g'), correctProgressKey);
        console.log(`  ✅ Fixed localStorage progress key to '${course.courseId}CourseProgress'`);
    }
    
    // Fix python-specific log messages
    if (course.courseId !== 'python') {
        text = text.replace(/Sincronizando curso Python\.\.\./g, `Sincronizando curso ${course.courseId}...`);
        text = text.replace(/Error Init Python/g, `Error Init ${course.courseId}`);
        text = text.replace(/Progress Saved to Firestore/g, 'Progress Saved to Firestore');
        text = text.replace(/python progress/g, `${course.courseId} progress`);
        text = text.replace(/pythonProgress/g, `${course.courseId}Progress`);
        text = text.replace(/Inicializando progreso Python vacío/g, `Inicializando progreso ${course.courseId} vacío`);
        console.log(`  ✅ Fixed python-specific messages to use '${course.courseId}'`);
    }

    fs.writeFileSync(course.file, text);
    console.log(`  💾 Saved ${course.file}`);
});

console.log('\n✅ All courses patched successfully!');
