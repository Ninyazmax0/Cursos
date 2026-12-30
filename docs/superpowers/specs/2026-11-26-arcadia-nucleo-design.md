# Arcadia: Núcleo — diseño del primer corte

Fecha: 2026-11-26
Estado: aprobado por Steven, incluida la guía interactiva y el desafío abierto de los tres cofres.

## 1. Propósito

Construir una prueba vertical de una academia basada en creación, no en lecturas y quizzes. El jugador recibe un mundo que ya funciona de forma limitada y lo amplía escribiendo archivos. Cada cambio válido produce una consecuencia visible en el juego.

El primer corte debe demostrar que el bucle **crear → ejecutar → observar → corregir → mejorar → conservar** resulta comprensible y divertido antes de ampliar el contenido.

## 2. Alcance

Incluye:

- Una página nueva `arcadia_nucleo.html`.
- Un mundo 2D en canvas con un guardián, controles y un cofre.
- Explorador de archivos, editor, consola y panel de misión.
- Una guía con avatar, diálogos interactivos y ayuda progresiva que nunca escribe la solución.
- Cuatro misiones persistentes: JSON, JavaScript, HTML/CSS y Python/API local.
- Un desafío final abierto con tres cofres y libertad de implementación.
- Pruebas de comportamiento, tres estrellas base y una estrella secreta por misión.
- Guardado local, checkpoints, importación y exportación.
- Una entrada destacada desde `desafios_hub.html`.
- Funcionamiento de escritorio y una adaptación móvil por pestañas.

No incluye:

- Firebase, cuentas, credenciales, multijugador ni sincronización remota.
- Llamadas a APIs reales o a servicios del jugador.
- Escritura en el sistema de archivos del servidor.
- Un mapa de mundo grande, rutas de diseño o automatizaciones.
- Evaluación libre mediante IA generativa.
- Rediseño del menú principal ni conversión de los cursos actuales.

## 3. Experiencia

### Escritorio

- Izquierda: juego en canvas, HUD y diálogo del guardián.
- Derecha: explorador de archivos, editor y consola de ejecución.
- Parte inferior de la derecha: misión actual, pruebas y estrellas.
- Barra superior: ejecutar, guardar, restaurar misión, importar y exportar.

### Móvil

La misma funcionalidad se organiza en tres pestañas: **Juego**, **Código** y **Misión**. No se eliminan acciones ni pruebas. El juego admite controles táctiles cuando la misión de movimiento está activa.

### Primer contacto

El guardián está quieto y el cofre no responde. El juego propone crear su cerebro. No hay tour extenso ni lectura previa. La primera acción útil debe estar disponible en menos de un minuto.

### Guía interactiva

Lumen, una guía local con retrato SVG propio, aparece en un círculo sobre el panel de diálogo. El jugador pulsa su burbuja para continuar, pedir orientación o revisar una pista. Sus intervenciones responden al estado real del proyecto: archivo creado, error de ejecución, prueba superada o misión completada.

La ayuda tiene tres niveles:

1. **Orientación:** recuerda el objetivo y señala dónde mirar.
2. **Concepto:** explica la idea necesaria con un ejemplo pequeño no equivalente a la solución.
3. **Siguiente paso:** sugiere una acción concreta sin escribir el código que resuelve la misión.

Botones disponibles: **¿Qué hago ahora?**, **¿Por qué falla?** y **Dame una pista**. La consola permite limpiar la salida y distingue información, éxito, error y peticiones/respuestas de la API local.

Lumen no ejecuta acciones por el jugador ni produce soluciones completas. En los desafíos abiertos admite que tampoco conoce la implementación que elegirá el jugador; ayuda a interpretar objetivos y logs, no a escribir el código.

El diálogo es local y determinista: no se presenta como una IA que improvisa respuestas. No avanza automáticamente, admite teclado y lectores de pantalla, y respeta movimiento reducido.

## 4. Misiones

Cada concepto sigue tres momentos: **descubrir** con guía cercana, **practicar** con ayuda opcional y **demostrar** con un objetivo abierto. La última fase no proporciona pasos de implementación.

Las misiones se superan con una estrella. Las restantes son mejoras opcionales y no bloquean el avance. El código permanece al cambiar de misión.

### 4.1 Una chispa de identidad — JSON

