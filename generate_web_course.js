const fs = require('fs');

const pythonCoursePath = './python_course.html';
const webCoursePath = './web_course.html';

let content = fs.readFileSync(pythonCoursePath, 'utf8');

content = content.replace(/<title>Python - Status Code 418<\/title>/g, '<title>Desarrollo Web - Status Code 418</title>');
content = content.replace(/class="level-icon-wrapper".*?<\/div>/g, '<div class="level-icon-wrapper bg-orange-500/20 text-orange-400 group-hover:bg-orange-500 group-hover:text-white"><i data-lucide="layout" class="w-6 h-6"></i></div>'); 
content = content.replace(/Nivel 1: Conceptos Básicos/g, 'Nivel 1: Fundamentos Web');
content = content.replace(/Python Course/g, 'Web Course');
content = content.replace(/Curso de Python/g, 'Curso de Desarrollo Web');
content = content.replace(/const COURSE_ID = 'python';/g, "const COURSE_ID = 'web';");
content = content.replace(/language: 'python'/g, "language: 'html'"); 
content = content.replace(/language-python/g, "language-html"); 

// Web Course Data - 20 levels
const webCourseData = [];

for (let i = 1; i <= 20; i++) {
    const titles = [
        "Estructura HTML 5", 
        "Listas y Enlaces",
        "Imágenes y Multimedia",
        "Formularios Web",
        "Introducción a CSS",
        "Selectores y Clases",
        "El Modelo de Caja (Box Model)",
        "Flexbox: Alineación",
        "CSS Grid",
        "Diseño Responsivo",
        "Introducción a JavaScript",
        "Variables y Tipos en JS",
        "El DOM y Eventos",
        "Funciones y Promesas",
        "Fetch API",
        "Introducción a React (Conceptos)",
        "Estado y Efectos",
        "Routing Básico",
        "Consumiendo APIs Externas",
        "Despliegue y Hosting"
    ];
    
    webCourseData.push({
        title: "Nivel " + i + ": " + titles[i-1],
        lesson: [
            {
                title: titles[i-1],
                dialogo: "<p>Bienvenido al módulo sobre " + titles[i-1] + ". Aquí aprenderás los fundamentos para dominar la web.</p>",
                codigo: "<!-- Ejemplo web de Nivel "+i+" -->\n<div class='curso-web'>\n  <p>Estudiando "+titles[i-1]+"</p>\n</div>",
                tourSteps: [
                    { text: "Línea clave de HTML/JS", line: 2 }
                ]
            }
        ],
        quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué función cumple el protocolo web actual en torno a " + titles[i-1] + "?", options: ["Renderizado", "Back End", "Database", "Networking"], answer: "Renderizado" })
    });
}

content = content.replace(/const courseData = \[\s*\{[\s\S]*?\}\s*\];/m, 'const courseData = ' + JSON.stringify(webCourseData, null, 4) + ';');

fs.writeFileSync(webCoursePath, content);
console.log('Web Course generated successfully');
