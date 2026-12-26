# Brief: motor de juego top-down para la plataforma de Python (para Claude)

Fecha: 2026-11-30
Proyecto: `C:\Users\steve\Documents\verdadera-academia`
Estado: motors nuevo, se integra después de que el shell (nuestro) tenga el contrato.

---

## 1. Contexto

Estamos construyendo una plataforma de aprendizaje de Python para "Verdadera Academia".
La idea central: **cada tema de Python es un juego, y el código del estudiante manda sobre el mundo**.
Nada de quizzes con cuatro opciones: el estudiante escribe Python, el Python ejecuta acciones sobre un
mundo real, y el mundo cambia de forma visible.

Hay un mockup de referencia de la interfaz (diseño ours, no tuyo): **"Neurohuerto — Condicionales en Acción"**.
Layout: panel de juego a la izquierda, editor de código a la derecha, consola debajo, guía a la derecha.

**Tú construyes SOLO la capa de juego.** Nosotros construimos toda la interfaz: navegación, barra lateral
de temas, editor Monaco, consola de texto, Lumen (la guía), progreso, logros y persistencia.

Tu motor no dibuja un solo texto de interfaz. No hay botones, ni paneles, ni "Siguiente", ni títulos.
Solo el mundo. Todo lo demás lo pone el shell encima.

---

## 2. Objetivo del motor

Un motor de juego top-down por tiles, determinista, con API de mundo para que Python actúe sobre él.

Requisitos de fondo:
- El shell ejecuta Python (Pyodide) y le pasa al motor una lista de acciones JSON.
- El motor las aplica en orden y devuelve el resultado de cada una, con un `detail` en español.
- Ese `detail` es lo que el shell muestra en la consola. El jugador ve la consecuencia, no un veredicto.

---

## 3. Contrato API (obligatorio; no lo cambies sin avisar)

Archivo: `assets/js/game/engine.js`

```js
export function createGame(canvas, { onEvent } = {}) {
  // ... 
  return {
    loadLevel(level),          // carga un nivel, reinicia estado, devuelve levelId
    start(),                   // arranca la simulación
    pause(),
    reset(),                   // reinicia el nivel actual
    snapshot(),                // objeto JSON plano: tiles, entities, player, goal, counters
    applyActions(actions),     // array de acciones -> array de resultados, en orden
    getStatus(),               // { phase: 'ready'|'running'|'won'|'lost', reason }
    destroy()                  // cancela rAF y quita listeners
  };
}
```

Eventos (vía `onEvent`), todos con `type`:
- `{ type: 'level-loaded', levelId }`
- `{ type: 'level-complete', levelId, score, steps, timeMs }`
- `{ type: 'level-failed', levelId, reason }`
- `{ type: 'entity-changed', entityId, patch }`
- `{ type: 'log', level: 'info'|'error', text }`
- `{ type: 'frame', fps }` (opcional, como mucho 1 por segundo)

### Vocabulario de acciones (entrada desde Python)

| acción | forma | efecto |
|---|---|---|
| mover | `{ type:'move', dir:'up'|'down'|'left'|'right' }` | mueve al jugador una casilla, o falla con `detail` si hay muro |
| esperar | `{ type:'wait', ticks?:1 }` | avanza la simulación sin moverse |
| interactuar | `{ type:'interact', target?:id }` | habla con NPC / abre cofre / usa máquina |
| usar | `{ type:'use', item:id }` | consume un objeto del inventario |
| abrir | `{ type:'open', id }` | abre puerta/cajón concreto |
| hablar | `{ type:'say', text }` | diálogo con NPC (opcional) |
| plantar | `{ type:'plant', plot:id, seed }` | siembra en una parcela |
| regar | `{ type:'water', plot:id }` | riega una parcela |
| marcar | `{ type:'set', key, value }` | pone una bandera de estado |

Cada acción devuelve un resultado: `{ ok:true, action, detail, state }` o `{ ok:false, action, detail, state }`.
`detail` es texto corto en español y explica qué pasó de verdad ("choca contra la pared", "el cofre ya estaba abierto").
`state` es el snapshot resumido tras la acción (lo que el shell necesita para refrescar).

