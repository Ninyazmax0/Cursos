const fs = require('fs');
let file = 'web_course.html';
let text = fs.readFileSync(file, 'utf8');

text = text.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/pyodide.*><\/script>/g, '');
text = text.replace(/async function runPythonCode/g, 'async function runWebCode');

const motorRegex = /try \{[\s\S]*?pyodide\.globals\.set[\s\S]*?outputDiv\.scrollTop = outputDiv\.scrollHeight;\s*\}/gm;
const replaceWith = `
try {
    const doneLine = document.createElement('div');
    doneLine.className = 'console-line info';
    doneLine.textContent = '⚙️ Pre-visualización HTML en mantenimiento...';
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
console.log('Fixed web runner');
