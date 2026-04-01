const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("Iniciando modo limpieza y empaque profesional...");

// Lista de archivos clave a limpiar y copiar
const filesToProcess = [
    'python_course.html',
    'ruby_course.html',
    'database_course.html',
    'web_course.html',
    'sandbox.html',
    'perfil_usuario.html',
    'logros.html',
    'assets/js/achievements.js',
    'assets/js/course_system.js',
    'assets/js/dictionaries.js',
    'assets/js/predefined-profiles.js',
    'assets/css/auras.css'
];

// Regex para remover o reemplazar referencias informales / Kurumi
const informalTerms = [
    { regex: /Ara ara~/gi, replacement: "Hola mundo" },
    { regex: /Kurumi/gi, replacement: "System" },
    { regex: /fufufu/gi, replacement: "" },
    { regex: /sirvienta/gi, replacement: "asistente" },
    { regex: /🖤/g, replacement: "" }
];

// Reemplazo de emojis básicos en textos clave (para profesionalismo)
const emojisToRemove = /🟢|🎓|➡️|➔|✅|❌|⚠️|ℹ️/g;

filesToProcess.forEach(filePath => {
    if (!fs.existsSync(filePath)) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Quitar "Kurumismos"
    informalTerms.forEach(term => {
        content = content.replace(term.regex, term.replacement);
    });

    // Quitar Emojis
    content = content.replace(emojisToRemove, "");

    if (content !== original) {
        fs.writeFileSync(filePath, content);
        console.log(`[LIMPIADO] ${filePath}`);
    }

    // Copiar al directorio github-upload preservando estructura
    const destPath = path.join('github-upload', filePath);
    const destDir = path.dirname(destPath);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }
    fs.copyFileSync(filePath, destPath);
    console.log(`[COPIADO] ${filePath} -> github-upload/`);
});

// Auto-commit git
try {
    console.log("Ejecutando Git Add & Commit...");
    execSync('git add .');
    execSync('git commit -m "refactor: Cleanup UI, apply strict mode, remove challenges, fix achievements"');
    console.log("✅ Git commit exitoso.");
} catch (e) {
    if (e.stdout) {
        console.log("Aviso Git (quizás no había cambios o no existe el repo local): " + e.stdout.toString());
    }
}

console.log("Listo para ser subido.");
