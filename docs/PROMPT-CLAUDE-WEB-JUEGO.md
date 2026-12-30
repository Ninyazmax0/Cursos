# Prompt para Claude web — solo el juego

> **Estado (2026-11-30):** este prompt ya se envió y su entrega está integrada en el curso.
> El motor vive ahora en `assets/neurohuerto/` (núcleo `GameEngine` + `CanvasRenderer` +
> `PythonRunner` con Pyodide local) y el curso lo consume mediante el adaptador
> `assets/js/game/neuro-game.js`. El catálogo de 16 misiones está en
> `assets/neurohuerto/src/data/levels.json` y se refleja en
> `assets/js/curso/missions-data.js` (regenerable con `scripts/build-missions.cjs`).
> Ojo: el mundo entregado es un invernadero pixel-art, no la mazmorra pedida aquí.
> El texto original del prompt se conserva como referencia histórica.

Copia desde la siguiente línea hasta el final:

---

Actúa como desarrollador senior de videojuegos educativos. Quiero que construyas **únicamente el juego**, completo y jugable. No construyas la página web, el editor de código, la consola, los menús, el curso ni la interfaz de aprendizaje: todo eso lo haré yo por separado.

## Nombre y referencia

El nivel se llama **“Condicionales en Acción”**.

La referencia visual es un juego cenital de mazmorra pixelada: pasillos de piedra azul oscura, zonas de hierba, antorchas violetas, un personaje pequeño con gorra roja, una puerta cerrada, dos caminos posibles y una estrella brillante como objetivo. Si te adjunto la imagen, úsala como referencia de composición y ambientación, no como una interfaz que debas copiar.

## Qué debe pasar en el juego

1. El personaje aparece dentro de una mazmorra cenital dividida en casillas.
2. Hay una estrella que el jugador debe alcanzar y una puerta que bloquea la salida.
3. Existen dos rutas: izquierda y derecha. Solo una es segura en cada partida.
4. El juego recibe una decisión o una secuencia de acciones procedente de código externo. No implementes el editor: yo lo conectaré después.
5. Si la decisión es correcta, se abre la puerta correspondiente, el personaje puede avanzar y recoger la estrella.
6. Si la decisión es incorrecta, la puerta equivocada permanece cerrada o el personaje queda bloqueado. El juego debe mostrar la consecuencia en el mundo y emitir una explicación clara, sin cerrar la partida ni mostrar un modal de interfaz.
7. Al llegar a la estrella, debe producirse una victoria visible y un evento `level-complete`.
8. Debe poder reiniciarse inmediatamente para probar otra condición.

El aprendizaje importante es: **una condición cambia una decisión y esa decisión produce una consecuencia visible**. No conviertas el nivel en un cuestionario ni en un juego de reflejos.

## Mecánicas mínimas

- Movimiento por casillas: arriba, abajo, izquierda y derecha.
- Colisiones reales con muros, puertas y límites del mapa.
- Una puerta para cada ruta, con estados abierta y cerrada.
- Estrella coleccionable y detección de victoria.
- Animación breve al caminar, abrir una puerta, equivocarse y ganar.
- Antorchas animadas y pequeños detalles ambientales sin perjudicar el rendimiento.
- Reinicio determinista: con la misma semilla y las mismas acciones debe ocurrir exactamente lo mismo.
- Estado consultable en todo momento para que mi página pueda representar el resultado.

Puedes añadir teclado como modo de depuración, pero la entrada principal debe ser la API de acciones.

## Tecnología

Puedes usar JavaScript, Canvas, WebGL, Python, NumPy, Pygame o cualquier motor que funcione en tu entorno. Elige lo que produzca el mejor juego, pero hay una condición de entrega no negociable:

**El resultado final debe poder ejecutarse dentro de una página web y exponer una API JavaScript.** Si usas Python o NumPy, proporciona también el empaquetado necesario para navegador y el puente JavaScript. No me entregues únicamente un programa que exija abrir una ventana de escritorio.

La opción preferida es un módulo Canvas sin dependencias externas. No uses React, backend, cuentas, bases de datos ni servicios en la nube.

## Contrato de integración obligatorio

Expón una fábrica global llamada `window.NeuroGame.createGame` y, si usas módulos, exporta también `createGame`:

```js
const game = window.NeuroGame.createGame(canvas, {
  onEvent(event) {
    console.log(event);
  }
});
```

