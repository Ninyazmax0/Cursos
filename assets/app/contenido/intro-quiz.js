// Preguntas de Logica reescritas: antes la respuesta correcta solia ser la mas larga.
const q = (pregunta, respuesta, ...otras) => ({ pregunta, respuesta, opciones: [respuesta, ...otras] });

export default [
  [
    q('¿Qué es un algoritmo?', 'Pasos ordenados para resolver algo', 'Un aparato que guarda los datos', 'El nombre de un lenguaje moderno', 'La pantalla donde se ve el programa'),
    q('Una computadora sigue instrucciones...', 'Tal como se le dan, sin adivinar', 'Entendiendo lo que quisiste decir', 'En el orden que le convenga más', 'Solo si le parecen razonables'),
    q('Para hacer té: servir, calentar agua, poner té. ¿Cuál va primero?', 'Calentar agua', 'Poner té', 'Servir', 'Da igual')
  ],
  [
    q('¿Qué hace una condición SI...?', 'Elige un camino según una pregunta', 'Repite un bloque muchas veces', 'Guarda un valor para después', 'Termina el programa siempre'),
    q('SI llueve ENTONCES paraguas SINO gorra. No llueve. ¿Qué llevas?', 'La gorra', 'El paraguas', 'Las dos cosas', 'Ninguna'),
    q('¿En qué orden se ejecutan las líneas de un programa sencillo?', 'De arriba hacia abajo', 'De abajo hacia arriba', 'Todas al mismo tiempo', 'En orden alfabético')
  ],
  [
    q('Una variable sirve para...', 'Guardar un dato con un nombre', 'Dibujar ventanas en la pantalla', 'Apagar el programa sin errores', 'Conectar dos computadoras'),
    q('edad = 15 y después edad = 16. ¿Cuánto vale edad?', '16', '15', '31', '1516'),
    q('¿Cuál de estos es un texto?', '"42"', '42', 'True', '4.2')
  ],
  [
    q('¿Cuánto es 7 % 2 (el resto)?', '1', '3', '3.5', '0'),
    q('¿Qué se calcula primero en 2 + 3 * 4?', 'La multiplicación', 'La suma', 'Lo de la izquierda', 'Se hacen a la vez'),
    q('¿Qué pregunta el operador ==?', 'Si dos valores son iguales', 'Cuál de los dos es mayor', 'Cómo guardar el valor', 'Si el valor está vacío')
  ],
  [
    q('(edad >= 18) Y (tiene_entrada). Edad 20, sin entrada. ¿Pasa?', 'No', 'Sí', 'Solo a veces', 'Da un error'),
    q('Con O, ¿cuándo el resultado es verdadero?', 'Si al menos una parte lo es', 'Solo si las dos partes lo son', 'Solo si ninguna parte lo es', 'Si la primera parte es falsa'),
    q('"Mayor o igual a 10" se escribe...', 'n >= 10', 'n > 10', 'n <= 10', 'n == 10')
  ],
  [
    q('¿Para qué sirve un bucle?', 'Para repetir instrucciones', 'Para elegir entre dos caminos', 'Para nombrar un dato nuevo', 'Para detener la computadora'),
    q('Un MIENTRAS cuya condición nunca cambia...', 'No termina nunca', 'Se ejecuta una vez', 'No se ejecuta nunca', 'Se arregla solo'),
    q('PARA i DESDE 1 HASTA 3 imprime i. ¿Qué sale?', '1 2 3', '0 1 2', '1 2', '3 3 3')
  ],
  [
    q('¿Por qué dividir un programa en funciones?', 'Para reutilizar y entender partes', 'Para que ocupe más líneas de texto', 'Porque sin ellas no puede arrancar', 'Para esconder los errores que tenga'),
    q('¿Qué hace RETORNAR dentro de una función?', 'Entrega un resultado y sale', 'Muestra un texto en pantalla', 'Vuelve a empezar la función', 'Borra las variables globales'),
    q('doble(n) devuelve n * 2. ¿Cuánto es doble(doble(3))?', '12', '6', '9', '33')
  ],
  [
    q('En casi todos los lenguajes, el primer elemento de una lista está en la posición...', '0', '1', '-1', 'primero'),
    q('frutas = [pera, uva, kiwi]. ¿Qué hay en frutas[2]?', 'kiwi', 'uva', 'pera', 'nada'),
    q('¿Cuál es la última posición de una lista de 5 elementos?', '4', '5', '6', '0')
  ],
  [
    q('Antes de escribir código para un problema, conviene...', 'Entender qué entra y qué sale', 'Elegir los colores de la pantalla', 'Escribir lo primero que se ocurra', 'Buscar el lenguaje más nuevo'),
    q('Tu programa funciona con datos normales. ¿Qué más pruebas?', 'Vacíos, bordes y datos raros', 'Los mismos datos otra vez', 'Nada más, ya está terminado', 'Solo números muy grandes'),
    q('Si no puedes explicar un paso de tu solución...', 'Aún no la entiendes del todo', 'Está bien si el resultado sale', 'Es señal de que es avanzada', 'Conviene dejarla como está')
  ]
];
