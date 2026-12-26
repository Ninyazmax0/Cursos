const STEPS = [
    {
        id: 0,
        type: 'explain',
        requires: 'acknowledge',
        phase: 'Entiendo',
        target: '#guide-next',
        text: 'Yo te enseño, pero no escribo por ti. ¿Ves estas manos? No tengo dedos. Soy una estrella, no un teclado. Tú escribirás; yo te explicaré cada cosa.',
        hints: [
            'Primero vamos a entender qué hace una función. No necesitas saber programación todavía.',
            'Una función es como una máquina: recibe algo y devuelve algo. Tú decides qué hace dentro.',
            'Imagina una licuadora: entra fruta y sale jugo. Una función recibe datos y devuelve un resultado.',
            'Pulsa Continuar. Te mostraré la máquina funcionando antes de pedirte código.'
        ]
    },
    {
        id: 1,
        type: 'demo',
        requires: 'demo',
        phase: 'Planeo',
        target: '#demo-start',
        text: 'Mira: una tecla entra en la máquina y un movimiento sale. Eso es una función: entrada, instrucciones y resultado.',
        example: 'function encenderLuz() {\n  return "La luz está encendida";\n}',
        glossary: [
            { term: 'función', definition: 'Una máquina de instrucciones: recibe datos, hace algo con ellos y devuelve un resultado.' },
            { term: 'entrada', definition: 'El dato que le das a una función para que trabaje.' },
            { term: 'salida', definition: 'El resultado que una función devuelve.' }
        ],
        hints: [
            'Pulsa la demostración y observa qué cambia a la derecha de la máquina.',
            'La entrada es lo que recibe la función. La salida es lo que devuelve.',
            'En este ejemplo distinto, encenderLuz devuelve un mensaje. No necesitas movimiento todavía.',
            'Pulsa “Probar la máquina”. Después te enseñaré qué datos viajan por ella.'
        ]
    },
    {
        id: 2,
        type: 'explain',
        requires: 'acknowledge',
        phase: 'Planeo',
        target: '#guide-next',
        text: 'Una variable guarda un dato. Un número es 5. Un texto es "hola". Una lista agrupa valores como ["ArrowRight"]. Un objeto reúne datos con nombres: { x: 5, y: 0 }.',
        glossary: [
            { term: 'variable', definition: 'Una etiqueta que guarda un valor para usarlo después.' },
            { term: 'lista', definition: 'Una colección ordenada de valores entre corchetes, como ["A", "B"].' },
            { term: 'objeto', definition: 'Un grupo de datos con nombres, como { x: 5, y: 0 }.' }
        ],
        hints: [
            'Observa los ejemplos de datos, no el código complejo todavía.',
            'Una variable es una etiqueta que guarda un valor. estado.velocidad significa “la velocidad guardada en estado”.',
            'Una lista usa corchetes [] y un objeto usa llaves {} con nombres y valores.',
            'Pulsa Continuar. Cambiarás un solo valor para ver cómo responde la máquina.'
        ]
    },
    {
        id: 3,
        type: 'edit',
        requires: 'edit',
        phase: 'Escribo',
        target: '#editor',
        text: 'Ahora te toca. En return { x: 0, y: 0 }, cambia x: 0 por x: 5. No cambies nada más todavía.',
        hints: [
            'Busca la palabra return dentro de movimiento.js.',
            'return devuelve un resultado. Aquí devuelve un objeto con dos números: x e y.',
            'Un ejemplo distinto sería { x: 2, y: 0 }, que indicaría dos pasos a la derecha.',
            'Sustituye únicamente el 0 después de x: por 5 y ejecuta cuando termines.'
        ]
    },
    {
        id: 4,
        type: 'explain',
        requires: 'acknowledge',
        phase: 'Escribo',
        target: '#guide-next',
        text: 'if significa “si se cumple esto”. includes pregunta si una lista contiene un valor. Con ellos la función puede decidir qué hacer según la tecla.',
        hints: [
            'Vamos a hacer que la función responda solo cuando vea una tecla concreta.',
            'entrada.teclas.includes("ArrowRight") devuelve true si esa tecla está en la lista y false si no está.',
            'Piensa en un portero: si tu nombre está en la lista, te deja pasar. if hace una comprobación parecida.',
            'Pulsa Continuar. Escribiremos la primera condición juntos.'
        ]
    },
    {
        id: 5,
        type: 'edit',
        requires: 'run',
        phase: 'Escribo',
        target: '#run-button',
        text: 'Añade una condición: si entrada.teclas incluye ArrowRight, devuelve tu velocidad en x y cero en y. Si no, devuelve cero en ambos.',
        hints: [
            'Necesitas comprobar entrada.teclas antes de devolver el objeto.',
            'Una condición tiene if (comprobación) { resultado cuando es verdadera } y después un resultado para el resto.',
            'En otro ejemplo, if (lista.includes("rojo")) devolvería un valor solo cuando rojo esté presente.',
            'Usa estado.velocidad para x cuando la tecla sea ArrowRight. Después pulsa Ejecutar.'
        ]
    },
    {
        id: 6,
        type: 'predict',
        requires: 'predict',
        phase: 'Pruebo',
        target: '#world',
        text: 'Antes de probar, piensa: si x es positiva va a la derecha, ¿qué hará una x negativa? Compruébalo cambiando el signo y observando al guardián.',
        hints: [
            'Haz una predicción antes de editar. No tienes que acertar para continuar.',
            'Los signos indican dirección: positivo avanza en un sentido y negativo en el contrario.',
            'Si positivo es derecha, negativo será izquierda. Prueba el valor contrario y mira el resultado.',
            'Cambia x: 5 por x: -5, ejecuta y observa. Después restaura una dirección que te sirva.'
        ]
    },
    {
        id: 7,
        type: 'edit',
        requires: 'run',
        phase: 'Pruebo',
        target: '#editor',
        text: 'Ya tienes una dirección y una condición. Añade las otras tres con la ayuda que necesites. Esta vez no escribiré las condiciones por ti.',
        hints: [
            'Repite la idea, no necesariamente las mismas líneas: cada tecla cambia una coordenada.',
            'ArrowLeft usa x negativa. ArrowUp usa y negativa. ArrowDown usa y positiva.',
            'Piensa en el plano: x es horizontal, y es vertical. Cada dirección solo cambia el eje que le corresponde.',
            'Añade las tres condiciones restantes y ejecuta cuando las cuatro funcionen.'
        ]
    },
    {
        id: 8,
        type: 'challenge',
        requires: 'run',
        phase: 'Pruebo',
        target: '#world',
        text: 'Reto abierto: haz que el movimiento diagonal no sea más rápido que el recto, o añade WASD sin romper las flechas. Tú eliges cómo resolverlo.',
        hints: [
            'Elige solo una mejora y comprueba que lo anterior sigue funcionando.',
            'WASD son otras teclas: W arriba, A izquierda, S abajo y D derecha.',
            'En diagonal puedes dividir ambas componentes por la raíz cuadrada de 2 para conservar una velocidad parecida.',
            'Ejecuta cuando tu mejora funcione. Las estrellas comprobarán el comportamiento, no tu estilo.'
        ]
    }
];

export function getLessonStep(missionId, stepId) {
    if (missionId !== 'movimiento') throw new Error('Esta aventura guiada pertenece al nivel 2.');
    return STEPS.find(step => step.id === Number(stepId)) || null;
}

export function getLessonSteps(missionId) {
    if (missionId !== 'movimiento') return [];
    return STEPS.map(step => ({ ...step }));
}
