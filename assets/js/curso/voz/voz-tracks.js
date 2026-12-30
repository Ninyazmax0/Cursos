/**
 * Diálogos de Lumen para las rutas A, B, C y D.
 * Una línea por paso, en el mismo orden que lesson[].
 * @module curso/voz/voz-tracks
 */

export const VOZ_TRACKS = {
  'A-01': [
    'Una ruta se construye por partes, como una dirección. El operador / une segmentos y evita pelearte con los separadores del sistema.',
    'Path te da nombre, extensión y carpeta madre de un archivo. Ojo: suffix incluye el punto, así que .txt no es lo mismo que txt.'
  ],
  'A-02': [
    'Para crear carpetas, parents=True llega hasta los padres y exist_ok=True evita que falle si ya existe. Comprueba con is_dir, no solo exists.',
    'iterdir te da lo que hay justo en esa carpeta, como objetos Path. No baja al fondo: para eso existe rglob.'
  ],
  'A-03': [
    'os.listdir devuelve nombres como cadenas; getsize te da bytes y getmtime un timestamp. Los metadatos se mezclan bien con Path.',
    'Si mezclas os y pathlib, convierte cada nombre en Path antes de unirlo. Filtra con isfile para que los tamaños sean de archivos, no de carpetas.'
  ],
  'A-04': [
    'Una ruta relativa nace del directorio de trabajo, no de la carpeta del script. Únete con join o con /; abspath te da la absoluta.',
    'getcwd te sitúa ahora mismo. Resolver una ruta relativa es útil, pero recuerda que el directorio de trabajo puede cambiar durante el programa.'
  ],
  'A-05': [
    'glob busca por patrón en una sola carpeta: * alcanza cualquier trozo y ? exactamente un carácter. No entra en las subcarpetas.',
    'Ojo con las mayúsculas: en Linux distinguen, en Windows no siempre. Además, glob devuelve un iterador de Path que conviene convertir a lista.'
  ],
  'A-06': [
    'rglob sí baja por todo el árbol. Piensa en él como glob con doble estrella, pero úsalo con cabeza: puede recorrer miles de archivos.',
    'Para mostrar rutas limpias, quita la base con relative_to. Y stat() te da el tamaño sin abrir el archivo.'
  ],
  'A-07': [
    'Renombrar es cambiar el nombre real en disco. Si el destino ya existe, rename falla: compruébalo antes y no te líes.',
    'stem es el nombre sin extensión y suffix trae el punto. Usa with_name para conservar la carpeta; ahí se suelen colar los errores.'
  ],
  'A-08': [
    'shutil.move saca el archivo de un sitio y lo pone en otro. Crea la carpeta destino antes: mover no adivina dónde quieres el árbol.',
    'Normaliza la extensión a minúsculas y quita el punto. Sin extensión, usa un nombre claro; iterdir también devuelve los ficheros ocultos.'
  ],
  'A-09': [
    'copy2 duplica y conserva fechas y permisos; move retira el original. Para respaldar, copia; para ordenar, mueve.',
    'Antes de copiar o mover, crea las carpetas padre. Y recuerda que rmtree borra en cascada: ahí conviene extremar el cuidado.'
  ],
  'A-10': [
    'Ahora toca el taller: clasifica por extensión, renumera las facturas y deja un informe JSON. Un archivo corrupto no puede tumbar todo el lote.'
  ],
  'A-11': [
    'Elige la clase según lo que necesitas: date para el día, time para la hora y datetime para las dos. now y today te dan el momento actual.',
    'Una fecha concreta se pasa por año, mes y día. Si el día no existe, Python lanza ValueError; no te lo ajusta por su cuenta.'
  ],
  'A-12': [
    'timedelta es una duración, no una fecha. Suma o resta días con claridad; al restar dos fechas también te devuelve ese intervalo.',
    'Para saber qué días quedan, mira .days de la diferencia. Si puede quedar negativa, esa diferencia te dirá que ya venció.'
  ],
  'A-13': [
    'strftime da texto y strptime lee texto. Los códigos deben coincidir: un %d donde esperabas %m cambia la fecha sin avisar.',
    'Usa formatos explícitos como %Y-%m-%d. Si el texto no encaja con el formato, strptime lanza ValueError y no inventa una fecha.'
  ],
  'A-14': [
    'stat te da marcas de tiempo en segundos. fromtimestamp las convierte a fechas; ojo, st_ctime no significa lo mismo en Windows y en Unix.',
    'Para los últimos siete días, compara cada mtime con hoy. No calcules días con números en coma flotante: usa timedeltas.'
  ],
  'A-15': [
    'search busca en cualquier sitio, match solo al principio y fullmatch exige toda la cadena. Con regex, usa cadenas crudas y no pelees con las barras.',
    'Cada función devuelve una coincidencia o None. Antes de usar group, comprueba que no es None; si lo es, el programa se corta.'
  ],
  'A-16': [
    'Los paréntesis guardan trozos de la coincidencia. Con group(1) los recuperas por número; con groupdict, por nombre.',
    'Un grupo con nombre se recupera con group("nivel"). Si un patrón opcional no coincide, su grupo vale None: compruébalo antes de usarlo.'
  ],
  'A-17': [
    'Los logs repiten estructura: fecha, IP, nivel y código. findall localiza todas las coincidencias, pero con grupos te devuelve tuplas.',
    'Para revisar cada error, finditer es mejor que findall: puedes leer la fecha y la IP de una vez. Compila el patrón si repites la búsqueda.'
  ],
  'A-18': [
    'En un lote, cada archivo merece su propio try/except. Guarda el fallo y continúa; si no, un archivo corrupto puede frenar todos los demás.',
    'El informe de fallos necesita nombre, tipo de error y mensaje. Devuelve resultados y problemas juntos: así nadie pierde lo que se saltó.'
  ],
  'A-19': [
    'with open garantiza el cierre aunque algo falle. Usa modo r para leer, w para reemplazar y a para añadir; para texto, siempre encoding utf-8.',
    'Lee con for linea in f y quita solo el salto con rstrip. Al escribir en modo a, no te olvides del \n o todo acaba pegado.'
  ],
  'A-20': [
    'Vamos con el log completo: extrae los ERROR, acepta dos formatos de fecha y agrupa por día y código. Las líneas rotas van a una lista aparte.'
  ],
  'B-01': [
    'JSON es texto con forma: un objeto se convierte en diccionario y una lista en lista. Al leerlo, comprueba siempre qué tipo te ha llegado.',
    'json.loads convierte una cadena; json.load lee de un fichero ya abierto. La diferencia está solo en de dónde sale el texto.'
  ],
  'B-02': [
    'Guarda los JSON con indent y ensure_ascii=False. Así una persona puede leerlos y los acentos no viajan como escapes.',
    'Patrón seguro: with open, json.dump y cierre automático. Si escribes sin with, un error puede dejar el fichero a medias.'
  ],
  'B-03': [
    'No partas un CSV a mano. DictReader usa la cabecera como claves y te entrega cada fila como diccionario, sin depender de posiciones.',
    'Los valores llegan como cadenas, aunque parezcan números. Convierte al usarlos y recuerda que una coma dentro de un dato va entre comillas.'
  ],
  'B-04': [
    'DictWriter necesita saber qué columnas y en qué orden: eso es fieldnames. Si sobra una clave, avisa; mejor eso que un CSV corrupto.',
    'Declara las columnas, escribe la cabecera y luego una fila por llamada. Con newline vacío, el módulo csv gestiona bien los saltos.'
  ],
  'B-05': [
    'Los logs suelen ser texto plano: campos separados por un carácter y registros por líneas. Tú eliges el separador, pero usa el mismo al unir y partir.',
    'join convierte cada valor a texto y split deshace la unión. Si un campo puede contener el separador, tendrás que definir cómo escaparlo.'
  ],
  'B-06': [
    'Los datos externos llegan sucios. strip quita los extremos y splitlines parte sin arrastrar saltos; el filtro elimina lo que no tiene contenido.',
    'Cuidado con las líneas de solo espacios: no están vacías, pero tampoco aportan. Recorta primero y decide después qué conservar.'
  ],
  'B-07': [
    'La misma columna puede llegar con acentos, mayúsculas o espacios. Normalizarla a una forma fija hace que buscar sea comparar.',
    'NFKD separa la letra de su acento y combining marca los diacríticos. Filtra esos caracteres y tendrás una clave canónica.'
  ],
  'B-08': [
    'Para agrupar, usa un defaultdict(list): cada clave crea sola su lista. Así evitas comprobar y preparar el grupo a cada vuelta.',
    'Dentro del bucle, obtén el grupo y añade el elemento. Si puede faltar la clave, descártalo antes de acceder, no después.'
  ],
  'B-09': [
    'Antes de reducir a un total, decide qué haces con los campos no numéricos: saltar, contar como cero o fallar cambia el resultado.',
    'Filtra primero y reduce después. Si no queda ningún número, devuelve cero explícito para no dividir entre cero ni romper la media.'
  ],
  'B-10': [
    'Las facturas vienen con importes como texto, fechas mezcladas y filas que no son facturas. Devuelve las válidas, el total y los índices descartados.'
  ],
  'B-11': [
    'Una media puede esconder lo que pasa: un salario enorme la desplaza y ya no describe a nadie del grupo.',
    'La mediana ordena y busca el centro; statistics la trae hecha. Si hay un número par de valores, se promedian los dos centrales.',
    'Ninguna métrica cuenta sola: acompaña la media con el total, la mediana y la dispersión. Sin contexto, un número invita a conclusiones falsas.'
  ],
  'B-12': [
    'max y min dicen cuánto, pero index dice dónde. Cuando hay empates, decide si te quedas con el primero o con el último.',
    'Calcula el índice del máximo y usa ese mismo índice para recuperar valor y fila. Así no se desincronizan.'
  ],
  'B-13': [
    'Counter cuenta repeticiones sin que te molestes: cada valor se vuelve clave y su frecuencia, el valor. También tiene most_common.',
    'Counter funciona con cadenas y se puede sumar con otro Counter. Ojo: lo que cuenta son apariciones, no cantidades de negocio.'
  ],
  'B-14': [
    'Unir datos por clave es un hash join: indexa una tabla en un diccionario y busca desde la otra. Así evitas comparar listas enteras.',
    'Indexa una vez y consulta muchas veces. Si la clave no existe, decide si la descartas o la dejas con un valor por defecto.'
  ],
  'B-15': [
    'Distingue ausente de cero antes de calcular. None o una cadena vacía no son un precio de 0; son información que falta.',
    'La comprobación correcta es valor is None, no if not valor: esa última también descarta el cero, que sí puede ser válido.'
  ],
  'B-16': [
    'Un reporte es texto para personas: títulos, separadores y una suma final. Cada dato en su sitio vale más que una línea larguísima.',
    'Arma el reporte con listas de líneas y únelo al final. Así puedes añadir secciones y probar cada bloque por separado.'
  ],
  'B-17': [
    'Una tabla legible mantiene el mismo ancho en cada columna. El formato {valor:ancho} rellena con espacios, pero no recorta lo que sobra.',
    'Calcula el ancho con una primera pasada sobre los datos y escribe con una segunda. Fijarlo a ojo se rompe en cuanto cambia una fila.'
  ],
  'B-18': [
    'Lo raro también es un dato: un pico puede ser un error o la noticia que nadie vio venir. Detectarlo no significa descartarlo a ciegas.',
    'Compara con la mediana, no con la media: la mediana no se mueve con un valor extremo. Y define el umbral según el negocio, no por costumbre.'
  ],
  'B-19': [
    'Un pipeline encadena funciones: una limpia, otra agrupa, otra resume y otra presenta. Cada paso se prueba y se cambia por separado.',
    'Mantén la salida de cada paso con la misma forma. Si cada función devuelve lo que espera la siguiente, el flujo queda fácil de seguir.'
  ],
  'B-20': [
    'El informe semanal necesita todo junto: limpia los importes, agrupa por región, detecta anomalías y deja claro cuántos registros descartaste.'
  ],
  'C-01': [
    'Python ya trae una biblioteca estándar enorme. Si un import falla, comprueba primero que estás en el entorno correcto y que el paquete está instalado.',
    'Hay dos estilos: import modulo conserva el prefijo; from modulo import función la deja suelta. Elige uno y sé constante.',
    'Antes de construir a mano, pregunta por un paquete probado. requests, httpx, FastAPI, pandas y playwright cubren mucho, pero vigila su mantenimiento.'
  ],
  'C-02': [
    'Un módulo propio es un archivo .py que se puede importar. En la academia lo simulas con ModuleType y lo registras en sys.modules.',
    'Crea el módulo, asígnale sus funciones, regístralo y solo entonces impórtalo. Si falta el registro, el import no lo encontrará.'
  ],
  'C-03': [
    'Una dependencia sin versión fijada puede romper el proyecto al instalarse en otro sitio. requirements.txt vuelve tu entorno reproducible.',
    'Para mantenerlo al día, puedes escanear los imports del código. Ojo: un import puede traer un módulo estándar o uno externo, y eso cambia la versión.'
  ],
  'C-04': [
    'Un entorno virtual es un Python propio dentro de una carpeta. Un entorno por proyecto evita que dos proyectos peleen por versiones distintas.',
    'Crea, activa y solo después instala. Si instalas antes de activar, el paquete acaba en el Python del sistema y el aislamiento no existe.'
  ],
  'C-05': [
    'Cuando un archivo crece demasiado, parte por responsabilidades: datos, lógica y presentación. Cada módulo debería explicarse con una sola frase.',
    'Las capas se llaman en un solo sentido. Si la vista llama a la lógica y la lógica a los datos, el flujo queda fácil de probar.'
  ],
  'C-06': [
    'Una URL es una estructura, no una frase pegada. urlencode escapa espacios y signos, y quote protege un valor suelto.',
    'Dale el diccionario a urlencode y deja que él monte la query. Una barra o un ampersand mal colocados cambian por completo lo que pide el servidor.'
  ],
  'C-07': [
    'Primero mira el código HTTP y luego parsea. Si conviertes un error 500 en JSON, escondes el mensaje que explica el fallo.',
    'Devuelve siempre la misma forma, por ejemplo ok, datos y error. Quien llama decide qué hacer; tú solo informas de lo ocurrido.'
  ],
  'C-08': [
    'Los fallos de red son parte del juego. Captura los previstos y guarda el motivo; tragarte la excepción deja el programa imposible de depurar.',
    'Crea excepciones propias para lo que esperas y captura solo esas. Un except demasiado amplio también puede esconder errores de programación.'
  ],
  'C-09': [
    'No todo fallo merece un reintento: un 400 seguirá siendo malo y un 404 seguirá faltando. Guarda la espera para 500, 502, 503 y 504.',
    'Reintenta con límite y espera creciente. Si no pones tope, el programa se queda enganchado y hasta amplifica la sobrecarga del servidor.'
  ],
  'C-10': [
    'El cliente debe aguantar una caída breve sin insistir eternamente. Cada reintento espera más; si todo falla, avisa con claridad y devuelve el error.'
  ],
  'C-11': [
    'Las dobles barras cambian el endpoint: unos servidores las aceptan y otros no. Normaliza la base y la ruta antes de unirlas.',
    'Quita la barra final a la base y la inicial a la ruta, y únelas con una sola. Hazlo por partes: el resultado será el mismo siempre.'
  ],
  'C-12': [
    'En una URL, los espacios y los signos tienen que ir escapados. quote_plus sirve para parámetros; un espacio puede aparecer como + o como %20.',
    'Codificar y decodificar deben ser operaciones inversas. Si al volver no recuperas el texto original, hay un error de codificación por algún lado.'
  ],
  'C-13': [
    'Las cabeceras viajan con cada petición, y el token vive en Authorization. Trátalo como un secreto: nunca debe aparecer en un log ni en un error.',
    'Construye las cabeceras en una función pura: recibe el token y devuelve el diccionario. Así puedes comprobarla sin hacer ninguna petición.'
  ],
  'C-14': [
    'Las APIs paginan porque los millones de registros no caben de una vez. Además del límite, necesitas saber cuándo queda otra página.',
    'Calcula los parámetros en una función aparte. La regla para pedir la siguiente página va después, no mezclada con el cálculo.'
  ],
  'C-15': [
    'Una caché evita repetir la misma petición, pero un dato caducado es un dato malo. La clave es la petición y cada entrada necesita una expiración.',
    'Guarda cuándo se creó cada valor y compáralo con el reloj al servirlo. Si venció, devuélvelo como ausente para que se vuelva a pedir.'
  ],
  'C-16': [
    'Cuando cambian los datos, invalida su entrada. Si no, la caché seguirá mintiendo con una versión antigua.',
    'Invalida por clave exacta o por prefijo cuando el cambio afecta a una familia. Y vaciar todo es un parche, no una estrategia.'
  ],
  'C-17': [
    'Tu lógica no debería conocer las claves crudas de la API. Una capa de traducción devuelve tu modelo y evita que un cambio externo te rompa todo.',
    'Traduce en una función pura y decide qué hacer si falta un campo: devolver None, un valor por defecto o un error explícito.'
  ],
  'C-18': [
    'Las APIs tienen límites por minuto. Si los pasas, llega un 429 y tu programa se queda sin datos.',
    'Cuenta las peticiones antes de cada llamada y espera al llegar al límite. Reinicia la ventana cuando termine el periodo.'
  ],
  'C-19': [
    'El backoff exponencial deja respirar al servidor: 1, 2, 4, 8 segundos. El jitter añade algo de azar para que varios clientes no caigan a la vez.',
    'Calcula la espera en una función pura a partir del intento. Añade un tope: esperar minutos tampoco es una estrategia de recuperación.'
  ],
  'C-20': [
    'El cliente final debe combinar caché, reintentos con espera y un registro claro. Si todo falla, que el informe diga qué se intentó y por qué.'
  ],
  'D-01': [
    'Un módulo es un archivo .py con una responsabilidad y una API pública. Para los nombres de archivo, la convención es snake_case, sin espacios.',
    'Importar no copia el archivo: enlaza un nombre. Con el prefijo queda claro de dónde viene la función; sin él, el código es más corto.'
  ],
  'D-02': [
    'La API pública son los nombres que otros pueden usar. El guion bajo marca lo interno: no lo prohíbe, pero avisa de que puede cambiar.',
    'Las funciones públicas pueden apoyarse en auxiliares privados. Así el módulo tiene una fachada clara y puedes refactorizar debajo sin romper a nadie.'
  ],
  'D-03': [
    'Cuando un archivo se queda corto, agrupa módulos en un paquete. La carpeta necesita __init__.py para que Python la trate como importable.',
    'El __init__.py puede estar vacío o reexportar la API. Desde fuera, el import conserva el prefijo del módulo para que no haya nombres ambiguos.'
  ],
  'D-04': [
    'Los imports absolutos parten de la raíz; los que empiezan por punto se calculan desde el paquete actual. Cada punto inicial sube un nivel.',
    'Los absolutos son más claros y no dependen del punto de partida. Los que empiezan por punto tienen sentido entre módulos de la misma familia.'
  ],
  'D-05': [
    '__name__ cambia según el contexto: vale el nombre del módulo al importarlo y __main__ al ejecutarlo. Ese detalle permite un punto de entrada limpio.',
    'Las funciones van fuera del bloque if __name__ == "__main__". Así puedes importarlas sin que el programa arranque por sorpresa.'
  ],
  'D-06': [
    'Los argumentos llegan en una lista: argv[0] es el script y el resto son tus opciones. Comprueba la longitud antes de leer la primera.',
    'Separa leer argumentos del trabajo real. Así puedes probar el núcleo con una lista y sin depender de la terminal.'
  ],
  'D-07': [
    'Una opción con valor puede venir pegada o separada por un espacio. Un buen parser acepta las dos formas.',
    'Parte por el primer signo igual, nunca por todos: el valor puede contener otro =. Si la opción no lleva valor, se guarda como True.'
  ],
  'D-08': [
    'argparse ya trae tipos, valores por defecto, ayuda y validación. Declaras las opciones y luego parseas; no hace falta montar un parser a mano.',
    'required=True hace obligatorio un argumento y type=int convierte el valor. Revisa también default, porque ahí se decide qué pasa si no lo pasan.'
  ],
  'D-09': [
    'Cuando hay varias acciones, los subcomandos ordenan el CLI. Cada uno recibe sus propias opciones y el nombre elegido queda guardado.',
    'Crea el grupo con add_subparsers y marca required=True si no quieres que el programa acepte una llamada sin acción.'
  ],
  'D-10': [
    'Valida antes de escribir: sin cliente o con un importe imposible, devuelve el error y no dejes facturas a medias. Solo entonces crea el fichero.'
  ],
  'D-11': [
    'El código de salida es el veredicto del sistema: 0 significa éxito y cualquier otro valor, error. Lo importante es que los códigos sean coherentes.',
    'Para scripts, sys.exit es la forma portable de terminar. Aquí lo simulas devolviendo el código en el resultado, sin cerrar el programa.'
  ],
  'D-12': [
    'stdout es el resultado; stderr, los avisos. Si vas a redirigir la salida a un fichero, los errores no deben ensuciar los datos.',
    'Entrega dos canales separados y deja claro cuál es cuál. Así puedes guardar el resultado limpio y ver los avisos cuando algo va mal.'
  ],
  'D-13': [
    'input() siempre devuelve texto, aunque la persona escriba un número. Convierte y valida antes de usar el valor.',
    'Lee de una fuente, comprueba lo leído y usa su propio try para la conversión. Así un dato malo no tumba todo el programa.',
    'Varias preguntas no son una lista de if: son una máquina de estados. Cada estado acepta ciertas entradas y el bucle cambia al siguiente.'
  ],
  'D-14': [
    'Un buen error dice qué hacer, no solo qué pasó. Revisa la ruta, corrige el formato y vuelve a intentarlo: eso sí es un mensaje útil.',
    'Un validador acumula los problemas y los devuelve juntos. Pedir tres intentos para descubrir tres fallos convierte la experiencia en un castigo.'
  ],
  'D-15': [
    'Encadena funciones pequeñas, cada una con una sola tarea. El beneficio real es que puedes probar cada paso y localizar el fallo enseguida.',
    'Mantén la misma forma de datos entre pasos. Si cada función devuelve un diccionario con las claves esperadas, sustituir un paso no rompe los demás.'
  ],
  'D-16': [
    'Los valores que cambian entre entornos van en configuración, no clavados dentro de la lógica. Así el comportamiento por defecto vive en un solo sitio.',
    'Usa get con un valor de respaldo y construye una copia al final. No mutes el diccionario recibido: si lo cambias, el efecto se fuga.'
  ],
  'D-17': [
    'Un log es una cronología con marcas de tiempo, nivel y mensaje. Si solo guardas prints, cuando falle no sabrás por dónde mirar.',
    'Cada línea del log necesita un formato constante. Añade la marca al principio y un nivel claro: así las líneas se pueden ordenar y comparar.'
  ],
  'D-18': [
    'Lo que se puede probar separa el qué del cómo. Si una función depende de la hora, la red o el disco, recibe ese valor ya calculado.',
    'Una función pura da el mismo resultado con los mismos datos y no toca nada fuera. Las que dependen del entorno reciben sus valores como argumentos.',
    'Un assert comprueba una sola cosa y lleva su propio mensaje. En producción usa if y raise: con la opción -O, Python elimina los asserts.',
    'El traceback se lee de abajo arriba. La última línea dice el tipo de error y el dato culpable; las de arriba muestran el camino hasta allí.'
  ],
  'D-19': [
    'Una docstring útil explica qué hace la función, qué recibe y qué devuelve. No repitas el nombre: help() ya lo muestra.',
    'Un ejemplo ejecutable dentro de la docstring detecta documentación caducada. Si el ejemplo falla, el doctest lo delata al momento.'
  ],
  'D-20': [
    'Proyecto final: valida argumentos, procesa la entrada, registra cada paso y escribe el informe. Si la entrada falla, avisa y no dejes ficheros.'
  ]
};
