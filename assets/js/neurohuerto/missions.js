export const MISSIONS = [
    {
        id: 'activacion', number: 1, title: 'Activar una neurona', concept: 'Pesos y activación', file: 'neurona.py',
        brief: 'Haz que una neurona calcule una suma ponderada y la transforme con sigmoide.',
        goal: 'Implementa activar(x1, x2, w1, w2, sesgo) y devuelve { z, output }.',
        intro: 'Una neurona no piensa: multiplica entradas por pesos, suma un sesgo y aplica una activación. Vamos a ver cada número, no a creer en magia.',
        hints: [
            'Empieza calculando z = x1*w1 + x2*w2 + sesgo.',
            'La sigmoide convierte cualquier número en una salida entre 0 y 1. Usa exp de math.',
            'En otro ejemplo, activar(1, 0, 0.5, 0.5, 0) tiene z = 0.5. La salida es sigmoide(0.5).',
            'Devuelve un diccionario con z y output. No escribas la salida directamente: calcula la sigmoide.'
        ],
        starter: 'import math\n\ndef activar(x1, x2, w1, w2, sesgo):\n    # Calcula z y luego aplica sigmoide.\n    return {"z": 0, "output": 0}\n'
    },
    {
        id: 'conexiones', number: 2, title: 'Conectar neuronas', concept: 'Propagación hacia adelante', file: 'red.py',
        brief: 'Conecta dos neuronas: la salida de la primera alimenta a la segunda.',
        goal: 'Implementa propagar(entradas, capa) usando activar de neurona.py.',
        intro: 'Una conexión transporta un número. La primera neurona produce una salida y esa salida se convierte en la entrada de la siguiente.',
        hints: [
            'Necesitas una lista con los resultados de cada neurona de la capa.',
            'Recorre las neuronas en orden y pasa la salida de una a la entrada de la siguiente.',
            'Piensa en una fila de máquinas: cada una recibe lo que la anterior devuelve.',
            'Devuelve una lista de números finitos. La segunda neurona no puede leer el objeto completo, necesita la salida.'
        ],
        starter: 'from neurona import activar\n\ndef propagar(entradas, capa):\n    # capa es una lista de diccionarios con pesos y sesgo.\n    return []\n'
    },
    {
        id: 'aprender', number: 3, title: 'Aprender de errores', concept: 'Pérdida y gradiente', file: 'entrenar.py',
        brief: 'Ajusta pesos con ejemplos y descenso de gradiente hasta reducir la pérdida.',
        goal: 'Implementa entrenar(datos, pesos, sesgo, tasa, epocas) y devuelve historial y pesos finales.',
        intro: 'Entrenar no es memorizar una respuesta: es probar, medir cuánto fallaste, corregir un poco y repetir. Haremos visible cada ajuste.',
        hints: [
            'Empieza calculando la predicción antes de tocar pesos.',
            'El error es objetivo - salida. La derivada de sigmoide es salida * (1 - salida).',
            'Actualiza cada peso con tasa * error * derivada * entrada. El sesgo usa entrada 1.',
            'Guarda la pérdida en cada época y los pesos iniciales y finales para demostrar que cambiaron.'
        ],
        starter: 'def entrenar(datos, pesos, sesgo, tasa, epocas):\n    # datos: [x1, x2, objetivo]\n    historial = []\n    return {"historial": historial, "pesos": pesos, "sesgo": sesgo}\n'
    },
    {
        id: 'xor', number: 4, title: 'El problema XOR', concept: 'Límites de una neurona', file: 'evaluar.py',
        brief: 'Evalúa tu neurona con XOR y descubre por qué una sola no basta.',
        goal: 'Devuelve predicciones para [[0,0],[0,1],[1,0],[1,1]] y comprueba el fallo.',
        intro: 'XOR significa “uno u otro, pero no ambos”. Una neurona simple intentará separarlo con una frontera recta y fallará. Vamos a demostrarlo, no a ocultarlo.',
        hints: [
            'Evalúa las cuatro entradas y compara cada salida con su objetivo XOR: 0, 1, 1, 0.',
            'Convierte la salida en clase con 1 si es >= 0.5 y 0 en otro caso.',
            'El fallo no es un bug: es una limitación geométrica de la neurona simple.',
            'Devuelve las predicciones y la precisión. No alteres los objetivos para aprobar.'
        ],
        starter: 'def evaluar_xor(pesos, sesgo):\n    entradas = [[0, 0], [0, 1], [1, 0], [1, 1]]\n    # Devuelve predicciones y precisión frente a [0, 1, 1, 0].\n    return {"predicciones": [], "precision": 0}\n'
    },
    {
        id: 'oculta', number: 5, title: 'Una red con capa oculta', concept: 'Retropropagación', file: 'red_oculta.py',
        brief: 'Entrena una red 2→2→1 con retropropagación hasta aprender XOR.',
        goal: 'Implementa entrenar_red(epocas, tasa) y devuelve pérdida inicial/final y predicciones.',
        intro: 'Ahora dos neuronas ocultas aprenden representaciones intermedias. El error viaja hacia atrás y cada peso recibe su parte de responsabilidad.',
        hints: [
            'Primero propaga con las funciones que ya conoces. Después calcula el error de la salida.',
            'La salida retropropaga a las ocultas usando los pesos de salida y la derivada de cada neurona.',
            'Usa una semilla fija para poder comparar resultados y guarda la pérdida de cada época.',
            'Compara las cuatro predicciones con [0, 1, 1, 0]. Necesitas al menos 75% y pérdida descendente.'
        ],
        starter: 'import random\nimport math\n\ndef entrenar_red(epocas, tasa):\n    random.seed(418)\n    # Implementa una red 2->2->1 y su entrenamiento.\n    return {"perdida_inicial": 1, "perdida_final": 1, "predicciones": []}\n'
    },
    {
        id: 'autonomo', number: 6, title: 'Neurohuerto autónomo', concept: 'Despliegue y evaluación', file: 'huerto.py',
        brief: 'Usa la red para decidir riego, evalúa errores y exporta modelo.json.',
        goal: 'Predice riego para cada parcela, calcula precisión y devuelve el modelo completo.',
        intro: 'Un modelo solo importa cuando cambia una acción. Ahora la red decide riego y sus errores tienen consecuencias visibles en el huerto.',
        hints: [
            'Cada parcela tiene humedad y luz. Normaliza las entradas antes de pasarlas a la red.',
            'Compara las decisiones con la etiqueta real y distingue falsos positivos de falsos negativos.',
            'Exporta arquitectura [2, 2, 1], pesos, sesgos y precisión. Sin esos datos no hay modelo reutilizable.',
            'El robot debe regar cuando la red diga 1. No añadas reglas manuales que reemplacen su decisión.'
        ],
        starter: 'def decidir_riego(parcelas, modelo):\n    # Devuelve decisiones, precisión y modelo exportable.\n    return {"decisiones": [], "precision": 0, "modelo": modelo}\n'
    }
];

export function getMission(id) {
    return MISSIONS.find(mission => mission.id === id) || MISSIONS[0];
}
