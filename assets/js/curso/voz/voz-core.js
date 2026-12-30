/**
 * Diálogos de Lumen para los niveles del Tronco Común (core-06 a core-20).
 * Una línea por paso, en el mismo orden que lesson[].
 * @module curso/voz/voz-core
 */

export const VOZ_CORE = {
  'core-06': [
    'Escribe una vez lo que repites y reutilízalo después. Así el código no crece por culpa de tus repeticiones.',
    'La forma es siempre la misma: def, un nombre, paréntesis y dos puntos. Solo prepara la función; aún no hace nada.',
    'Los paréntesis son la chispa: al escribirlos, la función se ejecuta. Sin ellos, Python solo señala que existe.',
    'Python avanza de arriba abajo. Antes de invocar una función, tiene que haber encontrado su definición.',
    'Mira cómo el programa principal va encadenando piezas: bienvenida, instrucciones y acción. Cada bloque hace una cosa.'
  ],
  'core-07': [
    'Una función puede recibir datos al llamarla. Así el mismo bloque sirve para saludar a personas distintas.',
    'Cada valor entra por su puerta, en orden. Si sobra o falta alguno, Python te avisará con un TypeError.',
    'return convierte el cálculo en un resultado utilizable. Sin él, puedes ver el resultado, pero no guardarlo ni reutilizarlo.',
    'Ojo: en cuanto encuentra un return, se detiene. Lo que haya debajo no llega a ejecutarse.',
    'Dentro de una función nacen variables propias. Si necesitas sacar su valor, devuélvelo; fuera no existe.'
  ],
  'core-08': [
    'Una lista agrupa muchos datos en orden. Es la diferencia entre cien variables y una sola variable bien organizada.',
    'Cada elemento tiene una posición, y la primera es la cero. El negativo te abre la puerta al último.',
    'Una lista se puede cambiar sin rehacerla: sustituye, añade al final o extrae el último elemento.',
    'len() te dice cuántos elementos hay. Recuerda: si hay tres, los índices válidos son 0, 1 y 2.',
    'Python permite mezclar textos, números y booleanos en la misma lista. Aun así, mantener tipos parecidos te ahorra sorpresas.'
  ],
  'core-09': [
    'El for se encarga de repetir por ti. Cada vuelta toma el siguiente elemento, sin que tengas que contarlo.',
    'Para sumar una lista, guarda un total y ve acumulando valores. Al final, ese total es tu respuesta.',
    'Cuidado: cambiar la variable del for no cambia la lista. Para editarla de verdad, necesitas trabajar por índice.',
    'Si solo quieres saber si algo está dentro, in te lo dice en una línea. Y con not in, compruebas lo contrario.',
    'También puedes empezar con una lista vacía y llenarla durante el bucle. Así seleccionas o transformas lo que te interese.'
  ],
  'core-10': [
    'Cuando importan los nombres más que las posiciones, un diccionario se lee mucho mejor. Cada dato lleva su etiqueta.',
    'Las llaves son la dirección de cada dato. Con ella puedes leer, cambiar o añadir información sin buscar a mano.',
    'Al recorrerlo directamente obtendrás las llaves. Cuando también necesites los valores, items() te los trae juntos.',
    'Antes de leer una llave, comprueba con in si existe. Así evitas un KeyError y decides con calma.',
    'Así se guardan los datos de una aplicación real: una lista de objetos, cada uno con sus campos bien nombrados.'
  ],
  'core-11': [
    'Un texto se puede leer por posiciones como una lista. Ojo: sus caracteres son inmutables, no puedes cambiarlos en el sitio.',
    'El slicing recorta un fragmento. El inicio entra en el trozo; el final se queda fuera, y ese detalle importa.',
    'Las f-strings meten variables y cálculos dentro del texto sin tanto pegado. Mira cómo queda el mensaje al final.',
    'Los strings llevan herramientas incorporadas: limpian espacios, cambian mayúsculas o sustituyen una parte por otra.',
    'split() convierte un texto en lista y join() hace el camino de vuelta. Separar y reunir también es programar.'
  ],
  'core-12': [
    'Una tupla es una lista con candado: puedes leerla, pero no cambiarla sin querer. Ideal para datos fijos.',
    'Un set no guarda repetidos y, además, no depende del orden. Útil para comparar grupos sin preocuparte por los índices.',
    'Con dos grupos puedes quedarte con todo, con lo común o con lo exclusivo de uno. Son preguntas de conjuntos.',
    'Lista, tupla, set y diccionario no compiten: cada uno encaja con una necesidad distinta. Elige por lo que vas a hacer.',
    'Convertir entre colecciones es fácil. Antes de hacerlo, decide si quieres proteger datos, quitar duplicados o volver a una lista.'
  ],
  'core-13': [
    'El código puede estar bien y aun así caerse: el usuario escribirá algo que no esperabas. Prepárate para eso.',
    'try pone a salvo la parte peligrosa y except decide qué hacer si algo falla. Así el programa no se apaga de golpe.',
    'No todo fallo es igual. Separar ValueError de ZeroDivisionError te permite explicar mejor qué ha salido mal.',
    'finally es la parte que siempre se ejecuta: sirve para cerrar, limpiar o despedirte, haya éxito o error.',
    'Une la validación con un bucle y el programa insistirá hasta recibir una respuesta válida. Eso sí es hablar con la persona.'
  ],
  'core-14': [
    'Crear cien personajes con diccionarios sería una locura. Una clase define su forma una vez y reutiliza ese molde.',
    'El nombre de la clase va en mayúscula, y cada instancia es una pieza distinta creada con el mismo molde.',
    'El constructor se activa al crear cada objeto. Ahí le das sus valores propios y evitas que todos nazcan iguales.',
    'Piensa en self como el objeto que está mirando la función ahora mismo. Guardar con self deja el dato en esa pieza.',
    'Cada objeto tiene su propia memoria. Toca uno y el otro ni se entera; por eso el constructor importaba.'
  ],
  'core-15': [
    'Una clase también puede tener acciones. Sus métodos usan los datos del propio objeto para hacer su trabajo.',
    'Aquí el método no solo informa: cambia la vida del jefe. Mira cómo reacciona después de cada golpe.',
    'Los métodos pueden devolver un dato calculado, como una respuesta o una descripción lista para usar.',
    'No lo pases al llamar al método: Python lo coloca por ti. Por eso self siempre va el primero en la definición.',
    'Lo que ya hacías con append() o upper() también era POO. Todo objeto de Python puede guardar datos y responder con métodos.'
  ],
  'core-16': [
    'La herencia reúne lo común en un solo lugar. Así no repetirás el mismo código ni lo corregiras en tres sitios.',
    'Al indicar la clase padre entre paréntesis, la hija recibe sus atributos y métodos. Solo añade lo que la diferencia.',
    'Si una hija repite el nombre de un método, gana la versión de la hija. Cada personaje puede sonar a su manera.',
    'super() llama al constructor del padre desde la hija. Así conservas lo común y añades lo particular sin duplicarlo.',
    'Corriges un fallo en la clase padre y todos sus tipos lo heredan. Esa es la ventaja que se nota al crecer.'
  ],
  'core-17': [
    'Miles de problemas ya tienen solución guardada en módulos. Antes de programar desde cero, mira qué herramientas te ofrecen.',
    'Con import cargas un módulo entero y lo usas con su nombre delante. Así accedes a sus funciones sin copiarlas.',
    'Si solo necesitas una función, importa solo esa. Menos nombres delante y el código queda más limpio.',
    'Un apodo corto te ahorra teclear. Luego usa ese nombre para llamar a las funciones del módulo.',
    'Cuando tu proyecto crece, separa las funciones en archivos. Importar tus propios módulos conecta esas piezas sin pegarlas.'
  ],
  'core-18': [
    'Las variables viven en memoria y desaparecen al cerrar el programa. Para conservar un dato, necesita un archivo.',
    'El modo w crea o vacía el archivo. Usa with para cerrarlo solo y recuerda: escribir en w borra lo anterior.',
    'En modo r recuperas el contenido, entero o línea a línea. Si el archivo no existe, habrá que preverlo.',
    'Cada modo tiene una intención: r lee, w reemplaza, a añade y x se niega a pisar. Elige antes de abrir.',
    'Un archivo puede faltar o estar bloqueado. Protege la lectura con try/except para que tu programa siga vivo.'
  ],
  'core-19': [
    'Un algoritmo es una receta de pasos ordenados. La habilidad clave no es memorizar comandos, sino descomponer bien el problema.',
    'La búsqueda más simple va elemento por elemento. Funciona, aunque con listas enormes se vuelve lenta.',
    'La burbuja compara vecinos e intercambia los que están desordenados. Repite hasta que la lista queda ordenada.',
    'Una función recursiva se llama a sí misma. El caso base es imprescindible: sin él, nunca deja de repetir.',
    'Antes de programar, piensa entrada, salida, pasos y casos límite. Luego ya será más fácil traducirlo a código.'
  ],
  'core-20': [
    'Ya has recorrido un camino largo. Ahora toca demostrar lo que sabes sin ayuda, pero sin prisa: lee bien cada pregunta.',
    'Repasa lo que has construido: funciones, colecciones, clases, ficheros y algoritmos. Todo ese conocimiento entra en juego ahora.',
    'No hace falta ejecutar nada. Lee de arriba abajo y simula cada variable como si tuvieras el papel y el bolígrafo delante.',
    'Python puede llevarte a videojuegos, web o datos. Elige una ruta y empieza a construir algo que te pertenezca.',
    'No estás adivinando: estás razonando. Respira, confía en lo aprendido y sal a por lo que sigue.'
  ]
};
