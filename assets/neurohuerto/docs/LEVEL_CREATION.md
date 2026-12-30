# Crear mundos y misiones

El catálogo se encuentra en `src/data/levels.json`. No es necesario modificar el motor para incorporar una misión que utilice las mecánicas existentes.

## Organización

- `worlds[]`: identidad, descripción, tema, acento y cuatro misiones.
- `levels[]`: situación, objetivo, concepto, código inicial, cuatro pistas, solución orientativa, estado del escenario y recompensa.

## Esquema de misión

```json
{
  "id": "world5_example_01",
  "worldId": "world_5",
  "title": "Nombre de la misión",
  "lesson": "Concepto central",
  "story": "Contexto narrativo breve.",
  "objective": "Resultado observable que debe conseguirse.",
  "concept": "for · listas · range",
  "starterCode": "for planta in plantas:\n    regar(planta, 40)",
  "hints": ["Pista conceptual", "Pista de problema", "Estructura sugerida", "Orientación final"],
  "solutionCode": "for planta in plantas:\n    regar(planta, 40)",
  "goal": { "all": [{ "kind": "plantWet", "id": "brote_01", "min": 60 }] },
  "player": { "x": 2, "y": 6 },
  "plants": [{ "id": "brote_01", "x": 7, "y": 3, "moisture": 10, "sprite": 0 }],
  "doors": [],
  "switches": [],
  "items": [],
  "sensors": { "humedad": 25, "lluvia": 20, "luz": 70, "temperatura": 22 },
  "energy": 10,
  "map": { "width": 12, "height": 8, "walls": [], "layout": "garden", "theme": "verdant" },
  "reward": { "xp": 40, "badge": "Botánico lógico" },
  "order": 17
}
```

El JSON del catálogo actual sirve como fuente de verdad; el esquema anterior resume sus propiedades principales.

## Objetivos disponibles

`goal.all` acepta condiciones que se comprueban contra el estado del escenario:

| `kind` | Propiedades | Estado validado |
|---|---|---|
| `plantWet` | `id`, `min` | Humedad de una planta igual o superior al umbral. |
| `allPlantsWet` | `ids`, `min` | Todas las plantas superan el umbral. |
| `doorOpen` | `id` | La puerta está abierta. |
| `switchOn` | `id` | El interruptor está activo. |
| `itemCollected` | `id` | El objeto está recogido. |
| `inventoryHas` | `id` | El inventario contiene el identificador. |
| `playerAt` | `x`, `y` | El jugador está en la coordenada exacta. |
| `energyAtLeast` | `value` | La energía no cayó por debajo del valor requerido. |

Una misión puede exigir varias condiciones dentro de `all`. El motor completa la misión cuando todas son verdaderas. El contenido del código no interviene en el validador.

## Comandos del escenario

El API Python vive en `src/runtime/api.py`. Para introducir un nuevo comando:

1. Define la función Python y sus argumentos.
2. Valida identificadores, tipos, cercanía, límites y precondiciones.
3. Modifica el diccionario `WORLD` que representa el escenario.
4. Emite un evento con `_record_action()` o `_send()` para sincronizar la interfaz.
5. Añade pruebas en `tests/test_api.py`.
6. Documenta el comando en `docs/API.md`.

Las acciones deben fallar con errores orientativos o avisos; no deben cambiar silenciosamente el mundo cuando la precondición no se cumple.

## Escenarios y arte

- `map.width` y `map.height` están definidos para una cuadrícula de 12 × 8.
- `map.walls` es una lista de coordenadas `[x, y]` no transitables.
- `theme`: `verdant`, `dusk`, `glass` o `ancient`.
- `layout`: etiqueta semántica para futuras reglas de renderizado.
- Las entidades se dibujan desde `src/assets/world-atlas.png`, organizado como atlas de 8 columnas × 8 filas.
- `sprite` selecciona variaciones de una entidad; el renderer aplica animación y estados visuales según la humedad/activación.

Para añadir un nuevo tema gráfico, extiende `THEMES` y `drawTerrain()` en `src/renderer/CanvasRenderer.js`, sin acoplar el cambio al editor ni al ejecutor.

## Probar una misión nueva

Añade su solución orientativa al JSON y deja que `tests/test_api.py` ejecute las soluciones del catálogo. Incorpora una condición de objetivo que verifique el mundo final. No aceptes una misión solo porque se ejecutó sin excepción: el estado final debe satisfacer el objetivo.
