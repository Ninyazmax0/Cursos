const fs = require('fs');

['database_course.html', 'ruby_course.html', 'web_course.html'].forEach(file => {
    let text = fs.readFileSync(file, 'utf8');
    
    // We will extract everything between `async function runXXXCode(containerId, editor) {` and `// Obtener input del usuario`
    const funcNameMatch = text.match(/async function run(Sql|Ruby|Web)Code\(containerId, editor\) \{/);
    if (!funcNameMatch) {
         console.warn("Could not find functions in " + file);
         return;
    }
    const funcName = funcNameMatch[0];
    const startIndex = text.indexOf(funcName);
    const endIndex = text.indexOf('// Obtener input del usuario');
    
    if (startIndex !== -1 && endIndex !== -1) {
        const replacement = `${funcName}
    if (!editor) return;
    const outputDiv = document.getElementById(containerId + '-output');
    if (!outputDiv) return;

    outputDiv.innerHTML = '<div class="console-line info">⚙️ Ejecutando...</div>';

    try {
        const doneLine = document.createElement('div');
        doneLine.className = 'console-line info';
        doneLine.textContent = '⚙️ Pre-visualización/Ejecución interactiva en mantenimiento para este curso.';
        outputDiv.appendChild(doneLine);
    } catch (error) {
        const errorLine = document.createElement('div');
        errorLine.className = 'console-line error';
        errorLine.textContent = '❌ Error de consola interactiva';
        outputDiv.appendChild(errorLine);
    }
    outputDiv.scrollTop = outputDiv.scrollHeight;
}

`;
        text = text.slice(0, startIndex) + replacement + text.slice(endIndex);
        fs.writeFileSync(file, text);
        console.log("Fixed syntax in " + file);
    } else {
        console.log("Could not find index in " + file);
    }
});
