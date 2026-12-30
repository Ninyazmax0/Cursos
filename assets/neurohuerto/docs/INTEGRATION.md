# Integración en una plataforma externa

## Requisitos de los recursos

Copia la carpeta del proyecto al directorio de recursos estáticos de tu plataforma o sirve la carpeta `dist/` desde una ruta propia. Mantén las rutas relativas internas: el SDK calcula el catálogo, atlas, worker y API Python en relación con sus módulos.

Para habilitar el editor con resaltado, incluye los dos scripts locales de Prism antes de importar el SDK. El CSS del juego está prefijado con `nh-` para reducir colisiones de nombres. La plataforma puede envolver el juego en un contenedor de su diseño.

```html
<section class="lesson-game">
  <div id="neurohuerto-host"></div>
</section>
<link rel="stylesheet" href="/assets/neurohuerto/src/styles.css">
<script src="/assets/neurohuerto/src/vendor/prism.js"></script>
<script src="/assets/neurohuerto/src/vendor/prism-python.min.js"></script>
<script type="module">
  import { NeurohuertoGame } from '/assets/neurohuerto/src/sdk/NeurohuertoGame.js';

  const game = await NeurohuertoGame.create({
    container: document.querySelector('#neurohuerto-host'),
    language: 'python',
    initialLevel: 'sprout_01'
  });

  game.on('levelCompleted', async ({ missionId, reward }) => {
    // Conecta aquí con el servicio de progreso de tu plataforma.
    await fetch('/api/lessons/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ missionId, reward })
    });
  });

  game.on('executionError', error => {
    console.warn('Error de aprendizaje:', error);
  });

  // Ejemplo de control desde el exterior:
  // game.setCode('regar("brote_01", 80)');
  // await game.execute();
  // const state = game.getState();
  // const progressJson = game.exportProgress();
</script>
```

El endpoint `/api/lessons/progress` del ejemplo es ilustrativo y debe sustituirse por la ruta real de tu plataforma; el juego no inventa ni requiere una API de backend concreta.

## Altura y layout

El modo independiente ocupa al menos el alto del viewport. En un layout embebido, define una altura mínima para el contenedor o sobreescribe `--nh-game-height`:

```css
.lesson-game {
  --nh-game-height: 880px;
  min-height: var(--nh-game-height);
  border-radius: 14px;
  overflow: hidden;
}

@media (max-width: 740px) {
  .lesson-game { --nh-game-height: auto; }
}
```

## Progreso y sesiones

De forma predeterminada, el juego almacena XP, estrellas, medallas y misiones completadas en `localStorage` del origen que sirve el juego. El sitio puede recibir `levelCompleted` y guardar esos datos en su base de datos. Para sincronizar al iniciar sesión, llama `game.importProgress(json)` con un objeto compatible; para exportar, `game.exportProgress()`.

El progreso local no reemplaza la autorización del servidor. El backend debe volver a validar las recompensas que considere de alto valor.

## Ciclo de vida

Crea una instancia al entrar en la vista de la lección. Al salir, llama `game.destroy()` para detener el worker y el audio, cancelar el render loop y retirar los listeners. Para cambiar de lección sin desmontar, usa `game.loadLevel(id)`.

## Alojamiento local de Pyodide

El proyecto incluye el núcleo ejecutable de Pyodide `314.0.8` y la biblioteca estándar de Python `3.14.2` en `vendor/pyodide/` (aproximadamente 13 MB). El SDK calcula automáticamente la ruta relativa desde `src/runtime/PythonRunner.js`; al alojar el proyecto completo bajo `/assets/neurohuerto/`, servirá el runtime en `/assets/neurohuerto/vendor/pyodide/`. No hace falta configurar `runtimeBaseUrl` en el despliegue normal.

Si decides alojar el runtime en otra ruta o en un origen separado, pasa `runtimeBaseUrl` con la URL base pública que contiene `pyodide.mjs`, `pyodide.asm.wasm`, `python_stdlib.zip`, `pyodide-lock.json` y los paquetes `.whl`. No copies solo `pyodide.js`. Esta distribución compacta no incluye wheels de paquetes de terceros; para habilitar un paquete adicional, copia su wheel compatible y todas sus dependencias desde el paquete completo de Pyodide 314.0.8, amplía la allowlist del intérprete y añade pruebas.
