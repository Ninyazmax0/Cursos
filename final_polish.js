const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("Iniciando pulido final 'Esposa & Profesional'...");

const githubDir = 'github-upload';

// Purgado masivo de emojis y términos informales
const informalTerms = [
    { regex: /Ara ara~/gi, replacement: "Hola mundo" },
    { regex: /fufufu/gi, replacement: "" },
    { regex: /sirvienta/gi, replacement: "asistente" },
    { regex: /mi amor/gi, replacement: "estudiante" },
    { regex: /cariño/gi, replacement: "usuario" },
    { regex: /dominame bb/gi, replacement: "bienvenido" }
];

// Lista extendida de emojis para purgar del código fuente
const emojisToRemove = /🟢|🎓|➡️|➔|✅|❌|⚠️|ℹ️|✨|🛡️|🔥|💎|🌟|⭐|🏆|👑|🖤|💔|❣️|❤️|💗|💓|💖|💙|💚|💛|🧡|💜|🤍|🤎|🖤|😊|😉|😍|😘|😚|😋|😜|😝|😛|🤑|😎|🤓|🧐|😏|😒|😞|😔|😟|😕|🙁|☹️|😣|😖|😫|😩|🥺|😢|😭|😤|😠|😡|🤬|🤯|😳|🥵|🥶|😱|😨|😰|😥|😓|🫣|🫠|🤥|😶|🫥|😐|😑|😯|😦|😧|😮|😲|🥱|😴|🤤|😪|😵|😵‍💫|🫨|🤐|🥴|🤢|🤮|🤧|😷|🤒|🤕|🤑|🤠|😈|👿|👹|👺|🤡|💩|👻|💀|☠️|👽|👾|🤖|🎃|😺|😸|😻|😼|😽|🙀|😿|😾|🤲|👐|🙌|👏|🤝|👍|👎|👊|✊|🤛|🤜|🤞|✌️|🤟|🤘|👌|🤌|🤏|👈|👉|👆|👇|☝️|✋|🤚|🖐️|🖖|👋|🤙|💪|🦾|🖕|✍️|🙏|🦶|🦵|🦿|💄|💋|👄|🦷|👅|👂|🦻|👃|👣|👁️|👀|🧠|🫀|🫁|🦴|🦷|👅/g;

function walk(dir, callback) {
    fs.readdirSync(dir).forEach( f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
    });
}

walk(githubDir, (filePath) => {
    // Solo archivos HTML y JS
    if (!filePath.endsWith('.html') && !filePath.endsWith('.js')) return;
    
    // NO limpiar kurumi-guide.js (respetando identidad)
    if (filePath.includes('kurumi-guide.js')) {
        console.log(`[PRESERVADO] ${filePath} (Identidad mantenida)`);
        return;
    }

    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Limpiar términos informales
    informalTerms.forEach(term => {
        content = content.replace(term.regex, term.replacement);
    });

    // Limpiar Emojis
    content = content.replace(emojisToRemove, "");

    if (content !== original) {
        fs.writeFileSync(filePath, content);
        console.log(`[PULIDO] ${filePath}`);
    }
});

// Final Git Commit
try {
    console.log("Ejecutando Commit Final...");
    execSync('git add .');
    execSync('git commit -m "refactor: complete final professionalization and emoji removal for public release"');
    console.log("✅ Proyecto entregado en Git.");
} catch(e) {
    console.log("Aviso Git: " + (e.stdout || e.message));
}

console.log("¡Listo para subir a GitHub manually!");
