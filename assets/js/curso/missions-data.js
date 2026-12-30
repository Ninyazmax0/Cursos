/**
 * Catálogo de misiones del curso de Python.
 * Generado a partir de assets/neurohuerto/src/data/levels.json (motor de Neurohuerto).
 * No editar a mano: regenerar con scripts/build-missions.cjs.
 */
export const MISSIONS = [
  {
    "id": "variables-01",
    "engineId": "sprout_01",
    "topic": "variables",
    "topicIndex": 1,
    "levelIndex": 1,
    "title": "Una gota de esperanza",
    "subtitle": "Eleva la humedad de brote_01 a 60 o más.",
    "objective": "Eleva la humedad de brote_01 a 60 o más.",
    "concept": "Asignación · números · multiplicación",
    "story": "El vivero está seco. Un brote conserva una chispa de vida y el depósito aún tiene agua.",
    "worldTitle": "El primer brote",
    "goalCount": 1,
    "energy": 8,
    "filename": "variables_01.py",
    "levelLabel": "Nivel 1 · 1",
    "starter": "dosis = 3\n\n# Calcula el agua que necesita el brote\nregar(\"brote_01\", dosis * 20)",
    "solution": "dosis = 3\nregar(\"brote_01\", dosis * 20)",
    "hints": [
      "Una variable guarda un valor para usarlo después.",
      "Asigna un número a dosis y úsalo en la llamada a regar.",
      "La planta necesita al menos 60 puntos; la dosis se suma a su humedad actual.",
      "Prueba: dosis = 3 y después regar(\"brote_01\", dosis * 20)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica asignación · números · multiplicación para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Una variable guarda un valor para usarlo después."
  },
  {
    "id": "variables-02",
    "engineId": "sprout_02",
    "topic": "variables",
    "topicIndex": 1,
    "levelIndex": 2,
    "title": "La reserva de lluvia",
    "subtitle": "Usa lluvia + reserva para hidratar brote_02 hasta 60.",
    "objective": "Usa lluvia + reserva para hidratar brote_02 hasta 60.",
    "concept": "Sensores · suma · variables",
    "story": "El pluviómetro midió la lluvia de anoche. Combina esa reserva con el agua almacenada.",
    "worldTitle": "El primer brote",
    "goalCount": 1,
    "energy": 8,
    "filename": "variables_02.py",
    "levelLabel": "Nivel 1 · 2",
    "starter": "lluvia = leer_sensor(\"lluvia\")\nreserva = 15\nagua_total = 0\n\n# Calcula, muestra y aplica la cantidad de agua\nregar(\"brote_02\", agua_total)",
    "solution": "lluvia = leer_sensor(\"lluvia\")\nreserva = 15\nagua_total = lluvia + reserva\nprint(\"Agua calculada:\", agua_total)\nregar(\"brote_02\", agua_total)",
    "hints": [
      "leer_sensor devuelve el valor del sensor solicitado.",
      "Guarda la lectura de lluvia en una variable y suma la reserva.",
      "Usa el resultado de la suma como dosis de riego.",
      "agua_total = lluvia + reserva; después llama a regar(\"brote_02\", agua_total)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica sensores · suma · variables para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "leer_sensor devuelve el valor del sensor solicitado."
  },
  {
    "id": "variables-03",
    "engineId": "sprout_03",
    "topic": "variables",
    "topicIndex": 1,
    "levelIndex": 3,
    "title": "El cristal de agua",
    "subtitle": "Riega brote_03 y recoge cristal_azul.",
    "objective": "Riega brote_03 y recoge cristal_azul.",
    "concept": "Cadenas · listas · operadores",
    "story": "Una semilla luminosa desbloquea la siguiente zona. Calcula la dosis y recupera el cristal del sendero.",
    "worldTitle": "El primer brote",
    "goalCount": 2,
    "energy": 9,
    "filename": "variables_03.py",
    "levelLabel": "Nivel 1 · 3",
    "starter": "recurso = \"cristal_azul\"\nagua = 25\n\n# Calcula la dosis y recupera el recurso\nregar(\"brote_03\", 0)",
    "solution": "recurso = \"cristal_azul\"\nagua = 25\nregar(\"brote_03\", agua * 3)\nmover(\"derecha\")\nmover(\"derecha\")\nrecoger(recurso)",
    "hints": [
      "Las cadenas de texto identifican objetos por su nombre.",
      "Multiplica el agua disponible por el factor de la mezcla.",
      "El cristal está dos pasos a la derecha de tu posición inicial.",
      "Usa agua * 3, mueve dos veces a la derecha y recoge recurso."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica cadenas · listas · operadores para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Las cadenas de texto identifican objetos por su nombre."
  },
  {
    "id": "variables-04",
    "engineId": "sprout_04",
    "topic": "variables",
    "topicIndex": 1,
    "levelIndex": 4,
    "title": "La compuerta dormida",
    "subtitle": "Abre compuerta_01 y cruza hasta el otro lado.",
    "objective": "Abre compuerta_01 y cruza hasta el otro lado.",
    "concept": "Cadenas · acciones · secuencia",
    "story": "El canal necesita abrirse para llevar agua al resto del huerto. La compuerta está justo delante.",
    "worldTitle": "El primer brote",
    "goalCount": 2,
    "energy": 8,
    "filename": "variables_04.py",
    "levelLabel": "Nivel 1 · 4",
    "starter": "compuerta = \"compuerta_01\"\n\n# Abre el paso y avanza\nabrir(compuerta)",
    "solution": "compuerta = \"compuerta_01\"\nabrir(compuerta)\nmover(\"derecha\")\nmover(\"derecha\")",
    "hints": [
      "Las funciones reciben identificadores como cadenas.",
      "La compuerta está a tu derecha; puedes abrirla desde una casilla vecina.",
      "Después de abrirla, el camino queda libre.",
      "abrir(\"compuerta_01\") y luego mover(\"derecha\")."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica cadenas · acciones · secuencia para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Las funciones reciben identificadores como cadenas."
  },
  {
    "id": "condicionales-01",
    "engineId": "path_01",
    "topic": "condicionales",
    "topicIndex": 2,
    "levelIndex": 1,
    "title": "El sensor de humedad",
    "subtitle": "Lee humedad y riega solo si está por debajo de 30.",
    "objective": "Lee humedad y riega solo si está por debajo de 30.",
    "concept": "if · else · comparación",
    "story": "El sol secó el suelo, pero el sensor puede decidir si el brote necesita agua.",
    "worldTitle": "Senderos de decisión",
    "goalCount": 1,
    "energy": 8,
    "filename": "condicionales_01.py",
    "levelLabel": "Nivel 2 · 1",
    "starter": "humedad = leer_sensor(\"humedad\")\n\nif humedad < 30:\n    # Riega el brote\n    pass\nelse:\n    esperar(1)",
    "solution": "humedad = leer_sensor(\"humedad\")\nif humedad < 30:\n    regar(\"brote_sensor\", 65)\nelse:\n    esperar(1)",
    "hints": [
      "Una condición ejecuta un bloque solo cuando es verdadera.",
      "Compara humedad con 30 usando el operador <.",
      "La rama else puede esperar cuando el suelo ya está húmedo.",
      "Dentro de if, reemplaza pass por regar(\"brote_sensor\", 65)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica if · else · comparación para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Una condición ejecuta un bloque solo cuando es verdadera."
  },
  {
    "id": "condicionales-02",
    "engineId": "path_02",
    "topic": "condicionales",
    "topicIndex": 2,
    "levelIndex": 2,
    "title": "El panel de luz",
    "subtitle": "Activa panel_luz cuando la luz sea al menos 60.",
    "objective": "Activa panel_luz cuando la luz sea al menos 60.",
    "concept": "if · elif · comparación",
    "story": "El panel azul responde a la intensidad solar. Acércate y activa el circuito cuando haya suficiente luz.",
    "worldTitle": "Senderos de decisión",
    "goalCount": 1,
    "energy": 8,
    "filename": "condicionales_02.py",
    "levelLabel": "Nivel 2 · 2",
    "starter": "luz = leer_sensor(\"luz\")\n\nif luz >= 60:\n    # Acércate al panel y actívalo\n    pass\nelse:\n    esperar(1)",
    "solution": "luz = leer_sensor(\"luz\")\nif luz >= 60:\n    mover(\"derecha\")\n    activar(\"panel_luz\")\nelse:\n    esperar(1)",
    "hints": [
      "El sensor luz devuelve un número entre 0 y 100.",
      "El operador >= incluye el valor límite.",
      "El panel está una casilla a la derecha; actívalo estando cerca.",
      "Si luz >= 60, mueve a la derecha y ejecuta activar(\"panel_luz\")."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica if · elif · comparación para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "El sensor luz devuelve un número entre 0 y 100."
  },
  {
    "id": "condicionales-03",
    "engineId": "path_03",
    "topic": "condicionales",
    "topicIndex": 2,
    "levelIndex": 3,
    "title": "El sendero bloqueado",
    "subtitle": "Detecta que la derecha está bloqueada, abre puerta_sendero y cruza.",
    "objective": "Detecta que la derecha está bloqueada, abre puerta_sendero y cruza.",
    "concept": "not · hay_camino · condicional",
    "story": "Una puerta inteligente bloquea el paso. Consulta el camino antes de decidir qué hacer.",
    "worldTitle": "Senderos de decisión",
    "goalCount": 2,
    "energy": 8,
    "filename": "condicionales_03.py",
    "levelLabel": "Nivel 2 · 3",
    "starter": "if not hay_camino(\"derecha\"):\n    # Abre el paso\n    pass\n\n# Cruza la puerta",
    "solution": "if not hay_camino(\"derecha\"):\n    abrir(\"puerta_sendero\")\nmover(\"derecha\")\nmover(\"derecha\")",
    "hints": [
      "hay_camino devuelve True si la siguiente casilla está libre.",
      "not invierte un valor booleano.",
      "La puerta cerrada hace que hay_camino(\"derecha\") devuelva False.",
      "Abre puerta_sendero dentro del if y luego avanza dos casillas."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica not · hay_camino · condicional para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "hay_camino devuelve True si la siguiente casilla está libre."
  },
  {
    "id": "condicionales-04",
    "engineId": "path_04",
    "topic": "condicionales",
    "topicIndex": 2,
    "levelIndex": 4,
    "title": "El guardián del umbral",
    "subtitle": "Detecta al guardián y activa torreta_azul con energía suficiente.",
    "objective": "Detecta al guardián y activa torreta_azul con energía suficiente.",
    "concept": "if anidado · and · estado",
    "story": "Un autómata vigila el generador. Si detectas actividad, comprueba la energía antes de activar el mecanismo.",
    "worldTitle": "Senderos de decisión",
    "goalCount": 1,
    "energy": 6,
    "filename": "condicionales_04.py",
    "levelLabel": "Nivel 2 · 4",
    "starter": "if detectar(\"enemigo\"):\n    if obtener_energia() >= 2:\n        # Activa la torreta\n        pass\n    else:\n        esperar(1)\nelse:\n    abrir(\"salida\")",
    "solution": "if detectar(\"enemigo\"):\n    if obtener_energia() >= 2:\n        activar(\"torreta_azul\")\n    else:\n        esperar(1)\nelse:\n    abrir(\"salida\")",
    "hints": [
      "Una condición puede contener otra condición indentada.",
      "detectar(\"enemigo\") consulta el estado del escenario.",
      "Comprueba obtener_energia() antes de activar el mecanismo.",
      "Sustituye pass por activar(\"torreta_azul\")."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica if anidado · and · estado para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Una condición puede contener otra condición indentada."
  },
  {
    "id": "bucles-01",
    "engineId": "loop_01",
    "topic": "bucles",
    "topicIndex": 3,
    "levelIndex": 1,
    "title": "La ronda de riego",
    "subtitle": "Riega todas las plantas usando un único ciclo for.",
    "objective": "Riega todas las plantas usando un único ciclo for.",
    "concept": "for · listas · elementos",
    "story": "Tres parcelas esperan agua. La lista plantas contiene los identificadores que detectó el dron jardinero.",
    "worldTitle": "Invernadero automatizado",
    "goalCount": 1,
    "energy": 10,
    "filename": "bucles_01.py",
    "levelLabel": "Nivel 3 · 1",
    "starter": "for planta in plantas:\n    # Riega cada planta\n    pass",
    "solution": "for planta in plantas:\n    regar(planta, 65)",
    "hints": [
      "Un for recorre cada elemento de una secuencia.",
      "La variable planta toma un identificador en cada vuelta.",
      "Usa regar(planta, 65) dentro del bloque indentado.",
      "for planta in plantas: regar(planta, 65)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica for · listas · elementos para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Un for recorre cada elemento de una secuencia."
  },
  {
    "id": "bucles-02",
    "engineId": "loop_02",
    "topic": "bucles",
    "topicIndex": 3,
    "levelIndex": 2,
    "title": "Cuatro pasos precisos",
    "subtitle": "Avanza cuatro casillas y recoge semilla_dorada.",
    "objective": "Avanza cuatro casillas y recoge semilla_dorada.",
    "concept": "range() · repetición · contador",
    "story": "Una semilla dorada cayó al otro extremo de la pasarela. Repetir cuatro pasos es más claro con range.",
    "worldTitle": "Invernadero automatizado",
    "goalCount": 2,
    "energy": 8,
    "filename": "bucles_02.py",
    "levelLabel": "Nivel 3 · 2",
    "starter": "for paso in range(4):\n    # Avanza una casilla\n    pass\n\nrecoger(\"semilla_dorada\")",
    "solution": "for paso in range(4):\n    mover(\"derecha\")\nrecoger(\"semilla_dorada\")",
    "hints": [
      "range(4) produce cuatro iteraciones: 0, 1, 2 y 3.",
      "Cada vuelta del for debe ejecutar un movimiento.",
      "La semilla está cuatro casillas a tu derecha.",
      "Dentro del ciclo usa mover(\"derecha\") y al final recoger(\"semilla_dorada\")."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica range() · repetición · contador para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "range(4) produce cuatro iteraciones: 0, 1, 2 y 3."
  },
  {
    "id": "bucles-03",
    "engineId": "loop_03",
    "topic": "bucles",
    "topicIndex": 3,
    "levelIndex": 3,
    "title": "La bomba incansable",
    "subtitle": "Usa while para regar planta_energia hasta agotar la energía.",
    "objective": "Usa while para regar planta_energia hasta agotar la energía.",
    "concept": "while · condición · acumulación",
    "story": "La bomba usa una unidad de energía por riego. Mantén el ciclo mientras quede energía para alcanzar la humedad necesaria.",
    "worldTitle": "Invernadero automatizado",
    "goalCount": 2,
    "energy": 3,
    "filename": "bucles_03.py",
    "levelLabel": "Nivel 3 · 3",
    "starter": "while obtener_energia() > 0:\n    # Riega un poco cada vuelta\n    pass",
    "solution": "while obtener_energia() > 0:\n    regar(\"planta_energia\", 30)",
    "hints": [
      "while repite un bloque mientras su condición sea verdadera.",
      "obtener_energia() cambia después de cada riego.",
      "Cada llamada a regar consume una unidad de energía.",
      "Dentro del while usa regar(\"planta_energia\", 30)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica while · condición · acumulación para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "while repite un bloque mientras su condición sea verdadera."
  },
  {
    "id": "bucles-04",
    "engineId": "loop_04",
    "topic": "bucles",
    "topicIndex": 3,
    "levelIndex": 4,
    "title": "La matriz de cultivo",
    "subtitle": "Recorre parcelas con dos for y deja todas las plantas sobre 50.",
    "objective": "Recorre parcelas con dos for y deja todas las plantas sobre 50.",
    "concept": "for anidado · if · continue",
    "story": "El invernadero organiza las parcelas en filas. Recorre cada fila y cada planta, pero riega solo las que lo necesitan.",
    "worldTitle": "Invernadero automatizado",
    "goalCount": 1,
    "energy": 10,
    "filename": "bucles_04.py",
    "levelLabel": "Nivel 3 · 4",
    "starter": "parcelas = [[\"fila_1_a\", \"fila_1_b\"], [\"fila_2_a\", \"fila_2_b\"]]\n\nfor fila in parcelas:\n    for planta in fila:\n        # Comprueba su humedad\n        pass",
    "solution": "parcelas = [[\"fila_1_a\", \"fila_1_b\"], [\"fila_2_a\", \"fila_2_b\"]]\nfor fila in parcelas:\n    for planta in fila:\n        if leer_sensor(\"humedad:\" + planta) < 50:\n            regar(planta, 55)\n        else:\n            continue",
    "hints": [
      "parcelas es una lista que contiene otras listas.",
      "El primer for recorre filas y el segundo recorre plantas dentro de cada fila.",
      "leer_sensor(\"humedad:\" + planta) permite consultar cada parcela.",
      "Si está por debajo de 50, usa regar(planta, 55); también puedes usar continue para saltar las que ya están húmedas."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica for anidado · if · continue para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "parcelas es una lista que contiene otras listas."
  },
  {
    "id": "funciones-01",
    "engineId": "lab_01",
    "topic": "funciones",
    "topicIndex": 4,
    "levelIndex": 1,
    "title": "Una función para cada brote",
    "subtitle": "Define hidratar(planta, dosis) y úsala sobre nucleo_01.",
    "objective": "Define hidratar(planta, dosis) y úsala sobre nucleo_01.",
    "concept": "def · parámetros · return",
    "story": "El laboratorio repite una calibración. Crea una función que reciba una planta y una dosis.",
    "worldTitle": "Laboratorio de autómatas",
    "goalCount": 1,
    "energy": 8,
    "filename": "funciones_01.py",
    "levelLabel": "Nivel 4 · 1",
    "starter": "def hidratar(planta, dosis):\n    # Aplica el agua\n    pass\n\nresultado = hidratar(\"nucleo_01\", 80)",
    "solution": "def hidratar(planta, dosis):\n    return regar(planta, dosis)\n\nresultado = hidratar(\"nucleo_01\", 80)\nprint(\"Calibración aplicada:\", resultado)",
    "hints": [
      "def crea una función reutilizable.",
      "Los parámetros planta y dosis reciben valores al llamar la función.",
      "La función puede devolver el resultado de regar usando return.",
      "Define return regar(planta, dosis) y llama hidratar(\"nucleo_01\", 80)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica def · parámetros · return para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "def crea una función reutilizable."
  },
  {
    "id": "funciones-02",
    "engineId": "lab_04",
    "topic": "funciones",
    "topicIndex": 4,
    "levelIndex": 2,
    "title": "El núcleo de Neurohuerto",
    "subtitle": "Hidrata todas las plantas, abre salida_final y llega a la plataforma.",
    "objective": "Hidrata todas las plantas, abre salida_final y llega a la plataforma.",
    "concept": "funciones · return · diccionarios · for",
    "story": "El núcleo reúne los sistemas del mundo. Combina una función, una configuración y un recorrido de plantas para abrir la salida final.",
    "worldTitle": "Laboratorio de autómatas",
    "goalCount": 3,
    "energy": 10,
    "filename": "funciones_02.py",
    "levelLabel": "Nivel 4 · 2",
    "starter": "def calcular_dosis(config):\n    # Devuelve la suma de recursos\n    return 0\n\nconfig = {\"lluvia\": 40, \"reserva\": 30}\n\nfor planta in plantas:\n    regar(planta, calcular_dosis(config))",
    "solution": "def calcular_dosis(config):\n    total = config[\"lluvia\"] + config[\"reserva\"]\n    return total\n\nconfig = {\"lluvia\": 40, \"reserva\": 30}\nfor planta in plantas:\n    regar(planta, calcular_dosis(config))\nmover(\"derecha\")\nabrir(\"salida_final\")\nmover(\"derecha\")",
    "hints": [
      "Una función puede transformar un diccionario y devolver un resultado.",
      "Suma config[\"lluvia\"] y config[\"reserva\"] dentro de calcular_dosis.",
      "Recorre plantas con for para aplicar la dosis a cada una.",
      "Tras el riego, muévete a la derecha, abre salida_final y avanza a través de ella."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica funciones · return · diccionarios · for para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Una función puede transformar un diccionario y devolver un resultado."
  },
  {
    "id": "listas-01",
    "engineId": "lab_02",
    "topic": "listas",
    "topicIndex": 5,
    "levelIndex": 1,
    "title": "Inventario de campo",
    "subtitle": "Recoge semilla_rara y cristal_laboratorio.",
    "objective": "Recoge semilla_rara y cristal_laboratorio.",
    "concept": "listas · for · inventario",
    "story": "Dos recursos quedaron en el sendero. Recógelos en orden utilizando una lista de identificadores.",
    "worldTitle": "Laboratorio de autómatas",
    "goalCount": 2,
    "energy": 8,
    "filename": "listas_01.py",
    "levelLabel": "Nivel 5 · 1",
    "starter": "recursos = [\"semilla_rara\", \"cristal_laboratorio\"]\n\nfor recurso in recursos:\n    # Avanza y recoge el recurso\n    pass",
    "solution": "recursos = [\"semilla_rara\", \"cristal_laboratorio\"]\nfor recurso in recursos:\n    mover(\"derecha\")\n    recoger(recurso)",
    "hints": [
      "Una lista conserva varios valores en orden.",
      "Un for puede recorrer la lista sin repetir código manualmente.",
      "Los objetos están en dos casillas consecutivas hacia la derecha.",
      "Dentro del for, usa mover(\"derecha\") y después recoger(recurso)."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica listas · for · inventario para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Una lista conserva varios valores en orden."
  },
  {
    "id": "diccionarios-01",
    "engineId": "lab_03",
    "topic": "diccionarios",
    "topicIndex": 6,
    "levelIndex": 1,
    "title": "El reactor configurable",
    "subtitle": "Usa la clave interruptor para activar reactor_01.",
    "objective": "Usa la clave interruptor para activar reactor_01.",
    "concept": "diccionarios · claves · valores",
    "story": "El reactor acepta parámetros con nombre. Guarda su configuración en un diccionario y activa el módulo correcto.",
    "worldTitle": "Laboratorio de autómatas",
    "goalCount": 1,
    "energy": 8,
    "filename": "diccionarios_01.py",
    "levelLabel": "Nivel 6 · 1",
    "starter": "configuracion = {\n    \"interruptor\": \"reactor_01\",\n    \"pasos\": 1\n}\n\n# Acércate y activa el módulo",
    "solution": "configuracion = {\"interruptor\": \"reactor_01\", \"pasos\": 1}\nmover(\"derecha\")\nactivar(configuracion[\"interruptor\"])",
    "hints": [
      "Un diccionario almacena pares clave: valor.",
      "Puedes acceder al valor con configuracion[\"interruptor\"].",
      "El reactor está una casilla a la derecha.",
      "Usa mover(\"derecha\") y activar(configuracion[\"interruptor\"])."
    ],
    "steps": [
      "Lee qué necesita el mundo y escribe tu código.",
      "Aplica diccionarios · claves · valores para resolverlo.",
      "Ejecuta y observa cómo cambia el mundo."
    ],
    "tip": "Un diccionario almacena pares clave: valor."
  }
];

export const MISSION_TOPICS = [
  "variables",
  "condicionales",
  "bucles",
  "funciones",
  "listas",
  "diccionarios"
];