La instancia debe ofrecer:

```js
game.loadLevel(level);
game.start();
game.pause();
game.reset();
game.snapshot();
game.applyActions(actions);
game.getStatus();
game.destroy();
```

### Acciones de entrada

Acepta al menos estas acciones JSON:

```js
{ type: 'move', dir: 'up' | 'down' | 'left' | 'right' }
{ type: 'choose', path: 'left' | 'right' }
{ type: 'open', id: 'door-left' | 'door-right' }
{ type: 'wait', ticks: 1 }
```

`applyActions(actions)` recibe un array, lo ejecuta en orden y devuelve un array con un resultado por acción:

```js
{
  ok: true,
  action: { type: 'open', id: 'door-left' },
  detail: 'La puerta izquierda se ha abierto.',
  state: {}
}
```

Si una acción es inválida, devuelve `ok: false` y un `detail` útil. La partida no debe romperse.

### Estado

`snapshot()` debe devolver datos simples y serializables, sin objetos del motor:

```js
{
  levelId: 'condicionales-01',
  safePath: 'left',
  player: { x: 3, y: 7 },
  doors: {
    'door-left': 'closed',
    'door-right': 'closed'
  },
  starCollected: false,
  steps: 0,
  status: 'running'
}
```

`getStatus()` devuelve `{ phase, reason }`, donde `phase` puede ser `ready`, `running`, `won` o `lost`.

### Eventos

Emite como mínimo:

```js
{ type: 'level-loaded', levelId: 'condicionales-01' }
{ type: 'entity-changed', entityId: 'door-left', patch: { state: 'open' } }
{ type: 'level-complete', levelId: 'condicionales-01', steps: 12, timeMs: 4200 }
{ type: 'level-failed', levelId: 'condicionales-01', reason: 'La puerta derecha no es la ruta segura.' }
{ type: 'log', level: 'info' | 'error', text: '...' }
```

## Formato del nivel

Permite cargar un nivel con esta estructura general; puedes ampliarla, pero no simplifiques lo necesario:

```js
{
  id: 'condicionales-01',
  seed: 418,
  safePath: 'left',
  grid: {
    width: 24,
    height: 16,
    tileSize: 32,
    tiles: []
  },
  player: { x: 3, y: 7 },
  doors: [
    { id: 'door-left', x: 10, y: 5 },
    { id: 'door-right', x: 10, y: 10 }
  ],
  star: { x: 20, y: 7 }
}
```

Incluye el nivel completo ya construido. No me dejes arrays vacíos, funciones por implementar ni comentarios del tipo “aquí va la lógica”.

## Apartado visual

- Pixel art original o generado por código.
- Tiles de 32 píxeles como referencia, con escalado entero cuando sea posible.
- Piedra azul violeta, hierba verde, antorchas violetas y estrella dorada.
- Cada material necesita detalle: variación de tono, bordes, pequeñas grietas, hierba o sombreado. Evita rectángulos planos.
- Personaje pequeño y legible, preferiblemente con gorra roja, con animación de reposo y movimiento.
- El juego debe ocupar todo el canvas y adaptarse al tamaño que yo le dé.
- Nada de texto de menús, botones, editor, puntuación de la academia o paneles HTML dentro del juego.
- Puedes dibujar rótulos dentro del mundo si son necesarios para la mecánica.

## Restricciones

- No construyas la página que rodea al juego.
- No uses imágenes, sprites, música ni código con licencia dudosa.
- No dependas de recursos remotos durante la ejecución.
- No guardes progreso del usuario: eso pertenece a mi aplicación.
- No uses `Math.random()` sin semilla.
- No simules una victoria sin ejecutar las acciones y comprobar las colisiones.
- No entregues pseudocódigo ni una demo que solo cambie textos.

## Entrega

1. Indica brevemente qué tecnología elegiste y por qué.
2. Entrega todos los archivos necesarios, con el código completo.
3. Incluye una demo mínima que permita probar el juego de forma aislada.
4. Incluye instrucciones de integración de menos de 40 líneas.
5. Explica cómo probar: ruta correcta, ruta incorrecta, colisión, victoria y reinicio.
6. Comprueba que el contrato JavaScript existe exactamente con los nombres indicados.

Prioriza un juego pequeño pero terminado, bonito y conectable, frente a un proyecto grande incompleto.

---
