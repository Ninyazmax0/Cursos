const fs = require('fs');

['database_course.html', 'ruby_course.html'].forEach(file => {
   let text = fs.readFileSync(file, 'utf8');
   
   // Remover pyodide import
   text = text.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/pyodide.*><\/script>/g, '');
   
   // Cambiar runPythonCode por runSqlCode / runRubyCode
   text = text.replace(/async function runPythonCode/g, 'async function ' + (file.includes('database') ? 'runSqlCode' : 'runRubyCode'));
   
   // Reemplazar la logica de pyodide dentro del motor
   const motorRegex = /try \{[\s\S]*?pyodide\.globals\.set[\s\S]*?outputDiv\.scrollTop = outputDiv\.scrollHeight;\s*\}/g;
   const replaceWith = `
   try {
        const doneLine = document.createElement('div');
        doneLine.className = 'console-line info';
        doneLine.textContent = '⚙️ Motor interactivo en mantenimiento para este lenguaje. Próximamente se integrará ejecución real.';
        outputDiv.appendChild(doneLine);
   } catch (error) {
        const errorLine = document.createElement('div');
        errorLine.className = 'console-line error';
        errorLine.textContent = '❌ Error de consola interactiva';
        outputDiv.appendChild(errorLine);
   }
   outputDiv.scrollTop = outputDiv.scrollHeight;
   `;
   text = text.replace(motorRegex, replaceWith);

   fs.writeFileSync(file, text);
   console.log('Fixed runners in ' + file);
});
