const DEFINITIONS = {
    activacion: 'Una neurona calcula z = entrada por peso, suma un sesgo y aplica sigmoide. La sigmoide comprime el resultado entre 0 y 1.',
    conexiones: 'Propagar significa llevar números de una neurona a otra. Cada neurona recibe entradas y produce una salida; la capa reúne esas salidas.',
    aprender: 'El gradiente indica cómo cambiar cada peso para reducir el error. No adivina: usa la derivada y una tasa pequeña para corregir paso a paso.',
    xor: 'Una sola neurona dibuja una frontera recta. XOR no puede separarse así; el fallo demuestra un límite matemático, no un error de sintaxis.',
    oculta: 'La capa oculta crea representaciones intermedias. Retropropagar reparte la responsabilidad del error entre todas las conexiones.',
    autonomo: 'Desplegar es usar el modelo para actuar. Una predicción se convierte en una decisión y esa decisión produce una consecuencia medible.'
};

const ALTERNATIVES = {
    activacion: 'Imagina dos grifos: los pesos deciden cuánto se abre cada uno. El sesgo es un chorro fijo. La sigmoide convierte ese total en una probabilidad.',
    conexiones: 'Piensa en relevos: la primera neurona entrega un número, no una explicación. La siguiente solo puede trabajar con ese número.',
    aprender: 'Si la respuesta era 1 y dijiste 0.2, fallaste por poco en una dirección concreta. El gradiente te dice qué pesos empujar y cuánto.',
    xor: 'Dibuja los cuatro puntos. No existe una sola línea que deje 0 y 0 a un lado y 0 y 1 mezclados correctamente: por eso necesitas otra capa.',
    oculta: 'Las neuronas ocultas aprenden dos preguntas más sencillas. La salida combina sus respuestas para resolver una pregunta que antes era imposible.',
    autonomo: 'Hasta ahora la red solo calculaba. Ahora su salida mueve un robot. Una mala predicción deja una parcela seca o la riega sin necesidad.'
};

export function createGuide(elements) {
    let mission = null;
    let hintIndex = 0;
    let alternate = false;

    function setLumen(text) { elements.lumen.textContent = text; }

    return {
        setMission(nextMission) {
            mission = nextMission;
            hintIndex = 0;
            alternate = false;
            elements.intro.textContent = mission.intro;
            elements.definition.textContent = DEFINITIONS[mission.id];
            elements.hintBox.hidden = true;
            elements.hintBox.textContent = '';
            setLumen('Yo no tengo dedos para escribir código, así que esto lo hacemos juntos: tú escribes y yo te ayudo a entender qué está pasando.');
        },
        hint() {
            if (!mission) return;
            const displayIndex = Math.min(hintIndex, mission.hints.length - 1);
            const text = mission.hints[displayIndex];
            hintIndex = Math.min(hintIndex + 1, mission.hints.length - 1);
            elements.hintBox.hidden = false;
            elements.hintBox.textContent = `Pista ${displayIndex + 1}: ${text}`;
            setLumen(displayIndex === mission.hints.length - 1 ? 'Ya tienes todo lo que sé. Ahora prueba una cosa pequeña y mira qué cambia.' : 'No hace falta verlo todo de golpe. Usa esta pista y ejecuta.');
        },
        explain() {
            if (!mission) return;
            alternate = !alternate;
            elements.definition.textContent = alternate ? ALTERNATIVES[mission.id] : DEFINITIONS[mission.id];
            setLumen(alternate ? 'Vale, cambiemos la imagen mental. La fórmula sigue siendo la misma, pero ahora puedes tocarla con la imaginación.' : 'Volvamos a la versión técnica. Comparar ambas explicaciones también ayuda.');
        },
        running() { setLumen('Estoy mirando el cálculo. Si falla, no lo tapes: el error nos dice dónde mirar.'); },
        error(message) { setLumen(`Esto todavía no sale. ${message} Corrige una cosa y vuelve a ejecutar.`); },
        success(text) { setLumen(text); }
    };
}
