# Seguridad y límites de ejecución

## Medidas implementadas

- Python se ejecuta en un **Dedicated module Web Worker**, no en el hilo de renderizado.
- El worker no recibe referencias al DOM ni al contenedor del juego.
- El worker termina por tiempo límite externo (12 s por defecto); `stop()` termina el worker y crea uno limpio para la siguiente ejecución.
- El código del alumno se traza por líneas, con presupuesto por defecto de 6 000 eventos y 8 s de ejecución Python.
- La API de misión limita `esperar()` a 2 s, `regar()` a cantidades y humedad acotadas, y valida nombres de entidades, posiciones y cercanía.
- El import del código del alumno se restringe a una lista explícita de bibliotecas científicas/utilitarias del runtime. `js`, `pyodide`, `micropip`, `socket`, `os`, `subprocess` y otros módulos no están permitidos por el import hook del entorno de aprendizaje.
- El archivo API no proporciona métodos para acceder a usuarios, sesiones, credenciales ni datos del sitio anfitrión.
- Los mensajes del worker transportan JSON; el motor valida condiciones sobre el estado resultante, no sobre una cadena de texto enviada por el editor.

## Lo que NO garantiza

**Este runtime de navegador no es un sandbox de seguridad suficiente para ejecutar código hostil de usuarios anónimos en un servicio público multiusuario.** Pyodide es un runtime Python dentro de WebAssembly, no un aislamiento equivalente a una máquina virtual efímera administrada por el servidor. El código puede consumir memoria, explotar comportamientos de bibliotecas permitidas o intentar evadir restricciones mediante introspección Python. La restricción de importación y la separación por Worker reducen superficie, pero no constituyen una frontera de seguridad certificada.

Además, la disponibilidad de Web APIs dentro de Pyodide depende de las capacidades del worker/navegador y de la versión/runtime. No debe asumirse que bloquear el nombre `js` hace imposible cualquier acceso indirecto a objetos de host.

## Para admitir código no confiable a escala pública

1. Ejecuta cada misión en un proceso/contendor efímero por usuario o sesión, con usuario del sistema sin privilegios.
2. Aplica límites de CPU, memoria, procesos, disco, tiempo total, tamaño de salida y concurrencia a nivel de sistema operativo.
3. Deniega red saliente por defecto; utiliza una allowlist de dependencias y repositorios internos revisados.
4. Monta un filesystem temporal sin secretos, tokens, sockets del host ni volúmenes compartidos con otros usuarios.
5. Usa aislamiento de contenedores fuerte o microVMs (gVisor, Firecracker u otra tecnología evaluada por seguridad), políticas seccomp/AppArmor y actualizaciones regulares.
6. Ejecuta el validador de resultados en un servicio separado que reciba solo el estado mínimo necesario; no confíes en XP/estrellas enviados por el cliente.
7. Mantén auditoría, rate limits, detección de abuso, borrado de sesiones y un proceso de respuesta ante incidentes.

## Dependencias y bibliotecas

El juego incluye el núcleo de Pyodide 314.0.8 y la biblioteca estándar de Python 3.14.2 en `vendor/pyodide/` y los carga mediante `pyodide.mjs` desde el mismo origen. No incluye wheels de paquetes de terceros por defecto. El operador puede sustituir esa ruta mediante `runtimeBaseUrl`. El código del alumno puede importar únicamente los módulos listados en `src/runtime/api.py`. La lista es una política educativa del proyecto, no un inventario completo de lo que Pyodide trae en su distribución.

No se instala `micropip` ni se permite `pip install` desde el código del alumno. Para habilitar una biblioteca adicional, un desarrollador debe:

1. verificar que el paquete está disponible/compatible con la versión fijada;
2. cargarlo antes de ejecutar el programa mediante `pyodide.loadPackage()` o un mecanismo de build reproducible;
3. ampliar la allowlist de importación;
4. actualizar la documentación y pruebas;
5. revisar superficie de ataque y coste de memoria/arranque.

## Controles de despliegue

Sirve el juego por HTTPS. Define CSP con `worker-src 'self'` y permite el mismo origen en `script-src`/`connect-src` para cargar los módulos y paquetes locales. No hace falta una allowlist de CDN si mantienes la distribución incluida en `vendor/pyodide/`. No envíes tokens de sesión, datos personales ni credenciales al worker. El progreso del navegador es modificable por el usuario y no debe tratarse como registro autoritativo.
