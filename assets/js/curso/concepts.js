/**
 * Lecciones conceptuales "desde cero" por tema y nivel para Neurohuerto.
 * @module curso/concepts
 */

const TOPIC_CONCEPTS = {
  variables: {
    badge: 'Tema 1 · Variables',
    title: '¿Qué es una variable?',
    summary: 'Imagina una caja con nombre donde guardas un dato (un número o texto) para usarlo o cambiarlo más adelante sin tener que escribirlo otra vez.',
    diagram: [
      { left: 'dosis', arrow: '◀──', right: '3', note: 'guarda número' },
      { left: 'nombre', arrow: '◀──', right: '"brote_01"', note: 'texto va entre comillas' }
    ],
    rules: [
      'El signo = en Python no pregunta "si es igual": significa "guarda lo de la derecha dentro del nombre de la izquierda".',
      'Los números van sin comillas (3, 25); los textos o nombres de plantas van entre comillas ("brote_01").'
    ],
    example: 'agua = 20\ntotal = agua * 3\nprint(total)  # Muestra 60'
  },

  condicionales: {
    badge: 'Tema 2 · Condicionales',
    title: '¿Qué es if / else?',
    summary: 'Un condicional es un desvío en el camino: Python evalúa una pregunta (¿es verdad o mentira?) y decide qué bloque de código ejecutar.',
    diagram: [
      { left: 'if humedad < 30:', arrow: 'Sí ──▶', right: 'regar(...)', note: 'corre si es verdad' },
      { left: 'else:', arrow: 'No ──▶', right: 'esperar(1)', note: 'corre si es falso' }
    ],
    rules: [
      'Siempre termina la línea del if y del else con dos puntos (:).',
      'Todo lo que pertenece al bloque debe llevar 4 espacios de sangría a la izquierda.'
    ],
    example: 'luz = 80\nif luz >= 60:\n    activar("panel")\nelse:\n    esperar(1)'
  },

  bucles: {
    badge: 'Tema 3 · Bucles',
    title: '¿Para qué sirve un bucle?',
    summary: 'En lugar de copiar y pegar la misma instrucción muchas veces, un bucle repite un bloque automáticamente hasta recorrer todo o cumplir una condición.',
    diagram: [
      { left: 'for x in lista:', arrow: '1 por 1 ──▶', right: 'cada elemento', note: 'cantidad conocida' },
      { left: 'while condicion:', arrow: 'mientras ──▶', right: 'sea True', note: 'se detiene al cambiar' }
    ],
    rules: [
      'Igual que if, tanto for como while llevan dos puntos (:) y sangría de 4 espacios adentro.',
      'En un while, algo dentro del bucle debe cambiar la condición para no quedar atrapado para siempre.'
    ],
    example: 'for paso in range(3):\n    mover("derecha")'
  },

  funciones: {
    badge: 'Tema 4 · Funciones',
    title: '¿Qué es una función (def)?',
    summary: 'Una función es una receta con nombre propio. La defines una sola vez con def y luego la puedes llamar cuantas veces quieras pasándole datos distintos.',
    diagram: [
      { left: 'def hidratar(p, d):', arrow: 'recibe ──▶', right: 'p, d', note: 'parámetros' },
      { left: 'return resultado', arrow: 'devuelve ──▶', right: 'al que llamó', note: 'salida' }
    ],
    rules: [
      'def solo crea la receta: no se ejecuta hasta que la llamas por su nombre abajo (hidratar(...)).',
      'return entrega el resultado final hacia afuera de la función.'
    ],
    example: 'def doble(n):\n    return n * 2\n\nprint(doble(15))  # 30'
  },

  listas: {
    badge: 'Tema 5 · Listas',
    title: '¿Qué es una lista?',
    summary: 'Una lista guarda varios valores en orden dentro de corchetes [ ], separados por comas, para procesarlos uno tras otro sin crear diez variables sueltas.',
    diagram: [
      { left: 'recursos =', arrow: '──▶', right: '["semilla", "cristal"]', note: 'orden fijo' },
      { left: 'for r in recursos:', arrow: 'toma ──▶', right: 'uno cada vuelta', note: 'recorrido' }
    ],
    rules: [
      'Se escriben con corchetes cuadrados [ ] y elementos separados por comas.',
      'Al recorrerlas con for, obtienes cada elemento en el mismo orden en que fue guardado.'
    ],
    example: 'items = ["semilla", "cristal"]\nfor item in items:\n    recoger(item)'
  },

  diccionarios: {
    badge: 'Tema 6 · Diccionarios',
    title: '¿Qué es un diccionario?',
    summary: 'Un diccionario guarda datos por etiqueta ("clave": valor) dentro de llaves { }. Así buscas cada dato por su nombre en vez de recordar una posición.',
    diagram: [
      { left: '"interruptor"', arrow: ': ──▶', right: '"reactor_01"', note: 'clave → valor' },
      { left: 'config["interruptor"]', arrow: 'da ──▶', right: '"reactor_01"', note: 'lectura directa' }
    ],
    rules: [
      'Cada entrada tiene forma "clave": valor, separadas por comas dentro de { }.',
      'Para leer un dato usas corchetes con el nombre exacto de la clave: config["interruptor"].'
    ],
    example: 'cfg = {"puerta": "norte"}\nabrir(cfg["puerta"])'
  }
};

const LEVEL_OVERRIDES = {
  'condicionales-03': {
    badge: 'Condicionales · not',
    title: '¿Qué hace "not"?',
    summary: '"not" invierte un valor lógico (booleano): convierte False en True y True en False. Es útil para preguntar "¿NO hay camino?".',
    diagram: [
      { left: 'hay_camino("derecha")', arrow: 'da ──▶', right: 'False', note: 'puerta cerrada' },
      { left: 'not False', arrow: 'invierte ──▶', right: 'True', note: 'entra al if' }
    ]
  },
  'condicionales-04': {
    badge: 'Condicionales · Anidados',
    title: '¿Qué es un if dentro de otro if?',
    summary: 'Cuando necesitas cumplir dos condiciones en orden (primero detectar si hay peligro y luego revisar energía), colocas un segundo if indentado dentro del primero.',
    diagram: [
      { left: 'if detectar(...):', arrow: '4 esp ──▶', right: 'if energia >= 2:', note: 'nivel 1' },
      { left: 'activar(...)', arrow: '8 esp ──▶', right: 'solo si ambos son True', note: 'nivel 2' }
    ]
  },
  'bucles-03': {
    badge: 'Bucles · while',
    title: '¿En qué cambia while respecto a for?',
    summary: 'for recorre una cantidad fija de elementos; while sigue repitiendo indefinidamente mientras su condición siga siendo verdadera.',
    diagram: [
      { left: 'obtener_energia() > 0', arrow: 'True ──▶', right: 'regar(..., 30)', note: 'gasta 1 energía' },
      { left: 'energía llega a 0', arrow: 'False ──▶', right: 'sale del ciclo', note: 'termina seguro' }
    ]
  }
};

export function getConceptForLevel(level) {
  if (!level) return TOPIC_CONCEPTS.variables;
  const base = TOPIC_CONCEPTS[level.topic] ?? TOPIC_CONCEPTS.variables;
  const override = LEVEL_OVERRIDES[level.id];
  return override ? { ...base, ...override } : base;
}