Acción desconocida o mal formada: `{ ok:false, detail:'Acción desconocida: X' }` y **la partida sigue**.

---

## 4. Esquema de nivel

Archivo: `assets/js/game/levels.js`

```js
export const LEVELS = [
  {
    id: 'condicionales-01',
    topic: 'condicionales',
    title: 'Condicionales en Acción',
    objective: 'Elige el camino correcto según la condición.',
    grid: { w: 24, h: 16, tileSize: 32, tiles: [[/* ints */]] },
    player: { x: 3, y: 7, type: 'player' },
    entities: [
      { id: 'npc-1', type: 'npc', x: 6, y: 7, name: 'Guardián',
        dialogue: { pregunta: '¿Qué camino abro?', opciones: ['izquierda', 'derecha'] } }
    ],
    goal: { type: 'reach', x: 20, y: 7 },
    params: { /* lo que necesite el nivel */ },
    seed: 418,
    hints: ['...'],   // el shell los muestra; el juego no
    tests: ['...']    // criterios de éxito que evalúa el shell
  }
];
```

`TILES` (índices enteros del grid) se exportan también desde `levels.js`:
`0` vacío, `1` hierba, `2` hierba alternativa, `3` camino, `4` muro de piedra, `5` suelo de piedra,
`6` agua, `7` antorcha, `8` puerta cerrada, `9` puerta abierta, `10` cofre cerrado, `11` cofre abierto,
`12` parcela seca, `13` parcela creciendo, `14` parcela lista, `15` robot, `16` cartel, `17` llave.

---

## 5. Arte (esto es lo que más se nota)

- **Pixel art original, generado por código** en `assets/js/game/art.js`. Nada de sprites de terceros, nada de ripped.
- Tile lógico 32x32, dibujado a resolución entera; cámara centrada en el jugador con *viewport culling*.
- Cada tile: base + dithering determinista de 2 tonos + sombra inferior + highlight superior. Nada de degradados suaves.
- Personajes: 16x24 px, 2 frames de reposo, 2 de caminar, 1 de acción.
- Paleta de referencia (úsala o mejórala, pero no te salgas del rango):
  `hierba #3f7d4e`, `hierba_alt #356b45`, `camino #7a5236`, `muro #565873`, `suelo #3f4257`,
  `agua #2f6f9f`, `antorcha #ffb85c`, `cofre #c98a3d`, `puerta #7a5236`,
  `parcela_seca #8a6a3a`, `parcela_creciendo #6fbf52`, `parcela_lista #f2cf5b`, `robot #a78bfa`.
- Niebla/oscurecimiento suave opcional en bordes de visión: un degradado radial por tile, sin blur.
- El objetivo tiene que leerse de un vistazo. Estado de las parcelas y puertas por **forma y contraste**, no solo por color.

---

## 6. Un nivel por tema (esto es el corazón)

El motor trae 6 niveles, uno por tema del curso. En todos: **el motor no decide la lógica del estudiante**;
ejecuta lo que el código dice y muestra el estado resultante, incluso cuando es incorrecto.

1. **variables** — Recoge una semilla, muéstrala y úsala. Si el código devuelve una semilla que no existe, error claro.
2. **condicionales** — Un NPC abre una de dos puertas. El código devuelve `'izquierda'` o `'derecha'`.
   Solo la puerta correcta se abre; la incorrecta queda cerrada y el `detail` explica por qué.
3. **bucles** — Tres salas idénticas que limpiar. El código devuelve una lista de pasos.
   Si la lista no termina o el motor detecta más de 100 iteraciones: `level-failed` con `reason: 'bucle infinito'`.
4. **funciones** — El estudiante define `mover(dir)` y `usar(id)`. El motor la invoca N veces.
   Si la función no existe o lanza error, `detail` lo dice y el nivel sigue.
5. **listas** — Un inventario/granja de 6 parcelas. El código devuelve una lista de ids.
   Id inexistente o lista desordenada: error con la lista válida en el `detail`.
