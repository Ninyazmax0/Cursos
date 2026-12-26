# Neurohuerto — diseño de adaptación de Cropbots con IA primero

Fecha: 2026-11-27
Estado: aprobado por Steven tras revisar el código real de Cropbots.

## 1. Objetivo

Construir Neurohuerto: un juego donde el jugador aprende Python y redes neuronales conectando, entrenando y desplegando una red que termina automatizando un huerto. La granja es el escenario de prueba; la IA es la protagonista.

No será un curso de sintaxis, un chat de IA ni una demostración pregrabada. El jugador verá y modificará datos, pesos, activaciones, errores y entrenamiento real.

## 1.1 Principio pedagógico: realidad atómica bien explicada

La academia no esconderá la complejidad detrás de metáforas. La dividirá en piezas pequeñas, concretas y ejecutables. Cada explicación tendrá una prueba visible y cada acción una causa verificable.

- Variable: un valor que cambia en memoria.
- Función: datos que entran, instrucciones y datos que salen.
- Neurona: entradas multiplicadas por pesos, suma, sesgo y activación.
- Entrenamiento: medir el error y ajustar pesos para reducirlo.
- API: petición y respuesta con una estructura concreta.
- Modelo: arquitectura y pesos inspeccionables en JSON.

Las metáforas de Lumen solo servirán para hacer una idea comprensible, nunca para sustituir su definición técnica. No se dirá “la IA aprende” sin mostrar qué ejemplo vio, qué error cometió y qué peso cambió.

## 2. Realidad de la base

Cropbots (`https://github.com/cropbots/game`) es una base temprana, no un juego completo. Contiene mapa por chunks, jugador, navegación y un worker JavaScript, pero no sistema de cultivos ni misiones.

Se conserva:

- `modules/map.js`: chunks, tiles y colisiones.
- `modules/ai.js`: malla de navegación de cuatro direcciones.
- `modules/draw.js`: dibujo visible por chunks.
- La inicialización Kaplay y la estructura de jugador necesaria.
- `LICENSE` y copyright de Cropbots, 2025.

Se reemplaza:

- `workers/vm-worker.js` por el runtime Python aislado ya verificado en Núcleo.
- El contenido inicial por seis misiones nuevas.
- Los gráficos externos cuya licencia no esté documentada. Se usarán tiles generados propios; los recursos de Cropbots solo se copiarán si su origen y licencia quedan verificados.

## 3. Experiencia

La pantalla combina el mundo tileado, una visualización de la red y el editor Python. Lumen explica desde cero con su humor de no tener dedos, una acción por paso y pistas graduadas.

- Izquierda: huerto, robots, sensores y resultados de la automatización.
- Centro o panel alternable: grafo de neuronas, pesos, salidas y pérdida.
- Derecha: explorador de archivos, editor Python, consola y misión actual.
- Móvil: pestañas Huerto, Red, Código y Misión.

Cada misión cambia la red y el mundo de forma acumulativa. No se reinicia la inteligencia ni el proyecto al avanzar.

## 4. Misiones

### 1. Activar una neurona

Conceptos: variables, entradas, pesos, suma ponderada y activación.

El jugador crea `neurona.py` con una función que calcula `z = x1*w1 + x2*w2 + sesgo` y aplica una activación sigmoide. La visualización permite cambiar entradas y pesos para observar la salida.

Resultado: una neurona capaz de responder a lecturas del huerto.

### 2. Conectar neuronas

Conceptos: listas, funciones y propagación hacia adelante.

Se crean dos neuronas conectadas: la salida de la primera alimenta a la segunda. El jugador escribe `propagar(entradas, capa)` usando funciones reutilizables, no resultados fijos.

Resultado: una pequeña red cuya estructura y señales se ven en el grafo.

### 3. Aprender de errores

Conceptos: ejemplos, bucles, pérdida y descenso de gradiente.

El jugador implementa una época de entrenamiento para una neurona sigmoide y luego un bucle de épocas. La interfaz muestra pesos y pérdida disminuyendo en datos AND/OR.

Resultado: pesos ajustados por el propio programa, no escritos a mano.

### 4. El problema XOR

Conceptos: condiciones, límites de una neurona y evaluación.

El jugador evalúa su neurona sobre XOR. La prueba demuestra que una sola neurona no representa esa función y que una activación por sí sola no basta.

