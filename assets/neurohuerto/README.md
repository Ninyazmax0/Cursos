# Neurohuerto — código vivo

Videojuego educativo 2D para aprender Python resolviendo misiones dentro de un huerto tecnológico. El proyecto se entrega como aplicación web independiente y como SDK para incrustarlo en un contenedor de otra plataforma.

## Qué contiene

- **4 mundos y 16 misiones**: variables y operaciones; condicionales; ciclos; funciones y estructuras de datos.
- **Mundo 2D top-down vivo** dibujado en Canvas 2D: movimiento interpolado del explorador, hoja de personaje de 16 fotogramas (4 direcciones × 4 pasos), ciclo de caminata con los pies anclados al suelo (sin rebote vertical añadido), animación de acción y victoria; Byte sigue al jugador con flotación, inclinación y pulso luminoso. El mundo añade plantas y árboles con balanceo, partículas de polen, hojas al viento, haces de luz, brillos de agua, puertas energizadas y zoom real de escenario.
- **Python real** mediante Pyodide 314.0.8 en un Dedicated module Web Worker. El programa ejecuta instrucciones Python; sus llamadas a `mover`, `regar`, `abrir`, etc. modifican el estado del mundo.
- **Editor de código** con números de línea, coloreado Python mediante Prism, indentación, consola, línea actual y controles de ejecutar, paso visual, detener y reiniciar; el HUD de la misión sigue el progreso real de sus objetivos.
- **Aprendizaje progresivo** con cuatro niveles de pistas por misión, objetivos verificables, recompensas, XP, estrellas y medallas.
- **Progreso local** en `localStorage`, con exportación e importación JSON.
- **API pública** `NeurohuertoGame.create(...)` para integrarlo en un contenedor externo.
- **Audio original procedural** generado con Web Audio: motivo ambiental y efectos para acciones; se activa voluntariamente por las restricciones de autoplay del navegador.

## Requisitos

- Node.js 20 o superior para el servidor y el proceso de build.
- Python 3.10 o superior para ejecutar la suite de pruebas Python.
- Navegador moderno con Canvas 2D, ES Modules, Web Workers y WebAssembly.
- No requiere conexión a Internet para ejecutar Python: incluye el núcleo de Pyodide `314.0.8` y Python `3.14.2`, junto con la biblioteca estándar, en `vendor/pyodide/`.

El runtime local compacto ocupa aproximadamente 13 MB. No incluye wheels de bibliotecas de terceros; la versión inicial habilita las bibliotecas estándar permitidas en `src/runtime/api.py`. El worker importa `vendor/pyodide/pyodide.mjs` desde el mismo origen y no depende de una CDN. Para ampliar paquetes, incorpora el wheel compatible y sus dependencias desde la distribución completa de la misma versión; consulta `docs/INTEGRATION.md`.

## Instalar y ejecutar

Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre `http://127.0.0.1:4173`.

No hay dependencias npm externas de ejecución; `npm install` prepara el proyecto si se integra en otro flujo, pero no descarga motores ni paquetes adicionales.

## Pruebas

```bash
npm test
```

El comando ejecuta pruebas Node para catálogo, eventos, progresión, objetivos, colisiones y SDK; después arranca la distribución Pyodide local real dentro de Node.js, verifica Python `3.14.2` y ejecuta las **16 soluciones de misión** mediante `src/runtime/api.py`. Finalmente, ejecuta la misma batería de API con CPython del sistema como comprobación complementaria.

La prueba con Pyodide valida el motor WebAssembly real, aunque no sustituye la prueba visual del worker en Chromium. El runtime y sus archivos se sirven desde el mismo origen del juego.

## Build de distribución

```bash
npm run build
```

El resultado se genera en `dist/`, incluida una copia del runtime local. Para servir esa carpeta, usa un servidor estático que entregue JavaScript como `text/javascript`, JSON como `application/json`, PNG como `image/png` y los archivos WASM de Pyodide como `application/wasm`.

