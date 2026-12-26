/**
 * Verificador lógico y sistema de pistas contextuales para Neurohuerto.
 * @module curso/verifier
 */

function stripComments(source) {
  return String(source ?? '')
    .split('\n')
    .map(line => line.replace(/#.*$/, ''))
    .join('\n');
}

function findLineNumber(source, regex) {
  const lines = String(source ?? '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const clean = lines[i].replace(/#.*$/, '');
    if (regex.test(clean)) return i + 1;
  }
  return null;
}

function checkConceptUsage(level, source) {
  const clean = stripComments(source);
  const id = level?.id || '';
  const topic = level?.topic || '';

  if (topic === 'condicionales' && !/\bif\b/.test(clean)) {
    return 'Lograste el resultado directo, pero esta misión busca que uses un condicional "if" para decidir según el sensor o el camino.';
  }
  if (id === 'bucles-03' && !/\bwhile\b/.test(clean)) {
    return 'Esta misión practica el ciclo "while" (mientras quede energía). Úsalo en lugar de repetir llamadas sueltas.';
  }
  if ((id === 'bucles-01' || id === 'bucles-02' || id === 'bucles-04' || id === 'listas-01') && !/\bfor\b/.test(clean)) {
    return '¡Casi! Recuerda resolverlo recorriendo con un bucle "for" en lugar de repetir instrucciones a mano.';
  }
  if (topic === 'funciones' && !/\bdef\b/.test(clean)) {
    return 'Esta misión entrena funciones con "def". Define la función y llámala para completarla de verdad.';
  }
  if (id === 'diccionarios-01' && !/\[['"]interruptor['"]\]|\.get\(['"]interruptor['"]\)/.test(clean)) {
    return 'Accede al valor del diccionario usando configuracion["interruptor"] en lugar de escribir el texto directo.';
  }
  return null;
}

function describeWorldGap(level, snapshot, actions) {
  if (!snapshot) {
    return 'El código corrió, pero no se alcanzó el objetivo de la misión.';
  }

  const plants = Object.values(snapshot.plants ?? {});
  const dryPlants = plants.filter(p => (p.moisture ?? 0) < 60);
  if (plants.length > 0 && dryPlants.length > 0 && (level.topic !== 'variables' || level.id !== 'variables-04')) {
    const first = dryPlants[0];
    if (level.id === 'bucles-04') {
      const below50 = plants.filter(p => (p.moisture ?? 0) < 50);
      if (below50.length > 0) {
        return `Faltaron plantas por regar: "${below50[0].id}" quedó con ${Math.round(below50[0].moisture ?? 0)}% de humedad (necesita al menos 50%).`;
      }
    } else if (level.id === 'variables-03') {
      if ((first.moisture ?? 0) < 70) {
        return `"${first.id}" quedó con ${Math.round(first.moisture ?? 0)}% de humedad (en este nivel necesita al menos 70%).`;
      }
    } else if ((first.moisture ?? 0) < 60) {
      return `"${first.id}" quedó con ${Math.round(first.moisture ?? 0)}% de humedad y necesita llegar al menos a 60%.`;
    }
  }

  const closedDoors = Object.values(snapshot.doors ?? {}).filter(d => !d.open);
  if (closedDoors.length > 0) {
    return `La puerta "${closedDoors[0].id}" sigue cerrada. Acércate y usa abrir("${closedDoors[0].id}").`;
  }

  const openDoors = Object.values(snapshot.doors ?? {}).filter(d => d.open);
  if (openDoors.length > 0) {
    return `Abriste "${openDoors[0].id}", pero el explorador todavía no cruzó al otro lado. Añade pasos con mover("derecha").`;
  }

  const uncollected = Object.values(snapshot.items ?? {}).filter(item => !item.collected);
  if (uncollected.length > 0) {
    return `Todavía falta recoger "${uncollected[0].id}". Muévete hasta quedar junto al objeto y llama recoger("${uncollected[0].id}").`;
  }

  const inactiveSwitches = Object.values(snapshot.switches ?? {}).filter(sw => !sw.active);
  if (inactiveSwitches.length > 0) {
    return `El mecanismo "${inactiveSwitches[0].id}" sigue apagado. Acércate y ejecuta activar("${inactiveSwitches[0].id}").`;
  }

  if (level.id === 'bucles-03' && (snapshot.energy ?? 0) > 0) {
    return `Todavía quedó ${snapshot.energy} de energía. El ciclo while debe seguir regando hasta agotarla.`;
  }

  if (!actions || actions.length === 0) {
    return 'Tu código no ejecutó ninguna acción en el huerto.';
  }

  return 'Revisa los valores o condiciones: todavía falta cumplir una parte del objetivo.';
}

export function analyzeExecution({ level, code, result, snapshot, notices = [], actions = [] }) {
  const source = String(code ?? '');
  const clean = stripComments(source);

  if (!clean.trim()) {
    return {
      status: 'error',
      runState: 'error',
      runLabel: 'Código vacío',
      mood: 'sorpresa',
      speech: '¡El editor está vacío! Escribe instrucciones antes de ejecutar.',
      consoleSummary: 'No había código que ejecutar.',
      highlightLine: 1,
      highlightKind: 'error'
    };
  }

  if (!result?.ok) {
    const err = result?.error;
    const line = Number.isFinite(err?.line) ? err.line : null;
    let speech = 'Algo falló en Python. Revisa la consola y la línea marcada.';
    if (err?.name === 'SyntaxError') {
      speech = `Error de sintaxis${line ? ` en la línea ${line}` : ''}: revisa los dos puntos (:), comillas o paréntesis.`;
    } else if (err?.name === 'IndentationError') {
      speech = `Error de sangría${line ? ` en la línea ${line}` : ''}: alinea los 4 espacios dentro de tu bloque.`;
    } else if (err?.name === 'NameError') {
      speech = `Nombre desconocido${line ? ` en la línea ${line}` : ''}: verifica que la variable o el ID del mapa esté bien escrito.`;
    } else if (err?.name === 'TimeoutError') {
      speech = 'Tu programa quedó en un ciclo infinito o tardó demasiado. Revisa la condición del bucle.';
    }
    return {
      status: 'error',
      runState: 'error',
      runLabel: 'Error en Python',
      mood: 'enfadada',
      speech,
      consoleSummary: null,
      highlightLine: line,
      highlightKind: 'error'
    };
  }

  const passLine = findLineNumber(source, /^\s*pass\b/);
  if (!result.completed && passLine && actions.length === 0) {
    return {
      status: 'fail',
      runState: 'error',
      runLabel: 'Falta completar',
      mood: 'pensando',
      speech: `Todavía dejaste "pass" en la línea ${passLine}. "pass" no hace nada: cámbialo por la acción de la misión.`,
      consoleSummary: `Línea ${passLine}: el marcador "pass" impidió ejecutar la acción.`,
      highlightLine: passLine,
      highlightKind: 'task'
    };
  }

  if (!result.completed && notices.length > 0) {
    return {
      status: 'fail',
      runState: 'error',
      runLabel: 'Acción bloqueada',
      mood: 'sorpresa',
      speech: notices[0],
      consoleSummary: notices[0],
      highlightLine: null,
      highlightKind: null
    };
  }

  if (!result.completed) {
    const gap = describeWorldGap(level, snapshot, actions);
    const zeroRegarLine = findLineNumber(source, /regar\([^,]+,\s*0\s*\)/);
    const zeroVarLine = findLineNumber(source, /^\s*agua_total\s*=\s*0\b/) ?? findLineNumber(source, /^\s*return\s+0\b/);
    return {
      status: 'fail',
      runState: 'error',
      runLabel: 'Objetivo incompleto',
      mood: passLine ? 'pensando' : 'neutral',
      speech: gap,
      consoleSummary: gap,
      highlightLine: passLine ?? zeroRegarLine ?? zeroVarLine,
      highlightKind: (passLine || zeroRegarLine || zeroVarLine) ? 'task' : null
    };
  }

  const conceptWarning = checkConceptUsage(level, source);
  if (conceptWarning) {
    return {
      status: 'concept-missing',
      runState: 'error',
      runLabel: 'Falta el concepto',
      mood: 'pensando',
      speech: conceptWarning,
      consoleSummary: conceptWarning,
      highlightLine: null,
      highlightKind: null
    };
  }

  return {
    status: 'won',
    runState: 'success',
    runLabel: '¡Nivel completado!',
    mood: 'feliz',
    speech: `¡Excelente! Tu lógica funcionó a la primera y cumpliste "${level.title}".`,
    consoleSummary: `Nivel completado: ${level.title}.`,
    highlightLine: null,
    highlightKind: null
  };
}

export function getContextualHint({ level, code, hintIndex, snapshot }) {
  const source = String(code ?? '');
  const hints = level?.hints ?? [];

  const passLine = findLineNumber(source, /^\s*pass\b/);
  if (passLine && hintIndex === 0) {
    return {
      text: `Pista contextual (línea ${passLine}): borra "pass" y escribe ahí la acción respetando la sangría. ${hints[0] ?? ''}`.trim(),
      mood: 'pensando',
      highlightLine: passLine,
      nextIndex: 1
    };
  }

  if (snapshot) {
    const validIds = [
      ...Object.keys(snapshot.plants ?? {}),
      ...Object.keys(snapshot.doors ?? {}),
      ...Object.keys(snapshot.switches ?? {}),
      ...Object.keys(snapshot.items ?? {})
    ];
    const stringMatches = [...stripComments(source).matchAll(/['"]([a-zA-Z0-9_:-]+)['"]/g)].map(m => m[1]);
    const validLookup = new Set([
      ...validIds,
      'humedad', 'lluvia', 'luz', 'temperatura', 'enemigo', 'enemy',
      'arriba', 'abajo', 'izquierda', 'derecha'
    ]);
    const unknown = stringMatches.find(token =>
      !validLookup.has(token) && !token.startsWith('humedad:') && validIds.some(v => v.slice(0, 4) === token.slice(0, 4))
    );
    if (unknown) {
      return {
        text: `Ojo con el nombre "${unknown}": en este mapa los objetos válidos son ${validIds.join(', ')}.`,
        mood: 'sorpresa',
        highlightLine: findLineNumber(source, new RegExp(unknown)),
        nextIndex: hintIndex
      };
    }
  }

  if (hints.length === 0) {
    return {
      text: 'Revisa los nombres de las entidades en la barra del mapa y ejecuta para ver qué ocurre.',
      mood: 'habla',
      highlightLine: null,
      nextIndex: 0
    };
  }

  const safeIndex = hintIndex % hints.length;
  const text = `Pista ${safeIndex + 1}/${hints.length}: ${hints[safeIndex]}`;
  return {
    text,
    mood: safeIndex >= hints.length - 1 ? 'habla' : 'pensando',
    highlightLine: passLine,
    nextIndex: hintIndex + 1
  };
}
