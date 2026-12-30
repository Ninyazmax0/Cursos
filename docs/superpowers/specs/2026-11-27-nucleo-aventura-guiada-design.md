# Arcadia: Núcleo — aventura guiada y aprendizaje desde cero

Fecha: 2026-11-27
Estado: aprobado por Steven tras investigación de referencias.

## Objetivo

Rediseñar la experiencia del nivel 2 y el comportamiento de Lumen para que una persona sin conocimientos de programación pueda aprender variables, funciones, condiciones y tipos de datos haciendo, sin sentir que se le exige saberlos de antemano.

No se cambia el motor de ejecución, la seguridad, IndexedDB, los workers, las estrellas ni los contratos públicos del juego.

## Referencias aplicadas

- Xiao, Hou y Stamper (2024), niveles de pistas de programación: https://arxiv.org/abs/2404.02213. Las pistas de lenguaje abstracto por sí solas pueden ser insuficientes; los ejemplos concretos con comentarios mejoran la ayuda.
- Lucas et al. (2026), SocratiCode: https://arxiv.org/html/2605.17857. Se aplican pasos pequeños, preguntas guiadas, reflexión, pistas incrementales y pausas para actuar antes de continuar. No se adoptan métricas no verificadas ni respuestas tipo quiz.

## Problemas de la experiencia actual

- El nivel 2 presenta contrato, estado, entrada, función, arrays y coordenadas al mismo tiempo.
- Lumen da pistas, pero no ofrece una secuencia pedagógica completa para un principiante.
- El archivo empieza siendo una obligación técnica, no una necesidad del mundo.
- La ayuda no diferencia entre orientar, explicar, ejemplificar y señalar la línea concreta.
- La interfaz permite demasiadas acciones simultáneas para quien todavía no sabe qué significa cada cosa.

## Diseño de la experiencia

### Ciclo visible

Durante la enseñanza se muestran cuatro etapas: **Entiendo → Planeo → Escribo → Pruebo**. No son evaluación. Indican el punto actual y la siguiente acción útil.

En cada momento se destaca una sola acción principal: escuchar una explicación, pulsar una demostración, editar una línea o ejecutar. La consola queda disponible, pero no compite con la instrucción actual.

### Primera función

1. Lumen se presenta con humor: es una estrella y no tiene dedos; puede enseñar, pero no escribir por el jugador.
2. Una máquina animada muestra una entrada y una salida. Al pulsar una tecla, se ve `["ArrowRight"]` entrando y `{ x: 5, y: 0 }` saliendo.
3. Lumen explica función, variable, lista, objeto, número y texto en el momento en que aparecen. Cada término tiene una definición breve accesible.
4. Un ejemplo paralelo con comentarios muestra una función pequeña, sin revelar la solución de la misión.
5. El archivo contiene una estructura incompleta y comentarios sencillos. El jugador cambia un valor concreto y ejecuta.
6. Lumen explica `if`, `includes` y `return` cuando hacen falta. El jugador completa primero la derecha y luego las demás direcciones con ayuda decreciente.
7. Una predicción sin puntuación pregunta qué ocurrirá al cambiar signo o dirección. La comprobación se hace en el juego.
8. El reto final pide una mejora abierta: diagonales coherentes, límites o controles alternativos. Lumen no da pasos de implementación.

### Personalidad de Lumen

- Acompaña, celebra y reacciona al estado real del proyecto.
- Usa la broma de no tener dedos cuando se le pide que escriba.
- No usa jerga sin una definición breve y accesible.
- No repite explicaciones si el jugador ya demostró el concepto.
- No se presenta como IA generativa: todo el diálogo es local y determinista.

### Pistas graduadas

1. **Orientación:** una pregunta que dirige la atención al objetivo.
2. **Concepto:** explicación corta con una analogía y vocabulario claro.
3. **Ejemplo trabajado:** ejemplo paralelo con comentarios, no la respuesta de la misión.
4. **Indicación concreta:** señala la línea o el valor que hay que revisar, sin editar el archivo por el jugador.

El botón de pista muestra el nivel que se va a recibir. El jugador puede volver a niveles anteriores.

### Currículo posterior

- Identidad: variables, tipos de datos y estructura JSON.
- Movimiento: funciones, condiciones, listas, objetos y retorno.
- Apariencia: HTML, CSS y separación entre estructura y presentación.
- Inventario: APIs, peticiones, respuestas, bucles, errores e idempotencia.
- Enemigos posteriores: bucles y colecciones aplicados a muchos elementos del mundo.

## Componentes

- `assets/js/nucleo/lessons.js`: contenido del nivel 2, pasos, ejemplos y pistas.
- `assets/js/nucleo/lesson-engine.js`: estado y transiciones de la lección.
- `assets/js/nucleo/guide.js`: diálogo, expresiones, pistas y resaltado del objetivo actual.
- `assets/js/nucleo/main.js`: integración entre pasos, editor, ejecución y progreso.
- `assets/js/nucleo/missions.js`: estructura incompleta y diálogo coherente con la nueva enseñanza.
- `assets/css/arcadia-nucleo.css`: ciclo visible, foco de acción y demostración animada.

Interfaces:

- `getLessonStep(missionId, stepId)` devuelve un paso con `type`, `text`, `target`, `demo` y `completion`.
- `advanceLesson()` valida la acción requerida y avanza; no depende de clics ciegos en Continuar.
- `getHint(level)` limita `level` a 0–3 y devuelve contenido distinto.
- Tipos de paso: `explain`, `demo`, `edit`, `predict`, `challenge`.

El paso `edit` se completa mediante cambio real del archivo y, cuando corresponda, una ejecución correcta. El paso `predict` se completa comprobando el resultado en el juego, no mediante respuestas de opción múltiple.

## Accesibilidad y móvil

- Todo se opera con teclado y texto legible por lectores de pantalla.
- La animación tiene alternativa textual y respeta movimiento reducido.
- En móvil aparece primero la acción actual; juego, código y misión conservan sus pestañas.
- Los términos técnicos tienen nombres accesibles y definiciones activables sin depender de hover.

## Verificación

- Un recorrido nuevo permite completar el nivel 2 usando únicamente las instrucciones visibles.
- Cada término básico tiene explicación antes de ser necesario.
- No se puede avanzar de una explicación a una edición sin realizar la acción requerida.
- Las cuatro pistas son distintas y el ejemplo no coincide con la solución completa.
- El humor de no tener dedos aparece al pedir que Lumen escriba.
- Las pruebas anteriores de seguridad, persistencia y cofres siguen pasando.
- Escritorio y móvil muestran la acción actual sin solapamientos.

## Límites

No se añaden IA generativa, mundos nuevos, enemigos, nuevas rutas ni evaluación por texto libre. La ampliación se limita a la experiencia guiada y a las modificaciones necesarias del nivel 2.
