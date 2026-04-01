const fs = require('fs');

const pythonTemplate = fs.readFileSync('python_course.html', 'utf8');

// Function to extract course data from a broken file
function extractCourseData(filePath) {
    const text = fs.readFileSync(filePath, 'utf8');
    const start = text.indexOf('const courseData = [');
    if (start === -1) return null;
    
    // El array termina seguido de:
    const endStr = '];\n\nconsole.log("✅ courseData';
    const endStr2 = '];\r\n\r\nconsole.log';
    const endStr3 = '];\nconsole.log'
    let end = text.indexOf(endStr, start);
    if(end === -1) end = text.indexOf(endStr2, start);
    if(end === -1) end = text.indexOf(endStr3, start);
    if(end === -1) {
        // Fallback for custom search
        const logPos = text.indexOf('console.log("', start);
        end = text.lastIndexOf('];', logPos);
    }
    
    if (end !== -1) {
        return text.substring(start, end + 2);
    }
    return null;
}

// Map parameters for rebuilding
const courses = [
    {
        file: 'database_course.html',
        title: '<title>Base de Datos (SQL) - Status Code 418</title>',
        iconStr: '<div class="level-icon-wrapper bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white"><i data-lucide="database" class="w-6 h-6"></i></div>',
        lvl1Text: 'Nivel 1: Qué es una Base de Datos',
        courseNameEn: 'Database Course',
        courseNameEs: 'Curso de Base de Datos',
        courseId: 'database',
        language: 'sql',
        runnerFunc: 'runSqlCode',
        consoleMsg: '⚙️ Motor interactivo SQL en mantenimiento...'
    },
    {
        file: 'ruby_course.html',
        title: '<title>Ruby - Status Code 418</title>',
        iconStr: '<div class="level-icon-wrapper bg-red-500/20 text-red-500 group-hover:bg-red-500 group-hover:text-white"><i data-lucide="gem" class="w-6 h-6"></i></div>',
        lvl1Text: 'Nivel 1: Conceptos Básicos Ruby',
        courseNameEn: 'Ruby Course',
        courseNameEs: 'Curso de Ruby',
        courseId: 'ruby',
        language: 'ruby',
        runnerFunc: 'runRubyCode',
        consoleMsg: '⚙️ Motor interactivo Ruby en mantenimiento...'
    },
    {
        file: 'web_course.html',
        title: '<title>Desarrollo Web - Status Code 418</title>',
        iconStr: '<div class="level-icon-wrapper bg-orange-500/20 text-orange-400 group-hover:bg-orange-500 group-hover:text-white"><i data-lucide="layout" class="w-6 h-6"></i></div>',
        lvl1Text: 'Nivel 1: Fundamentos Web',
        courseNameEn: 'Web Course',
        courseNameEs: 'Curso de Desarrollo Web',
        courseId: 'web',
        language: 'html',
        runnerFunc: 'runWebCode',
        consoleMsg: '⚙️ Motor interactivo HTML en mantenimiento...'
    }
];

// Loop and rebuild
courses.forEach(cfg => {
    let dataBlock = extractCourseData(cfg.file);
    if (!dataBlock) {
        console.error("Failed to extract courseData from " + cfg.file);
        return;
    }
    
    let clone = pythonTemplate;
    
    // Replace Data Block
    clone = clone.replace(/const courseData = \[\s*\{[\s\S]*?\}\s*\];/m, dataBlock);
    
    // Basic String Replacements
    clone = clone.replace(/<title>Python - Status Code 418<\/title>/g, cfg.title);
    clone = clone.replace(/class="level-icon-wrapper".*?<\/div>/g, cfg.iconStr);
    clone = clone.replace(/Nivel 1: Conceptos Básicos/g, cfg.lvl1Text);
    clone = clone.replace(/Python Course/g, cfg.courseNameEn);
    clone = clone.replace(/Curso de Python/g, cfg.courseNameEs);
    clone = clone.replace(/const COURSE_ID = 'python';/g, `const COURSE_ID = '${cfg.courseId}';`);
    clone = clone.replace(/language: 'python'/g, `language: '${cfg.language}'`);
    clone = clone.replace(/language-python/g, `language-${cfg.language}`);
    
    // Remove Pyodide Script explicitly
    clone = clone.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/pyodide[\s\S]*?<\/script>/g, '');
    
    // Safely rewrite the 'runPythonCode' entirely
    // Find where async function runPythonCode begins
    const startRunFuncName = 'async function runPythonCode(containerId, editor) {';
    const indexStart = clone.indexOf(startRunFuncName);
    if (indexStart !== -1) {
         // Find end of the function. The python run function ends exactly BEFORE '// Obtener input del usuario'
         const indexEnd = clone.indexOf('// Obtener input del usuario');
         if (indexEnd !== -1) {
              const safeRunner = `async function ${cfg.runnerFunc}(containerId, editor) {
    if (!editor) return;
    const outputDiv = document.getElementById(containerId + '-output');
    if (!outputDiv) return;

    outputDiv.innerHTML = '<div class="console-line info">⚙️ Ejecutando...</div>';

    try {
        const doneLine = document.createElement('div');
        doneLine.className = 'console-line info';
        doneLine.textContent = '${cfg.consoleMsg}';
        outputDiv.appendChild(doneLine);
    } catch(err) {
        // Ignored
    }
    outputDiv.scrollTop = outputDiv.scrollHeight;
}

`;
              clone = clone.substring(0, indexStart) + safeRunner + clone.substring(indexEnd);
         }
    }
    
    // Also, inside printCode() there's a reference to runPythonCode as onclick listener!
    clone = clone.replace(/runPythonCode\(/g, `${cfg.runnerFunc}(`);
    
    // Disable initPyodide call so it doesn't error
    clone = clone.replace(/initPyodide\(\);/g, '// initPyodide(); deshabilitado para curso no-python');
    
    fs.writeFileSync(cfg.file, clone);
    console.log("Successfully rebuilt " + cfg.file);
});