El jugador crea `cerebro.json` con `nombre`, `color`, `energia` y `velocidad`.

Validación principal:

- JSON sintácticamente válido.
- Nombre visible de 1 a 24 caracteres.
- Color dentro de una paleta documentada o formato hexadecimal válido.
- Energía entre 1 y 100.
- Velocidad dentro de límites seguros.

Resultado: el guardián adopta nombre, color y atributos.

Estrellas:

1. Configuración válida aplicada.
2. Validación correcta de valores límite y errores de formato.
3. Todos los casos anteriores y ausencia de regresiones al ejecutar repetidamente.

Estrella secreta: añade `accesibilidad.reducirMovimiento` y el motor respeta ese ajuste sin impedir el juego.

### 4.2 El primer pensamiento — JavaScript

El jugador crea `movimiento.js` con una función documentada que recibe estado y entrada, y devuelve el desplazamiento del guardián.

Validación principal:

- La función existe y devuelve números finitos.
- El guardián responde a las teclas indicadas.
- Respeta los límites del mapa.
- No altera estado fuera del contrato permitido.

Resultado: el guardián se mueve por el mundo.

Estrellas:

1. Movimiento básico funcional.
2. Límites, entradas vacías y valores inválidos controlados.
3. Movimiento consistente a distintas velocidades de fotograma y sin regresiones.

Estrella secreta: admite una alternativa útil adicional —WASD, controles táctiles o diagonal normalizada— y las pruebas demuestran que funciona sin romper el control base.

### 4.3 Una cara propia — HTML y CSS

El jugador edita `perfil.html` y `apariencia.css` para personalizar la tarjeta y la burbuja de diálogo del guardián.

Validación principal:

- Estructura con los puntos de montaje documentados.
- Nombre visible y estilos aplicados.
- La vista previa se renderiza en un iframe aislado sin scripts.

Resultado: la identidad visual aparece en el juego y en el diálogo.

Estrellas:

1. Estructura y apariencia válidas.
2. El marcado queda confinado al preview; scripts y recursos remotos bloqueados, sin efectos fuera del iframe.
3. Presentación legible en los tamaños objetivo y sin regresiones en las misiones anteriores.

Estrella secreta: mejora demostrable de accesibilidad o adaptación, como foco visible, movimiento reducido o adaptación a 360 px.

### 4.4 El cofre que recuerda — Python y API local

El jugador crea `api/inventario.py` con una función que recibe una petición JSON y devuelve una respuesta JSON. El juego la invoca mediante un enrutador local explícitamente etiquetado como **API local simulada**.

Validación principal:

- Acción `agregar` añade un objeto permitido.
- Acción `listar` devuelve el inventario actual.
- Las respuestas siguen el contrato `{ ok, datos, error }`.
- Las peticiones inválidas no rompen el juego.

Resultado: el cofre acepta objetos y recuerda su contenido durante la sesión del proyecto.

Desafío final, **Los tres cofres**: Lumen pide abrir los tres sin dar una implementación. El jugador decide cómo organizar y escribir su API.

- Cofre verde: agregar un objeto válido y listar el inventario.
- Cofre ámbar: rechazar una petición inválida con un error estructurado.
- Cofre violeta: repetir una petición sin duplicar el objeto o retirar correctamente uno existente.

Cada cofre se abre por comportamiento observable. El orden de las funciones, los nombres internos y la estrategia son libres mientras se conserve el contrato público. Lumen puede explicar los logs y repetir el objetivo, pero no revela pasos de solución.

Estrellas:

1. Agregar y listar funcionan.
2. Peticiones vacías, objetos inválidos y acciones desconocidas devuelven errores estructurados.
3. La secuencia completa conserva un estado coherente y no rompe las misiones anteriores.

Estrella secreta: además de abrir el cofre violeta, demuestra idempotencia y retirada, incluida una respuesta estructurada al retirar algo que ya no existe.

Python se carga bajo demanda con Pyodide. Si el runtime no está disponible, las misiones anteriores siguen funcionando y la interfaz explica el fallo sin bloquear la página.

## 5. Estrellas y evaluación

Las pruebas evalúan comportamiento y contratos, no una solución textual única.

- Una estrella: comportamiento esencial.
- Dos estrellas: casos límite y errores.
- Tres estrellas: integración completa y ausencia de regresiones.
- Estrella secreta: mejora válida no exigida, verificada con reglas específicas por misión.