Resultado: evidencia visible del fallo y necesidad de una capa oculta.

### 5. Una red con capa oculta

Conceptos: matrices pequeñas, retropropagación y cooperación entre neuronas.

El jugador completa propagación y retropropagación para una red 2→2→1 con sigmoide. La red se entrena con XOR hasta alcanzar al menos 75% de aciertos, con una semilla determinista para pruebas reproducibles.

Resultado: una red que aprende XOR y muestra señales y pérdida durante el entrenamiento.

### 6. Neurohuerto autónomo

Conceptos: datasets, JSON, evaluación, despliegue y errores en producción.

La red entrenada recibe humedad y luz de parcelas simuladas y decide si debe regar. El jugador evalúa precisión, revisa falsos positivos/negativos y exporta `modelo.json`. El robot ejecuta la decisión sin tocar red externa ni Firebase.

Resultado: un sistema completo de datos → red → decisión → acción → evaluación.

## 5. Implementación neuronal

Python puro, sin numpy ni bibliotecas de IA externas.

- Sigmoide: `1 / (1 + exp(-z))`, con z limitado a [-60, 60] para estabilidad.
- Derivada de sigmoide: `s * (1 - s)`.
- Entropía cruzada para pérdida de clasificación.
- Descenso de gradiente con tasa configurable.
- Red 2→2→1 con inicialización determinista.
- Modelo serializable como JSON con arquitectura, pesos, sesgos, ejemplos y precisión.

La implementación usa números y listas, no objetos opacos que oculten la matemática. Cada misión muestra los cálculos intermedios relevantes.

## 6. Arquitectura y archivos

Nuevos:

- `neurohuerto.html`.
- `assets/css/neurohuerto.css`.
- `assets/js/neurohuerto/main.js`: coordinación.
- `assets/js/neurohuerto/world.js`: mundo y robots.
- `assets/js/neurohuerto/network-view.js`: grafo, pesos y pérdida.
- `assets/js/neurohuerto/python.js`: adaptador Pyodide en Worker.
- `assets/js/neurohuerto/missions.js`: contenido y contratos.
- `assets/js/neurohuerto/grader.js`: pruebas de comportamiento y entrenamiento.
- `assets/js/neurohuerto/store.js`: persistencia local.
- `assets/js/neurohuerto/guide.js`: diálogo específico reutilizando el patrón de Lumen.
- `assets/js/vendor/cropbots/`: código adaptado de mapa, navegación y dibujo con su licencia.
- `assets/img/neurohuerto/`: tiles originales generados para el proyecto.
- `tests/neurohuerto/`.

Documentación:

- `NOTICE`: adaptación de Cropbots y copyright original.
- `LICENSE-CROPBOTS`: texto MIT completo.
- README con enlace al repositorio original y explicación de la adaptación.

## 7. Seguridad y persistencia

- No Firebase, autenticación, cuentas ni red externa.
- Python se ejecuta en Worker aislado con timeout, límites de logs y resultados.
- APIs de clima y datos son simuladas y explícitamente etiquetadas como locales.
- Guardado en IndexedDB `neurohuerto-v1`, separado de Núcleo.
- Importar/exportar no ejecuta código al abrirlo.
- Las validaciones previas de Núcleo se conservan para rutas y tamaños.

## 8. Evaluación

Por misión:

- La salida cambia con entradas y pesos, no es fija.
- La propagación usa funciones del jugador y produce valores numéricos finitos.
- La pérdida disminuye con entrenamiento real y pesos que cambian.
- La neurona simple falla XOR por la razón correcta, no por un fallo artificial.
- La red oculta aprende XOR con semilla fija y alcanza al menos 75% de aciertos.
- El robot riega según la red entrenada y el modelo exportado contiene pesos coherentes.

También se prueban seguridad, persistencia, móvil, accesibilidad y ausencia de red.

## 9. Fuera de alcance

No enemigos, días agrícolas, multijugador, IA generativa, APIs externas, grandes datasets, numpy, modelos preentrenados ni ampliación de mapas infinita. El primer corte prioriza seis misiones pulidas y coherentes.

## 10. Criterio de terminado

El primer corte está completo cuando un principiante puede seguir las instrucciones para construir la red, verla aprender XOR, entender por qué una neurona simple falla y desplegar una automatización real en el huerto, con todas las suites y revisiones de seguridad pasando.
