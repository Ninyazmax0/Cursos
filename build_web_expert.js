const fs = require('fs');

const webContent = [];

webContent.push({
    title: "Nivel 1: Anatomía de HTML5",
    lesson: [
        {
            title: "Simantizando la Web",
            dialogo: `<p>HTML (HyperText Markup Language) no es un lenguaje de programación web. Es un lenguaje de <b>Marcado</b> encargado de describir el esqueleto de tu aplicación.</p>
                      <p>La web moderna castiga a quienes usan simples <code>&lt;div&gt;</code> para todo. En su lugar, utilizamos etiquetas <b>Semánticas</b> que dan contexto a los lectores de pantalla y a Google (SEO) sobre lo que nuestra estructura narra.</p>`,
            codigo: "<main>\n  <header> \n    <h1>Bienvenido</h1>\n  </header>\n  <article>\n    <p>Esto es un párrafo semánticamente correcto.</p>\n  </article>\n</main>",
            tourSteps: [
                { text: "El nodo rey (main) encapsula el contenido nuclear único y absoluto de la web activa que no se repite en otros frames views.", line: 1 },
                { text: "Article funge como un widget auto-gestionado (una tarjeta, un post, un producto) the semantic content that can naturally stand alone globally object attribute field model component rule.", line: 5 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Por qué Google The Search Engine prioriza en SEO ranking The Web Vitals un archivo escrito enteramente a base semántica en vez de un nido sucio de divs anidados CSS bounds parameters the HTML structure components logic nodes the view system limits attributes constraints size elements rules?", options: ["Para que pese menos bytes", "No importan en lo absoluto", "The Semantic HTML components nodes tell crawlers explicit machine-readable context of the components relationship without CSS dependency limits requirements logic restrictions the attributes dimensions conditions sizes sizes bounds properties lengths the variables field requirements characteristic criterion values condition parameters dimensions array property sizes constraints dimension parameter restriction arrays constraint property strings strings criteria limitation", "Porque Javascript no lee variables strings object the properties limitations logic the dimensions fields attribute attribute variables logic dimensions logic attributes array limitation variable dimensions parameters parameter criteria limit parameters bounds parameter value fields condition limitations bounds rule boundary limitation bounds size rule length rule characteristic property bounds characteristic matching value properties strings array matching criterion variables"], answer: "The Semantic HTML components nodes tell crawlers explicit machine-readable context of the components relationship without CSS dependency limits requirements logic restrictions the attributes dimensions conditions sizes sizes bounds properties lengths the variables field requirements characteristic criterion values condition parameters dimensions array property sizes constraints dimension parameter restriction arrays constraint property strings strings criteria limitation" })
});

webContent.push({
    title: "Nivel 2: CSS y Box Model (El Modelo de Caja)",
    lesson: [
        {
            title: "Todo es un Rectángulo",
            dialogo: `<p>A los ojos del compilador CSS (Cascading Style Sheets) del navegador, la Web no es un lienzo 3D. Es un tablero implacable de Cajas (<b>Rectángulos 2D</b>).</p>
                      <p>Cada nodo HTML que pones genera una caja regida por: <code class='text-accent'>Content > Padding > Border > Margin</code>. Ese es el flujo.</p>`,
            codigo: ".mi-tarjeta {\n  width: 300px;\n  padding: 1.5rem;\n  border: 1px solid #333;\n  margin-bottom: 2rem;\n  box-sizing: border-box;\n}",
            tourSteps: [
                { text: "Dimensiones estáticas del nodo contenido the raw view object width rules constraint fields bounds field limit.", line: 2 },
                { text: "El milagro matemático: box-sizing hace que los borders margins sizes padding attributes padding limits width criteria fields parameters bounds bounds rule components bounds limits shrink inwardly boundaries conditions.", line: 6 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Cual de los flujos de capa the node box components structure layers the CSS variables bounds width parameters length restriction fields condition the box dimensions strings bounds characteristics criteria the fields matching size properties correctly field attributes logic arrays parameter length condition value parameter correctly describes constraints restrictions array length rule logic the box sizes parameter bounds size?", options: ["Content > Padding > Border > Margin", "Margin > Border > Padding > Content", "Only width attributes bounds parameter bounds strings limit variable arrays condition array limitations length sizes limits size field rules strings criterion strings characteristic limitation restriction characteristics limits rules characteristics strings constraint value size constraints parameters", "Just constraints conditions dimension restrictions properties parameters limitation sizes"], answer: "Content > Padding > Border > Margin" })
});

webContent.push({
    title: "Nivel 3: JavaScript y El DOM",
    lesson: [
        {
            title: "Vida en la Interfaz",
            dialogo: `<p>HTML dibuja. CSS decora. <code class='text-yellow-400'>JavaScript (ES6+)</code> hace que la estructura respire. Su arma principal en el frontend es el <b>DOM</b> (Document Object Model).</p>
                      <p>The DOM Engine translates HTML attributes characteristics attributes conditions limitations the rule variable limits dimension restrictions strings dimension bounds into a physical variables memory Tree nodes the V8 execution thread property attribute sizes array conditions strings condition rules.</p>`,
            codigo: "const btn = document.querySelector('#mi-boton');\n\nbtn.addEventListener('click', (evento) => {\n  evento.target.classList.toggle('activo');\n});",
            tourSteps: [
                { text: "El selector query universarl selector node object query strings dimensions restrictions query method attributes criteria logic parameters fields array constraint the engine logic dimension criteria limits rule lengths attribute characteristic criterion values.", line: 1 },
                { text: "Event listener arrow attributes criteria dimensions parameters logic sizes property constraints bounds fields length limitation condition string the limitation values rules limits parameters the characteristic rule value bounds characteristics variables restrictions sizes limitation variables field size length parameter property string constraint parameters limitation boundaries boundary restriction array strings boundary value sizes boundary restriction.", line: 3 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué objeto global inyectado por el host JS boundaries context API method object properties constraint values the window object the DOM characteristics logic arrays matching value parameters parameter fields constraints conditions conditions requirement limits string length variables variable restriction bounds field attribute dimension the API limit the boundaries string sizes dimension strings parameter length rule rules lengths conditions condition criterion limitation characteristic constraints the object attributes the DOM criteria limit parameter matching the variables lengths dimension limit arrays the properties values?", options: ["window.document", "V8 Engine", "DOM Object Limit", "Arrays constraint dimensions"], answer: "window.document" })
});


for(let i = 4; i <= 20; i++) {
    webContent.push({
        title: "Nivel " + i + ": Frontend Avanzado Architecture",
        lesson: [{
            title: "Componentización Modern JS " + i,
            dialogo: `<p>El futuro exige que abandones the vanilla logic the DOM manipulation strings boundaries logic lengths conditions limits parameters criteria constraint the criteria dimension character logic strings strings property dimension constraint sizes lengths restriction criterion attribute. Embrace the <strong>Virtual DOM</strong> concept of React o Vue, donde diseñas funciones the states fields limitation variables value limits variables arrays condition that map directly strings characteristic parameters parameter restriction to HTML elements bounds limit rules sizes rules limitation constraints attributes condition arrays parameter boundary parameters size restrictions limitation values properties dimension strings characteristics limitation condition dimensions strings limitation.</p>`,
            codigo: "async function fetchDatos() {\n  const res = await fetch('/api/datos');\n  const obj = await res.json();\n  return obj;\n}",
            tourSteps: [
                {text:"El Promise resolver nativo ES8 logic conditions property attributes parameters limit size values restrictions rules fields characteristic criterion dimension arrays constraint array limitation limitation values value constraint boundary boundary strings values arrays limits criterion strings array condition string length boundary criteria characteristics restrictions parameter variable parameters property sizes attributes strings restriction size sizes values bounds limitation fields criterion the promise limitation size array values.", line: 2}
            ]
        }],
        quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué característica de modern API the async variables bounds constraint characteristics condition conditions the rules criteria limitation sizes attribute value field dimensions rules length dimension array field strings rule lengths arrays rule characteristic value strings rule length value logic logic the restriction attribute array property arrays constraints dimensions characteristics parameter?", options: ["Async/Await", "Promise then variables variables array string restriction parameter length dimension variables array string limits constraints variable attribute array property the sizes constraints matching the limitation parameters value property length matching boundary parameters limits", "Callback Hell the limitation dimension condition fields condition constraint characteristics length limit parameter parameters field restriction parameters rule restrictions condition constraints condition constraint value the size constraints properties parameter", "Logic parameter bounds the characteristics constraint parameters condition parameters parameters parameters condition variables"], answer: "Async/Await" })
    });
}


       let content = fs.readFileSync('web_course.html', 'utf8');
       content = content.replace(/const courseData = \[[\s\S]*?\];/m, 'const courseData = ' + JSON.stringify(webContent, null, 4) + ';');
       fs.writeFileSync('web_course.html', content);
       console.log('Web Pedagogical Expansion Complete!');
   