La estrella secreta nunca se concede por cantidad de código. El jugador puede repetir una misión para mejorar su puntuación sin perder los archivos posteriores; restaurar un checkpoint requiere confirmación.

El mentor puede pedir una reflexión breve y guardarla en la bitácora local, pero no se evalúa mediante coincidencias de palabras ni bloquea el avance.

## 6. Arquitectura y archivos

Nuevos archivos:

- `arcadia_nucleo.html`
- `assets/css/arcadia-nucleo.css`
- `assets/js/nucleo/main.js`
- `assets/js/nucleo/game.js`
- `assets/js/nucleo/vfs.js`
- `assets/js/nucleo/missions.js`
- `assets/js/nucleo/guide.js`
- `assets/js/nucleo/editor.js`
- `assets/js/nucleo/feedback.js`
- `assets/js/nucleo/runtime.js`
- `assets/js/nucleo/python-runtime.js`
- `assets/js/nucleo/mission-runner.js`
- `assets/js/nucleo/inventory-runner.js`
- `assets/js/nucleo/grader.js`
- `assets/js/nucleo/exporter.js`
- `tests/nucleo/` con pruebas unitarias y de integración.

Cambios existentes limitados:

- `desafios_hub.html`: entrada a Núcleo.
- `README.md`: descripción breve de la nueva experiencia y su modelo local.

No se añadirán dependencias de npm. Monaco se cargará desde el CDN ya utilizado por el proyecto y tendrá un editor de texto simple como fallback. Pyodide solo se cargará para la cuarta misión.

## 7. Proyecto local y persistencia

IndexedDB, base `arcadia-nucleo-v1`, almacena un proyecto actual con esta forma lógica:

```json
{
  "schemaVersion": 1,
  "id": "default",
  "files": {
    "cerebro.json": { "content": "...", "updatedAt": "..." }
  },
  "currentMissionId": "identidad",
  "stars": {},
  "checkpoints": {},
  "worldSnapshot": {},
  "updatedAt": "..."
}
```

Reglas:

- Escritura encadenada iniciada desde cada cambio, con flush al ocultar la página y aviso de salida si quedan escrituras pendientes.
- Checkpoint al iniciar cada misión.
- `worldSnapshot` contiene únicamente datos primitivos validados del último estado correcto.
- Al recargar se restauran archivos, estrellas y snapshot sin ejecutar automáticamente el código importado o guardado.
- El jugador pulsa Ejecutar para volver a aplicar su código.
- Restaurar una misión exige confirmación y solo reemplaza los archivos de ese checkpoint.

## 8. Frontera de seguridad

La página no carga Firebase ni módulos de autenticación, perfiles o sincronización.

### JavaScript del jugador

- Se ejecuta en un `Worker` dedicado dentro de un iframe con `sandbox="allow-scripts"`, sin `allow-same-origin`.
- No tiene acceso al DOM padre, cookies, localStorage de la academia ni IndexedDB de la academia.
- El padre puede destruir el `Worker` al expirar el tiempo, sin depender de que el código del jugador ceda el hilo.
- CSP del documento aislado: sin conexiones de red, imágenes remotas, frames ni objetos.
- Comunicación mediante `postMessage` con mensajes validados y tamaño limitado: máximo 100 logs y 2.000 caracteres por resultado de movimiento.
- Cada ejecución tiene tiempo máximo; al expirar se destruye el iframe y su `Worker`.
- Las APIs de red no están disponibles en el contrato del runtime.

### HTML y CSS del jugador

- Preview en iframe aislado sin scripts ni origen compartido.
- Nunca se inserta HTML del jugador en el DOM principal.
- Se eliminan scripts, metadatos, formularios, enlaces HTML/SVG, mapas de imagen y todos los atributos de destino; también se neutralizan cierres `</style>` antes de construir el documento.
- No se cargan recursos remotos.

### Python del jugador

- Runtime separado en un `Worker` dedicado y carga bajo demanda.
- Origen aislado, sin acceso al proyecto ni a la página principal.
- El padre puede destruir el `Worker` al expirar el tiempo.
- La red necesaria para descargar Pyodide se limita al CDN del runtime y se vuelve a restringir durante la ejecución del código del jugador.
- Entrada y salida limitadas a estructuras JSON validadas: máximo 20 llamadas, 100 logs y 250.000 caracteres por resultado.
- Cada lote usa un diccionario `_user_globals` nuevo; las funciones no sobreviven entre ejecuciones o proyectos.
- Las sesiones se destruyen por propietario para que un temporizador antiguo no pueda eliminar una sesión nueva.