## Integración rápida

```html
<div id="game-host"></div>
<link rel="stylesheet" href="/neurohuerto/src/styles.css">
<script src="/neurohuerto/src/vendor/prism.js"></script>
<script src="/neurohuerto/src/vendor/prism-python.min.js"></script>
<script type="module">
  import { NeurohuertoGame } from '/neurohuerto/src/sdk/NeurohuertoGame.js';

  const game = await NeurohuertoGame.create({
    container: document.querySelector('#game-host'),
    language: 'python',
    initialLevel: 'sprout_01'
  });

  game.on('levelCompleted', event => {
    console.log('Misión completada:', event.missionId);
  });
</script>
```

El ejemplo completo está en `examples/embed.html`; la referencia completa está en `docs/API.md`.

## Estructura

```text
src/
  audio/       síntesis musical y efectos Web Audio
  assets/      atlas pixel-art original y hoja animada de 16 fotogramas
  core/        EventBus, GameEngine, ProgressStore
  data/        configuración declarativa de mundos y misiones
  editor/      editor Python con resaltado Prism
  renderer/    renderizado Canvas 2D y animación de personajes
  runtime/     PythonRunner, Dedicated module Worker y API Python
  sdk/         fachada pública NeurohuertoGame
  ui/          composición de la experiencia
  vendor/      Prism.js y licencia
  main.js      punto de entrada independiente
  styles.css   estilos encapsulados por prefijo nh-
docs/          arquitectura, API, seguridad y creación de misiones
examples/      ejemplo de integración
scripts/       build sin dependencias externas
server.mjs     servidor de desarrollo estático
```

## Alcance implementado y límites conocidos

- Python soportado: sintaxis normal de Python, asignaciones, tipos básicos, operadores, `if/elif/else`, ciclos, funciones, `return`, listas, diccionarios, `break`, `continue`, excepciones normales y las bibliotecas expresamente permitidas en `src/runtime/api.py`. `print()` se captura en la consola; las entradas del mundo se consultan con `leer_sensor()` y `detectar()`.
- Bibliotecas permitidas al código del alumno: `math`, `random`, `statistics`, `collections`, `itertools`, `functools`, `operator`, `re`, `string`, `json`, `decimal`, `fractions`, `datetime`, `heapq`, `bisect`, `array`, `copy`, `typing`, `dataclasses`, `enum`, `textwrap`, `unicodedata` y `pprint`.
- `input()` interactivo no está disponible en esta versión: la entrada se realiza mediante sensores del escenario; `print()` sí funciona. No se instala `micropip` ni se permite que el alumno instale paquetes durante una misión. Para añadir paquetes, un integrador debe ampliar el worker y cargar dependencias revisadas con `pyodide.loadPackage()` antes de ejecutar código.
- El modo paso a paso revisa los eventos de línea y acciones producidos por la ejecución y los reproduce uno por uno. La ejecución Python no queda suspendida en cada línea del intérprete; el botón controla la reproducción de los eventos visuales. **Detener** sí termina el worker.
- La API de lenguaje pública solo acepta `python`; otros adaptadores todavía no están implementados.
- El sonido es sintetizado en el navegador, no se distribuyen archivos MP3/OGG.
- El runtime de Pyodide ya está incluido y probado desde Node.js. Chromium puede estar bloqueado por la política del contenedor, así que una comprobación visual completa del navegador debe repetirse en un navegador de despliegue.

## Mejora visual reciente

Consulta `docs/VISUAL_UPGRADE.md` para ver el detalle del pase visual: movimiento suave, ambiente vivo, acompañante, zoom, HUD de objetivos y accesibilidad de movimiento.

## Documentación

- `docs/API.md`
- `docs/INTEGRATION.md`
- `docs/LEVEL_CREATION.md`
- `docs/ARCHITECTURE.md`
- `docs/SECURITY.md`