6. **ia_red** — Parcelas con humedad y luz. El código devuelve un modelo o decisiones de riego.
   El motor riega lo que la red decidía, muestra parcela seca/mojada y calcula la precisión real.

---

## 7. Rendimiento y determinismo

- Objetivo 60 fps. Lógica con paso fijo de 60 Hz, render con `requestAnimationFrame`, `dt` limitado a 100 ms.
- Cero `Math.random` en todo el motor. RNG con semilla (mulberry32), la semilla vive en el nivel.
- Misma secuencia de acciones ⇒ mismo `snapshot()`. Esto lo va a verificar una prueba.
- Sin asignaciones en el bucle caliente (pool de partículas).
- Sin `localStorage`, sin `fetch`, sin red, sin npm, sin frameworks, sin CDN.
- El shell define el tamaño del canvas: el motor se adapta con un `ResizeObserver` y escala entera si puede.
- Teclado: WASD/flechas, `espacio`/`E` para interactuar. Solo si la canvas tiene el foco; nunca robes teclas al editor.

---

## 8. Accesibilidad

- Contraste alto sobre fondo de juego.
- `createGame(canvas, { reducedMotion: true })` desactiva shake, partículas y parpadeos.
- Opacidad mínima de niebla 0.35; nunca tapes la parcela o el objetivo.

---

## 9. Entregables (rutas exactas, nada más)

```
assets/js/game/engine.js      motor + contrato
assets/js/game/levels.js      TILES + 6 niveles
assets/js/game/art.js         arte procedural pixel art
assets/js/game/README.md      contrato para el shell (máximo 40 líneas)
tests/game/harness.html       harness que expone window.neuroGame
tests/game/engine.spec.js     pruebas headless
```

**No toques ningún otro archivo del proyecto.** En concreto no edites `arcadia_neurohuerto.html`,
`python_course.html`, `challenge_python.html`, `assets/js/neurohuerto/*` ni nada de `assets/css/`.
Si necesitas algo del shell, dilo en el informe y lo hacemos nosotros.

---

## 10. Pruebas que deben pasar

1. `loadLevel` + `snapshot()` devuelve tiles, entidades y jugador del nivel.
2. Determinismo: misma secuencia de acciones produce el mismo `snapshot()`.
3. Acción inválida devuelve `{ ok:false, detail:'...' }` y la partida sigue viva.
4. Condicionales: la puerta correcta se abre solo con la decisión correcta.
5. Bucle infinito → `level-failed` con `reason: 'bucle infinito'`.
6. Ninguna aparición de `Math.random` en `assets/js/game/` (grep).
7. El nivel más pesado mantiene 55 fps o más durante 3 segundos (mídelo en la prueba y dilo en el informe).

Comando (Windows, PowerShell), con el servidor ya levantado en `http://localhost:8080`:

```powershell
$env:NODE_PATH='C:\Users\steve\AppData\Local\Temp\opencode\pw\node_modules'
node tests/game/engine.spec.js
```

Si necesitas instalar dependencias, no uses `npm install` en el proyecto: escribe la prueba con
`playwright-core` desde `NODE_PATH` y el Chrome ya instalado, igual que
`tests/neurohuerto/world.spec.js` (léelo como referencia de estilo).

---

## 11. Informe final que debes entregar

1. Archivos creados y qué hace cada uno.
2. El contrato final tal cual quedó (si divergió del de este brief, explica por qué).
3. Salida de las pruebas, literal.
4. Lista de decisiones que tomaste y de supuestos que dejaste fuera.
5. Qué necesitarías del shell para que la primera integración funcione.

---

## 12. Fuera de alcance

- Nada de HTML de interfaz, CSS de la academia, barra lateral, editor, consola de texto, Lumen, logros o progreso.
- Nada de textos de interfaz dentro del canvas. Si necesitas un cartel en el mundo, dibújalo como sprite.
- Nada de backend, Firebase, cuentas, puntuaciones guardadas ni red.
- Nada de assets externos, CDNs, librerías de terceros ni instalación de paquetes.
- No modifiques el curso de Python existente: eso lo migramos nosotros después, con tu motor ya estable.
