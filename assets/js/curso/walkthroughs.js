/**
 * Explicaciones guiadas línea por línea y reglas pedagógicas por nivel.
 * @module curso/walkthroughs
 */

export const WALKTHROUGHS = {
  'variables-01': {
    intro: '¡Empezamos desde la raíz! Antes de tocar nada, revisemos qué hace cada línea de este código.',
    missionBrief: 'Tu turno: ajusta la dosis o la llamada para que "brote_01" reciba suficiente agua y supere 60% de humedad.',
    taskLine: 4,
    tools: ['regar("brote_01", cantidad)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Guardar un número en una variable',
        explanation: 'dosis = 3 crea una caja llamada "dosis" y guarda el número 3 adentro para reutilizarlo después.'
      },
      {
        line: 3,
        mood: 'neutral',
        title: 'Comentario guía',
        explanation: 'Las líneas que empiezan con # son notas para ti; Python las ignora al ejecutar.'
      },
      {
        line: 4,
        mood: 'pensando',
        title: 'Usar la variable en una acción',
        explanation: 'regar("brote_01", dosis * 20) multiplica 3 × 20 = 60 y envía esa cantidad de agua al brote en el mapa.'
      }
    ]
  },

  'variables-02': {
    intro: 'Aquí no escribimos un número fijo: primero leemos un sensor del huerto y lo combinamos con una reserva.',
    missionBrief: 'Cambia la línea de agua_total para sumar lluvia + reserva y riega "brote_02" hasta al menos 60%.',
    taskLine: 3,
    tools: ['leer_sensor("lluvia")', 'print(...)', 'regar("brote_02", cantidad)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Leer un sensor del mundo',
        explanation: 'leer_sensor("lluvia") consulta cuánta lluvia midió el huerto hoy y guarda ese número en la variable lluvia.'
      },
      {
        line: 2,
        mood: 'neutral',
        title: 'Guardar la reserva',
        explanation: 'reserva = 15 guarda el agua extra disponible en el tanque.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Aquí falta el cálculo real',
        explanation: 'agua_total = 0 está en cero a propósito. Debes reemplazar 0 por la suma lluvia + reserva.'
      },
      {
        line: 6,
        mood: 'habla',
        title: 'Aplicar el resultado al brote',
        explanation: 'regar("brote_02", agua_total) envía el agua calculada. Si agua_total sigue en 0, la planta no recibirá nada.'
      }
    ]
  },

  'variables-03': {
    intro: 'En esta misión combinas dos cosas: hidratar un brote y mover al personaje para recoger un cristal.',
    missionBrief: 'Calcula la dosis correcta en regar("brote_03", ...) y luego muévete hacia el cristal para recogerlo.',
    taskLine: 5,
    tools: ['regar("brote_03", cant)', 'mover("derecha")', 'recoger(recurso)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Texto entre comillas (string)',
        explanation: 'recurso = "cristal_azul" guarda el nombre exacto del objeto que ves brillando en el mapa.'
      },
      {
        line: 2,
        mood: 'neutral',
        title: 'Cantidad base de agua',
        explanation: 'agua = 25 define la base. El brote necesita al menos 70% de humedad, así que 25 * 3 alcanza 75.'
      },
      {
        line: 5,
        mood: 'pensando',
        title: 'Regar, caminar y recoger',
        explanation: 'Ahora mismo regar recibe 0. Cámbialo por agua * 3 y añade mover("derecha") dos veces antes de recoger(recurso).'
      }
    ]
  },

  'variables-04': {
    intro: 'Las compuertas bloquean el paso hasta que les das la orden de abrirse desde una casilla cercana.',
    missionBrief: 'Ya abres "compuerta_01" en la línea 4; ahora añade los pasos con mover("derecha") para cruzar al otro lado.',
    taskLine: 4,
    tools: ['abrir("compuerta_01")', 'mover("derecha")'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Identificador de la puerta',
        explanation: 'compuerta = "compuerta_01" guarda el nombre exacto de la puerta cerrada que está a tu derecha.'
      },
      {
        line: 4,
        mood: 'pensando',
        title: 'Abrir y luego avanzar',
        explanation: 'abrir(compuerta) desbloquea la casilla, pero el personaje sigue quieto hasta que llamas mover("derecha") dos veces.'
      }
    ]
  },

  'condicionales-01': {
    intro: '¡Bienvenido a Condicionales! Aquí el código toma decisiones reales según lo que miden los sensores.',
    missionBrief: 'Reemplaza "pass" en la línea 5 por regar("brote_sensor", 65) para que solo riegue cuando humedad < 30.',
    taskLine: 5,
    tools: ['leer_sensor("humedad")', 'regar("brote_sensor", 65)', 'esperar(1)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Consultar el sensor de humedad',
        explanation: 'humedad = leer_sensor("humedad") lee la humedad actual del suelo en el huerto y la guarda en la variable humedad.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Evaluar la condición (if)',
        explanation: 'if humedad < 30: pregunta "¿la humedad es menor que 30?". Los dos puntos (:) abren el bloque que corre si es verdad.'
      },
      {
        line: 5,
        mood: 'sorpresa',
        title: 'El marcador "pass" no hace nada',
        explanation: 'pass es un relleno vacío en Python: por eso el brote sigue seco. Aquí debes poner regar("brote_sensor", 65) respetando los 4 espacios.'
      },
      {
        line: 6,
        mood: 'neutral',
        title: 'La rama alternativa (else)',
        explanation: 'else: se ejecuta únicamente cuando humedad NO es menor que 30; en ese caso espera sin gastar agua.'
      }
    ]
  },

  'condicionales-02': {
    intro: 'Ahora trabajamos con el sensor de luz y el operador ">=" (mayor o igual).',
    missionBrief: 'Dentro del bloque if (línea 5), acércate una casilla a la derecha y activa "panel_luz".',
    taskLine: 5,
    tools: ['leer_sensor("luz")', 'mover("derecha")', 'activar("panel_luz")'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Leer intensidad solar',
        explanation: 'luz = leer_sensor("luz") obtiene un valor entre 0 y 100 del panel en este mapa.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Comparación mayor o igual (>=)',
        explanation: 'if luz >= 60: es verdadero cuando hay 60 o más de luz. Recuerda respetar la sangría de 4 espacios debajo.'
      },
      {
        line: 5,
        mood: 'habla',
        title: 'Acercarse antes de activar',
        explanation: 'El panel está junto a ti, pero conviene mover("derecha") y luego ejecutar activar("panel_luz") en lugar de pass.'
      },
      {
        line: 7,
        mood: 'neutral',
        title: 'Si no hay suficiente luz',
        explanation: 'El bloque else espera un segundo sin activar el circuito.'
      }
    ]
  },

  'condicionales-03': {
    intro: 'A veces un sensor no devuelve un número sino True o False (verdadero o falso).',
    missionBrief: 'Reemplaza pass para abrir "puerta_sendero" y luego, fuera del if, avanza dos veces a la derecha.',
    taskLine: 3,
    tools: ['hay_camino("derecha")', 'abrir("puerta_sendero")', 'mover("derecha")'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Invertir una respuesta con "not"',
        explanation: 'hay_camino("derecha") devuelve False porque la puerta está cerrada. Con "not" se vuelve True y entra al if.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Abrir el bloqueo',
        explanation: 'Cambia pass por abrir("puerta_sendero") manteniendo la sangría de 4 espacios.'
      },
      {
        line: 5,
        mood: 'neutral',
        title: 'Cruzar después del if',
        explanation: 'Sin sangría (pegado a la izquierda), añade mover("derecha") dos veces para atravesar la puerta ya abierta.'
      }
    ]
  },

  'condicionales-04': {
    intro: 'Puedes meter un if dentro de otro if (condiciones anidadas) para verificar dos cosas en orden.',
    missionBrief: 'Cambia "pass" en la línea 4 para activar "torreta_azul" cuando haya enemigo y energía >= 2.',
    taskLine: 4,
    tools: ['detectar("enemigo")', 'obtener_energia()', 'activar("torreta_azul")'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Primera comprobación',
        explanation: 'if detectar("enemigo"): revisa si hay amenaza activa en el nivel.'
      },
      {
        line: 2,
        mood: 'pensando',
        title: 'Segunda condición (anidada)',
        explanation: 'Con 4 espacios de sangría, if obtener_energia() >= 2: revisa si alcanza la energía antes de actuar.'
      },
      {
        line: 4,
        mood: 'habla',
        title: 'Acción con doble sangría (8 espacios)',
        explanation: 'Como está dentro de dos if, esta línea lleva 8 espacios. Reemplaza pass por activar("torreta_azul").'
      }
    ]
  },

  'bucles-01': {
    intro: '¡Hora de los bucles! En lugar de repetir regar() tres veces a mano, un ciclo for recorre toda la lista.',
    missionBrief: 'Reemplaza "pass" por regar(planta, 65) dentro del for para hidratar las tres plantas.',
    taskLine: 3,
    tools: ['plantas (lista)', 'for planta in plantas:', 'regar(planta, 65)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Recorrer cada elemento con for',
        explanation: 'plantas ya contiene los nombres de todas las plantas del nivel. En cada vuelta, "planta" toma el siguiente nombre.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Cuerpo del bucle',
        explanation: 'Todo lo indentado aquí se repetirá una vez por cada planta. Reemplaza pass por regar(planta, 65).'
      }
    ]
  },

  'bucles-02': {
    intro: 'Cuando sabes cuántas veces quieres repetir algo, range(N) genera exactamente N vueltas.',
    missionBrief: 'Haz que el bucle mueva al personaje a la derecha en cada una de las 4 vueltas para llegar a "semilla_dorada".',
    taskLine: 3,
    tools: ['range(4)', 'mover("derecha")', 'recoger("semilla_dorada")'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Repetir 4 veces con range(4)',
        explanation: 'for paso in range(4): ejecuta el bloque indentado cuatro veces seguidas (0, 1, 2 y 3).'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Paso dentro del bucle',
        explanation: 'Reemplaza pass por mover("derecha") para avanzar 4 casillas en total.'
      },
      {
        line: 5,
        mood: 'neutral',
        title: 'Después del bucle (sin sangría)',
        explanation: 'Cuando terminan las 4 vueltas, recoger("semilla_dorada") recoge la semilla en la casilla final.'
      }
    ]
  },

  'bucles-03': {
    intro: 'Un bucle while sigue repitiendo mientras una condición siga siendo verdadera.',
    missionBrief: 'Cambia "pass" por regar("planta_energia", 30) para regar hasta que la energía llegue a 0.',
    taskLine: 3,
    tools: ['obtener_energia()', 'while', 'regar("planta_energia", 30)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Condición del while',
        explanation: 'while obtener_energia() > 0: comprueba en cada vuelta si queda energía disponible.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Acción que consume 1 de energía',
        explanation: 'Cada regar(...) resta 1 de energía. Si dejas pass, la energía nunca baja y el bucle se detiene por límite de seguridad.'
      }
    ]
  },

  'bucles-04': {
    intro: 'Aquí hay listas dentro de una lista (una matriz de 2×2). Un for recorre filas y otro las plantas de cada fila.',
    missionBrief: 'Dentro del segundo for (línea 6), revisa si leer_sensor("humedad:" + planta) < 50 y riégala con 55.',
    taskLine: 6,
    tools: ['leer_sensor("humedad:" + planta)', 'regar(planta, 55)', 'continue'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Lista de filas (matriz)',
        explanation: 'parcelas guarda dos grupos de nombres: fila 1 y fila 2.'
      },
      {
        line: 3,
        mood: 'neutral',
        title: 'For exterior (filas)',
        explanation: 'for fila in parcelas: toma primero la primera lista y luego la segunda.'
      },
      {
        line: 4,
        mood: 'pensando',
        title: 'For interior (plantas)',
        explanation: 'for planta in fila: toma cada nombre individual de planta dentro de esa fila.'
      },
      {
        line: 6,
        mood: 'habla',
        title: 'Decidir por cada parcela',
        explanation: 'Usa if leer_sensor("humedad:" + planta) < 50: y riega con regar(planta, 55) para no desperdiciar agua en las que ya están húmedas.'
      }
    ]
  },

  'funciones-01': {
    intro: '¡Funciones! Con def empaquetas instrucciones bajo un nombre reutilizable con parámetros.',
    missionBrief: 'Completa hidratar(planta, dosis) devolviendo regar(planta, dosis) para hidratar "nucleo_01".',
    taskLine: 3,
    tools: ['def hidratar(planta, dosis):', 'return regar(planta, dosis)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Definir la función y sus parámetros',
        explanation: 'def hidratar(planta, dosis): crea la función. "planta" y "dosis" recibirán los valores que le envíes al llamarla.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Ejecutar y devolver',
        explanation: 'Cambia pass por return regar(planta, dosis) para regar la planta indicada y devolver el resultado.'
      },
      {
        line: 5,
        mood: 'neutral',
        title: 'Llamar a la función',
        explanation: 'hidratar("nucleo_01", 80) ejecuta tu función enviando "nucleo_01" como planta y 80 como dosis.'
      }
    ]
  },

  'funciones-02': {
    intro: 'Misión final de funciones: combinas def, un diccionario de configuración y un ciclo for sobre todo el huerto.',
    missionBrief: 'En calcular_dosis(config) devuelve config["lluvia"] + config["reserva"], y al final cruza abriendo "salida_final".',
    taskLine: 3,
    tools: ['config["lluvia"]', 'return', 'abrir("salida_final")', 'mover("derecha")'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Función que calcula la dosis',
        explanation: 'calcular_dosis(config) recibe un diccionario con valores de lluvia y reserva.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Aquí devuelve 0',
        explanation: 'Reemplaza return 0 por return config["lluvia"] + config["reserva"] para calcular 40 + 30 = 70.'
      },
      {
        line: 5,
        mood: 'neutral',
        title: 'Diccionario de datos',
        explanation: 'config guarda pares clave: valor fáciles de leer por nombre.'
      },
      {
        line: 8,
        mood: 'habla',
        title: 'Riego + salida final',
        explanation: 'El for riega todas las plantas usando tu función. Al terminar el bucle, añade mover("derecha"), abrir("salida_final") y mover("derecha").'
      }
    ]
  },

  'listas-01': {
    intro: 'Una lista guarda varios elementos en orden para procesarlos uno tras otro sin repetir líneas.',
    missionBrief: 'Dentro del bucle for (línea 5), muévete a la derecha y recoge cada recurso de la lista.',
    taskLine: 5,
    tools: ['recursos = [...]', 'mover("derecha")', 'recoger(recurso)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Lista ordenada de objetos',
        explanation: 'recursos contiene primero "semilla_rara" y luego "cristal_laboratorio", justo en el orden del camino.'
      },
      {
        line: 3,
        mood: 'pensando',
        title: 'Iterar por la lista',
        explanation: 'En cada vuelta del for, la variable recurso vale el siguiente texto de la lista.'
      },
      {
        line: 5,
        mood: 'habla',
        title: 'Avanzar y recoger en cada vuelta',
        explanation: 'Reemplaza pass por mover("derecha") y debajo recoger(recurso) con la misma sangría.'
      }
    ]
  },

  'diccionarios-01': {
    intro: 'Un diccionario guarda datos por nombre (clave: valor) en lugar de por posición numérica.',
    missionBrief: 'Muévete a la derecha y usa configuracion["interruptor"] dentro de activar(...) para encender "reactor_01".',
    taskLine: 6,
    tools: ['configuracion["interruptor"]', 'mover("derecha")', 'activar(...)'],
    lines: [
      {
        line: 1,
        mood: 'habla',
        title: 'Abrir un diccionario con { }',
        explanation: 'configuracion asocia la clave "interruptor" con el valor "reactor_01", y "pasos" con 1.'
      },
      {
        line: 6,
        mood: 'pensando',
        title: 'Leer por clave y actuar',
        explanation: 'Debajo del comentario, escribe mover("derecha") y luego activar(configuracion["interruptor"]).'
      }
    ]
  }
};

export function getWalkthrough(levelId) {
  return WALKTHROUGHS[levelId] ?? null;
}