El servidor actual permanece de solo lectura; Núcleo no requiere nuevas rutas ni escritura.

## 9. Importación y exportación

Exportar genera `.arcadia.json` con versión de esquema, archivos, progreso y snapshot validado.

Importar exige selección explícita y confirmación antes de reemplazar el proyecto actual. Se rechaza cualquier archivo que incumpla:

- JSON válido y versión compatible.
- Máximo 100 archivos y 1 MiB total.
- Máximo 200 KiB por archivo.
- Rutas relativas normalizadas, sin `..`, barras iniciales, unidades, espacios ni caracteres nulos; cada segmento solo admite letras ASCII, números, `_`, `.` y `-`.
- Extensiones `.json`, `.js`, `.html`, `.css`, `.py`, `.md` y `.txt`.
- Contenido textual y estructuras de progreso válidas: estrellas entre 0 y 3, secreto booleano y checkpoints con archivos válidos.
- El proyecto usa siempre el identificador interno `default` para sobrevivir a las recargas.
- Máximo 2 MiB serializados incluidos checkpoints, coherente entre exportación e importación.

Importar no ejecuta código ni carga recursos. Un proyecto importado requiere que el jugador pulse Ejecutar.

## 10. Errores y estados degradados

- Error de sintaxis: consola con archivo, línea cuando esté disponible y explicación breve.
- Error de contrato: prueba fallida con entrada esperada y resultado observado, sin revelar objetivos secretos.
- Bucle infinito: finalización por timeout y opción de editar/restaurar.
- Monaco no disponible: editor textual funcional.
- Pyodide no disponible: misión 4 bloqueada con explicación; misiones 1–3 intactas.
- IndexedDB no disponible: proyecto temporal en memoria y aviso persistente para exportar antes de salir.
- Importación inválida: proyecto actual intacto.

## 11. Rendimiento y accesibilidad

- Un solo bucle de canvas, detenido cuando la pestaña está oculta.
- Sin partículas ni desenfoques animados en segundo plano.
- Monaco y Pyodide se cargan solo cuando se necesitan.
- Controles por teclado, foco visible y objetivos táctiles adecuados.
- Respeto de `prefers-reduced-motion`.
- Contraste legible y consola con texto seleccionable.

## 12. Verificación

Pruebas unitarias:

- Normalización de rutas y límites de importación.
- Validadores JSON y contratos de API.
- Serialización y restauración del proyecto.
- Evaluación de estrellas y objetivos secretos.

Integración con navegador:

- Completar las cuatro misiones mediante la interfaz con soluciones válidas distintas de los ejemplos.
- Recargar y conservar archivos, progreso y snapshot.
- Restaurar un checkpoint con confirmación.
- Exportar e importar un proyecto válido.
- Rechazar traversal, extensiones prohibidas, exceso de tamaño y esquema inválido.
- Un bucle infinito termina sin congelar la página.
- El código del jugador no puede acceder al padre, Firebase, almacenamiento de la academia ni red.
- HTML importado no se ejecuta al abrirlo.
- Fallback del editor y fallo de Pyodide no rompen el resto.
- Flujo completo en escritorio y navegación móvil por pestañas.
- La guía reacciona al estado real, no inserta soluciones y permite operar todo con teclado.
- Los tres cofres se abren con dos implementaciones válidas diferentes, sin depender de una solución textual.

## 13. Criterios de aceptación

El corte está terminado cuando:

1. Las cuatro misiones se pueden completar y producen cambios visibles acumulativos.
2. El jugador puede mejorar hasta tres estrellas y descubrir cada estrella secreta.
3. Lumen orienta sin programar por el jugador y el desafío de los tres cofres admite soluciones válidas diferentes.
4. El proyecto sobrevive a recargas y puede exportarse e importarse.
5. No hay escritura remota ni credenciales en la página.
6. Las pruebas de seguridad y las del flujo principal pasan sin errores inesperados.
7. La entrada desde Arcadia funciona y los juegos existentes permanecen intactos.
