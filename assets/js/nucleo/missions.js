export const LUMEN_INTRO = [
    'Hola. Soy Lumen. No voy a escribir tu código: eso te quitaría la mejor parte.',
    'Este mundo responde a tus archivos. Yo te orientaré cuando lo necesites; tú decidirás cómo construirlo.',
    'Cuando termines una prueba guiada, te daré un objetivo abierto. Ahí tendrás que pensar por tu cuenta. ¿Empezamos?'
];

export const MISSIONS = {
    identidad: {
        id: 'identidad',
        number: 1,
        title: 'Una chispa de identidad',
        shortTitle: 'Identidad',
        language: 'JSON',
        accent: '#a78bfa',
        brief: 'El guardián existe, pero no recuerda quién es. Crea cerebro.json y devuélvele una identidad.',
        objective: 'Configura nombre, color, energía y velocidad. Ejecuta y observa cómo cambia el guardián.',
        requiredFiles: ['cerebro.json'],
        starterFiles: {
            'cerebro.json': '{\n  "nombre": "",\n  "color": "violeta",\n  "energia": 50,\n  "velocidad": 3\n}'
        },
        intro: [
            'Nuestro guardián está despierto, pero no recuerda nada. Vamos a crear su identidad en un archivo llamado cerebro.json.',
            'JSON solo guarda datos: texto entre comillas, números sin comillas y estructuras entre llaves. Tú eliges los valores; el mundo los interpretará.'
        ],
        hints: [
            'Crea cerebro.json desde el explorador. Después completa los cuatro campos que aparecen en la misión.',
            'Piensa en una ficha de personaje: nombre y color son texto; energía y velocidad son números. Cada campo va separado por una coma.',
            'Pulsa Ejecutar cuando los cuatro valores estén completos. Si algo falla, lee el primer mensaje de la consola: te dirá qué campo revisar.'
        ],
        success: 'Ahí estás. No era solo texto: el guardián ya tiene una identidad que elegiste tú.',
        error: 'No intentes cambiarlo todo a la vez. Revisa el primer campo señalado y vuelve a ejecutar.'
    },
    movimiento: {
        id: 'movimiento',
        number: 2,
        title: 'El primer pensamiento',
        shortTitle: 'Movimiento',
        language: 'JavaScript',
        accent: '#7aa2f7',
        brief: 'Tiene identidad, pero sigue quieto. Escribe la función que decidirá su movimiento.',
        objective: 'Crea movimiento.js. La función decidirMovimiento recibe estado y entrada, y devuelve { x, y }.',
        requiredFiles: ['movimiento.js'],
        starterFiles: {
            'movimiento.js': 'function decidirMovimiento(estado, entrada) {\n  // entrada.teclas contiene las teclas pulsadas.\n  // Devuelve un desplazamiento: { x: 0, y: 0 }.\n  return { x: 0, y: 0 };\n}'
        },
        intro: [
            'Ahora quiero que se mueva, pero no voy a decirte cómo escribir cada línea. Primero observa el contrato: entran teclas, sale un desplazamiento.',
            'Prueba una dirección. Cuando funcione, añade las demás. Después comprobaremos los bordes y los casos extraños.'
        ],
        hints: [
            'Abre movimiento.js y busca la función decidirMovimiento. Cambia el objeto que devuelve y ejecuta.',
            'Si entrada.teclas incluye ArrowRight, el desplazamiento x debería ser positivo. Para la izquierda será negativo. La velocidad está en estado.velocidad.',
            'Empieza con una sola dirección y compruébala en el juego. Luego combina las cuatro sin sumar dos veces la misma dirección.'
        ],
        success: 'Se mueve. Y no porque yo se lo haya ordenado: tu función está tomando decisiones en cada fotograma.',
        error: 'Mira qué entra y qué sale. La consola muestra el contrato; compara el objeto devuelto con { x, y }.'
    },
    apariencia: {
        id: 'apariencia',
        number: 3,
        title: 'Una cara propia',
        shortTitle: 'Apariencia',
        language: 'HTML + CSS',
        accent: '#f472b6',
        brief: 'El guardián quiere dejar de parecer una silueta genérica. Diseña su perfil y su forma de hablar.',
        objective: 'Edita perfil.html y apariencia.css. Conserva los puntos de montaje indicados y haz que el perfil sea legible.',
        requiredFiles: ['perfil.html', 'apariencia.css'],
        starterFiles: {
            'perfil.html': '<main class="perfil">\n  <span class="perfil__insignia">N</span>\n  <section>\n    <h1 id="perfil-nombre">Guardián</h1>\n    <p id="perfil-lema">Todavía no tengo una frase propia.</p>\n  </section>\n</main>',
            'apariencia.css': '.perfil {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  color: #eef2ff;\n}\n\n.perfil__insignia {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #7c3aed;\n}'
        },
        intro: [
            'La lógica ya funciona. Ahora haz que se sienta tuyo: estructura el perfil en HTML y dale una apariencia reconocible con CSS.',
            'Tu vista previa está aislada del juego principal. Puedes experimentar sin miedo: nada de lo que escribas aquí se ejecutará como script.'
        ],
        hints: [
            'Mantén #perfil-nombre y #perfil-lema en el HTML. El juego los usa para rellenar tu contenido.',
            'HTML decide qué elementos existen; CSS decide cómo se presentan. Empieza por espaciado, contraste y tamaño antes de añadir adornos.',
            'Ejecuta la vista previa y reduce la ventana. Si algo se corta, revisa anchos fijos y la dirección del contenedor flexible.'
        ],
        success: 'Ahora tiene una presencia propia. Has cambiado la experiencia sin tocar la lógica que ya funcionaba.',
        error: 'La vista previa está aislada, así que el problema está en la estructura o en los estilos. Comprueba primero los puntos de montaje.'
    },
    inventario: {
        id: 'inventario',
        number: 4,
        title: 'El cofre que recuerda',
        shortTitle: 'Inventario',
        language: 'Python + API',
        accent: '#fbbf24',
        brief: 'Tres cofres esperan. Construye una API local que reciba peticiones y responda sin perder la cabeza.',
        objective: 'Crea api/inventario.py con manejar_inventario(peticion, inventario). Abre los tres cofres por comportamiento.',
        requiredFiles: ['api/inventario.py'],
        starterFiles: {
            'api/inventario.py': 'def manejar_inventario(peticion, inventario):\n    # peticion es un diccionario; inventario es una lista persistente.\n    # Devuelve siempre: {"ok": bool, "datos": ..., "error": ...}\n    return {\n        "ok": False,\n        "datos": None,\n        "error": {"code": "SIN_IMPLEMENTAR", "message": "Todavía no respondemos a esta petición"}\n    }'
        },
        intro: [
            'Aquí no tengo un mapa de tu solución. Tres cofres, tres comportamientos. Tú decides cómo escribir la API.',
            'Verde: agregar y listar. Ámbar: responder a un error con estructura. Violeta: evitar un duplicado o retirar correctamente.',
            'Yo puedo leer las peticiones y respuestas contigo, pero el código será tuyo. Abre un cofre y deja que el resultado te ayude a decidir el siguiente.'
        ],
        hints: [
            'Empieza solo por el cofre verde. La petición tiene accion y, al agregar, un objeto con id.',
            'Una respuesta útil siempre contiene ok, datos y error. Si ok es false, error necesita code y message; no dejes una excepción suelta.',
            'Para violeta, prueba dos veces la misma petición y observa la lista. Si el efecto se repite, decide cómo impedirlo sin romper el caso válido.'
        ],
        success: 'Tres cofres abiertos. No seguiste una receta: construiste un contrato y lo defendiste frente a casos incómodos.',
        error: 'Leamos la petición y la respuesta, no la ansiedad. ¿Qué cofre falla y qué contrato rompió esa llamada?'
    }
};

export const MISSION_ORDER = ['identidad', 'movimiento', 'apariencia', 'inventario'];

export function getMission(id) {
    return MISSIONS[id] || MISSIONS.identidad;
}

export function getNextMissionId(id) {
    const index = MISSION_ORDER.indexOf(id);
    return index >= 0 && index < MISSION_ORDER.length - 1 ? MISSION_ORDER[index + 1] : null;
}
