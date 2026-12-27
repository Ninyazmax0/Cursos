// Extraido de intro_course.html
export default {
 "niveles": [
  {
   "title": "Lógica de Programación: El Inicio",
   "lesson": [
    {
     "title": "¿Qué es un Algoritmo?",
     "dialogo": "<p>Un <strong>algoritmo</strong> es simplemente una serie de pasos lógicos y precisos para resolver un problema. Piensa en una receta de cocina: lleva instrucciones exactas. Si alteras el orden y cocinas el huevo antes de romperlo... ¡Desastre!</p>"
    },
    {
     "title": "Pseudocódigo y Lenguajes",
     "dialogo": "<p>El <strong>pseudocódigo</strong> es como estructuramos en lenguaje humano nuestras ideas antes de programar en un lenguaje formal (como Python, JavaScript o Ruby).</p><p>A lo largo de este curso de inducción, usaremos una sintaxis amigable para que te acostumbres al flujo y control de la información.</p>"
    },
    {
     "title": "Pensamiento Lógico Computacional",
     "dialogo": "<p>A las computadoras no se les asume nada. Si les dices 'camina 5 pasos', no saben si detenerse en una pared a menos que se los detalles con anticipación. Ese nivel de atención al detalle es la Lógica Computacional.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es un algoritmo?",
     "options": [
      "Un tipo de computadora",
      "Una serie de pasos lógicos para resolver algo",
      "Un error del sistema",
      "Un lenguaje antiguo"
     ],
     "answer": "Una serie de pasos lógicos para resolver algo"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es el pseudocódigo?",
     "options": [
      "Un código malicioso",
      "Un lenguaje de máquina solo de 0s y 1s",
      "Nuestra manera humana de estructurar pasos lógicos antes de programar",
      "Un error"
     ],
     "answer": "Nuestra manera humana de estructurar pasos lógicos antes de programar"
    },
    {
     "type": "multiple-choice",
     "question": "¿Las computadoras tienen sentido común?",
     "options": [
      "Sí, son muy inteligentes",
      "No, hacen exactamente y literalmente lo que les programas",
      "A veces, si tienen IA",
      "Sí, pero se equivocan a menudo"
     ],
     "answer": "No, hacen exactamente y literalmente lo que les programas"
    }
   ]
  },
  {
   "title": "Flujo y Toma de Decisiones",
   "lesson": [
    {
     "title": "El Concepto del Condicional (Si / Entonces)",
     "dialogo": "<p>La magia de todo software está estructurada en decisiones lógicas, conocidas como <strong>if / else</strong>. Todo es 'SI pasa esto, HAZ esto. SINO, HAZ lo otro'. Es la bifurcación de realidades en nuestras recetas algorítmicas.</p>"
    },
    {
     "title": "El Concepto de Repetición (Bucles)",
     "dialogo": "<p>Otra gran ventaja de la lógica robótica es automatizar lo tedioso. Con los <strong>Bucles (Loops)</strong>, instruimos al algoritmo a repetir la misma acción o decisión miles de veces de forma constante hasta que se cumpla algún freno lógico.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Para qué sirve un Condicional en Lógica?",
     "options": [
      "Para repetir código",
      "Para tomar decisiones bifurcando caminos (Si/Sino)",
      "Para guardar información",
      "Para borrar archivos"
     ],
     "answer": "Para tomar decisiones bifurcando caminos (Si/Sino)"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué estructura usamos para repetir algo tedioso?",
     "options": [
      "Un bucle (Loop)",
      "Una variable",
      "Un if",
      "Un texto"
     ],
     "answer": "Un bucle (Loop)"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué elemento es fundamental evitar en un bucle lógico?",
     "options": [
      "Usar variables",
      "Saltarse turnos",
      "Crear ciclos infinitos sin condición de salida",
      "Imprimir resultados cortos"
     ],
     "answer": "Crear ciclos infinitos sin condición de salida"
    }
   ]
  },
  {
   "title": "Variables y Datos",
   "lesson": [
    {
     "title": "¿Qué es una Variable?",
     "dialogo": "<p>Una <strong>variable</strong> es un espacio en memoria donde almacenamos información. Piensa en ella como una caja con una etiqueta: la etiqueta es el nombre de la variable, y lo que está dentro es su valor.</p><p>Por ejemplo: si guardamos <strong>nombre = 'Ana'</strong>, la caja se llama 'nombre' y contiene el texto 'Ana'.</p>"
    },
    {
     "title": "Tipos de Datos",
     "dialogo": "<p>Los datos pueden ser de diferentes tipos:</p><ul><li><strong>Texto (String):</strong> 'Hola mundo', 'Ana', '123 Main St'</li><li><strong>Número entero (Integer):</strong> 5, 100, -7</li><li><strong>Número decimal (Float):</strong> 3.14, 0.5, -2.7</li><li><strong>Booleano:</strong> True o False (Verdadero o Falso)</li></ul><p>Es crucial conocer el tipo de dato porque no puedes sumar texto con números, por ejemplo.</p>"
    },
    {
     "title": "Asignación y Cambio de Valores",
     "dialogo": "<p>Cuando creamos una variable, le <strong>asignamos</strong> un valor. Pero las variables pueden cambiar: si teníamos <strong>edad = 15</strong> y luego hacemos <strong>edad = 16</strong>, el valor anterior se pierde y se reemplaza por el nuevo.</p><p>Esto es fundamental para que los programas puedan 'recordar' y 'actualizar' información mientras se ejecutan.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es una variable?",
     "options": [
      "Un error en el código",
      "Un espacio en memoria con un nombre para guardar datos",
      "Un tipo de computadora",
      "Un lenguaje de programación"
     ],
     "answer": "Un espacio en memoria con un nombre para guardar datos"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál de estos es un tipo de dato entero?",
     "options": [
      "'Hola'",
      "3.14",
      "True",
      "42"
     ],
     "answer": "42"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué pasa cuando reasignas una variable?",
     "options": [
      "Se crea una segunda variable",
      "El valor anterior se reemplaza por el nuevo",
      "El programa se detiene",
      "Nada, las variables no cambian"
     ],
     "answer": "El valor anterior se reemplaza por el nuevo"
    }
   ]
  },
  {
   "title": "Operadores y Expresiones",
   "lesson": [
    {
     "title": "Operadores Aritméticos",
     "dialogo": "<p>Los <strong>operadores aritméticos</strong> nos permiten hacer cálculos:</p><ul><li><strong>+</strong> Suma: 5 + 3 = 8</li><li><strong>-</strong> Resta: 10 - 4 = 6</li><li><strong>*</strong> Multiplicación: 3 * 7 = 21</li><li><strong>/</strong> División: 15 / 3 = 5</li></ul><p>Estos operadores trabajan con números y siguen las reglas matemáticas de precedencia (multiplicación antes que suma).</p>"
    },
    {
     "title": "Operadores de Comparación",
     "dialogo": "<p>Para tomar decisiones, necesitamos comparar valores:</p><ul><li><strong>==</strong> Igual a: 5 == 5 es True</li><li><strong>!=</strong> Distinto de: 5 != 3 es True</li><li><strong>&gt;</strong> Mayor que: 10 &gt; 7 es True</li><li><strong>&lt;</strong> Menor que: 3 &lt; 8 es True</li><li><strong>&gt;=</strong> Mayor o igual que</li><li><strong>&lt;=</strong> Menor o igual que</li></ul><p>El resultado de una comparación siempre es un booleano: True o False.</p>"
    },
    {
     "title": "Operadores Lógicos (AND, OR, NOT)",
     "dialogo": "<p>Cuando necesitamos combinar múltiples condiciones, usamos operadores lógicos:</p><ul><li><strong>AND:</strong> Ambas condiciones deben ser verdaderas. 'Tengo llave Y la puerta está cerrada' = puedo abrir.</li><li><strong>OR:</strong> Al menos una condición debe ser verdadera. 'Tengo tarjeta O tengo efectivo' = puedo pagar.</li><li><strong>NOT:</strong> Invierte el valor. 'NO está lloviendo' = puedo salir.</li></ul>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Cuánto es 5 + 3 * 2?",
     "options": [
      "16",
      "11",
      "13",
      "10"
     ],
     "answer": "11"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué resultado da: 10 != 10?",
     "options": [
      "True",
      "False",
      "Error",
      "10"
     ],
     "answer": "False"
    },
    {
     "type": "multiple-choice",
     "question": "¿Si A=True y B=False, qué da A AND B?",
     "options": [
      "True",
      "False",
      "Error",
      "Depende"
     ],
     "answer": "False"
    }
   ]
  },
  {
   "title": "Condicionales en Profundidad",
   "lesson": [
    {
     "title": "La Estructura IF",
     "dialogo": "<p>El <strong>IF</strong> (SI) es la base de toda decisión en un programa. Su lógica es: 'SI esta condición es verdadera, EJECUTA este bloque de instrucciones'.</p><p>Sin IF, los programas serían lineales: harían siempre lo mismo sin importar las circunstancias. Con IF, pueden adaptarse a diferentes situaciones.</p>"
    },
    {
     "title": "ELSE y ELIF (Sino y Sino Si)",
     "dialogo": "<p>Cuando la condición del IF no se cumple, podemos usar:</p><ul><li><strong>ELSE:</strong> 'Si no se cumplió lo anterior, haz esto otro' (es el plan B por defecto)</li><li><strong>ELIF:</strong> 'Si no se cumplió lo anterior, PERO se cumple esta otra condición, haz esto'</li></ul><p>Puedes tener múltiples ELIF pero solo un ELSE al final de cada estructura.</p>"
    },
    {
     "title": "Anidar Condiciones",
     "dialogo": "<p>A veces necesitamos tomar decisiones DENTRO de otras decisiones. Esto se llama <strong>anidar condicionales</strong>:</p><p>SI tengo dinero > 100, ENTONCES SI quiero pizza, comprar pizza. SINO, comprar hamburguesa. SINO, comer en casa.</p><p>Cuidado con anidar demasiado: más de 3 niveles de anidación hace el código difícil de leer.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué pasa si la condición del IF es falsa y no hay ELSE?",
     "options": [
      "El programa se detiene",
      "Se ejecuta el siguiente código después del IF",
      "Da error",
      "Se repite el IF"
     ],
     "answer": "Se ejecuta el siguiente código después del IF"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántos ELSE puede tener una estructura IF?",
     "options": [
      "Ninguno",
      "Uno solo",
      "Ilimitados",
      "Dos"
     ],
     "answer": "Uno solo"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es anidar condicionales?",
     "options": [
      "Usar muchos operadores",
      "Poner un IF dentro de otro IF",
      "Eliminar condicionales",
      "Un error de lógica"
     ],
     "answer": "Poner un IF dentro de otro IF"
    }
   ]
  },
  {
   "title": "Bucles y Repetición",
   "lesson": [
    {
     "title": "El Bucle WHILE (Mientras)",
     "dialogo": "<p>El <strong>WHILE</strong> (MIENTRAS) repite un bloque de instrucciones MIENTRAS su condición sea verdadera.</p><p>Ejemplo: MIENTRAS haya café en la taza, sigue tomando. Cuando la taza esté vacía (condición falsa), para.</p><p>Peligro: Si la condición nunca se vuelve falsa, tendrás un <strong>bucle infinito</strong> que colgará tu programa.</p>"
    },
    {
     "title": "El Bucle FOR (Para cada)",
     "dialogo": "<p>El <strong>FOR</strong> (PARA CADA) repite un bloque de instrucciones un número determinado de veces o para cada elemento en una colección.</p><p>Ejemplo: PARA CADA estudiante en el salón, imprime su nombre. Si hay 30 estudiantes, se repite 30 veces automáticamente.</p>"
    },
    {
     "title": "Control de Bucles: Break y Continue",
     "dialogo": "<p>A veces necesitamos controlar un bucle desde adentro:</p><ul><li><strong>Break (Romper):</strong> Detiene el bucle inmediatamente. Como un freno de emergencia.</li><li><strong>Continue (Continuar):</strong> Salta la iteración actual y pasa a la siguiente. Como brincarte un escalón.</li></ul><p>Son herramientas poderosas pero deben usarse con cuidado para no hacer el código confuso.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es un bucle infinito?",
     "options": [
      "Un bucle que se repite para siempre",
      "Un bucle muy rápido",
      "Un bucle que nunca empieza",
      "Un tipo de variable"
     ],
     "answer": "Un bucle que se repite para siempre"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace break dentro de un bucle?",
     "options": [
      "Empieza el bucle de nuevo",
      "Salta una iteración",
      "Detiene el bucle inmediatamente",
      "Nada"
     ],
     "answer": "Detiene el bucle inmediatamente"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la diferencia entre WHILE y FOR?",
     "options": [
      "No hay diferencia",
      "WHILE repite mientras sea verdad, FOR repite N veces o por cada elemento",
      "FOR es más rápido",
      "WHILE es para números"
     ],
     "answer": "WHILE repite mientras sea verdad, FOR repite N veces o por cada elemento"
    }
   ]
  },
  {
   "title": "Funciones y Modularidad",
   "lesson": [
    {
     "title": "¿Qué es una Función?",
     "dialogo": "<p>Una <strong>función</strong> es un bloque de código reutilizable que hace una tarea específica. Es como crear tu propio comando.</p><p>Ejemplo: En vez de escribir 10 líneas de código para calcular promedio cada vez que lo necesitas, creas una función 'calcular_promedio' y la usas donde quieras con una sola línea.</p>"
    },
    {
     "title": "Parámetros y Argumentos",
     "dialogo": "<p>Las funciones pueden recibir datos de entrada llamados <strong>parámetros</strong>:</p><ul><li><strong>Parámetro:</strong> El nombre del dato que la función espera (ej: 'nombre', 'edad')</li><li><strong>Argumento:</strong> El valor real que le pasas cuando la llamas (ej: 'Ana', 25)</li></ul><p>Puedes tener funciones con 0, 1, 2 o más parámetros. Sin parámetros, la función siempre hará lo mismo. Con parámetros, se adapta a los datos que recibe.</p>"
    },
    {
     "title": "Valor de Retorno",
     "dialogo": "<p>Las funciones no solo ejecutan código, sino que pueden <strong>devolver un resultado</strong>:</p><p>La función 'calcular_promedio' recibe una lista de notas y DEVUELVE el promedio. Ese resultado se puede guardar en una variable o usar directamente.</p><p>Sin valor de retorno, la función ejecuta su código pero no da nada de vuelta (como un comando que solo imprime).</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Para qué sirve una función?",
     "options": [
      "Para guardar datos",
      "Para crear bloques de código reutilizables",
      "Para borrar archivos",
      "Para mostrar colores"
     ],
     "answer": "Para crear bloques de código reutilizables"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es un parámetro?",
     "options": [
      "El resultado de una función",
      "Un dato de entrada que recibe la función",
      "Un error en el código",
      "Un tipo de bucle"
     ],
     "answer": "Un dato de entrada que recibe la función"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es un valor de retorno?",
     "options": [
      "Lo que la función DEVUELVE después de ejecutarse",
      "El nombre de la función",
      "Un parámetro extra",
      "Un error"
     ],
     "answer": "Lo que la función DEVUELVE después de ejecutarse"
    }
   ]
  },
  {
   "title": "Listas y Colecciones",
   "lesson": [
    {
     "title": "¿Qué es una Lista?",
     "dialogo": "<p>Una <strong>lista</strong> es una colección ordenada de elementos. Piensa en ella como una fila de cajas numeradas empezando desde 0.</p><p>Ejemplo: lista de compras [leche, pan, huevos]. El primer elemento (índice 0) es 'leche', el segundo (índice 1) es 'pan', y así sucesivamente.</p>"
    },
    {
     "title": "Operaciones con Listas",
     "dialogo": "<p>Con las listas puedes hacer muchas operaciones:</p><ul><li><strong>Agregar:</strong> Añadir un elemento al final de la lista</li><li><strong>Eliminar:</strong> Quitar un elemento por su posición o valor</li><li><strong>Acceder:</strong> Obtener un elemento por su índice</li><li><strong>Modificar:</strong> Cambiar el valor de un elemento en una posición</li><li><strong>Buscar:</strong> Verificar si un elemento existe en la lista</li></ul>"
    },
    {
     "title": "Recorrer una Lista",
     "dialogo": "<p>Para procesar todos los elementos de una lista, la <strong>recorremos</strong> con un bucle FOR:</p><p>PARA CADA elemento en la lista, haz algo con ese elemento. Esto nos permite procesar 10, 100 o 10000 elementos con el mismo código.</p><p>Patrón común: el <strong>acumulador</strong> - recorrer una lista sumando o contando elementos para obtener un total.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿En una lista [A, B, C], cuál es el índice de B?",
     "options": [
      "0",
      "1",
      "2",
      "3"
     ],
     "answer": "1"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa recorrer una lista?",
     "options": [
      "Borrarla",
      "Procesar cada elemento uno por uno",
      "Ordenarla alfabéticamente",
      "Copiarla"
     ],
     "answer": "Procesar cada elemento uno por uno"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es un patrón acumulador?",
     "options": [
      "Un tipo de variable",
      "Recorrer una lista sumando o contando elementos",
      "Un error común",
      "Un bucle infinito"
     ],
     "answer": "Recorrer una lista sumando o contando elementos"
    }
   ]
  },
  {
   "title": "Proyecto Final: Lógica Aplicada",
   "lesson": [
    {
     "title": "Resolviendo Problemas Reales",
     "dialogo": "<p>Todo lo que has aprendido se combina para resolver problemas del mundo real:</p><ol><li>Descomponer el problema en pasos pequeños (algoritmo)</li><li>Identificar qué datos necesitamos (variables)</li><li>Tomar decisiones según los datos (condicionales)</li><li>Repetir acciones cuando sea necesario (bucles)</li><li>Organizar código en bloques reutilizables (funciones)</li><li>Almacenar colecciones de datos (listas)</li></ol>"
    },
    {
     "title": "Ejemplo: Sistema de Calificaciones",
     "dialogo": "<p>Imagina crear un sistema que:</p><ol><li>Pide las notas de 5 materias (lista + bucle)</li><li>Calcula el promedio (función + acumulador)</li><li>Si el promedio >= 70: 'Aprobado' (condicional)</li><li>Si el promedio >= 50: 'Supletorio'</li><li>Sino: 'Reprobado'</li><li>Muestra las materias donde obtuvo menor nota (recorrer lista)</li></ol><p>Este es un ejemplo de cómo TODOS los conceptos trabajan juntos.</p>"
    },
    {
     "title": "Tu Camino como Programador",
     "dialogo": "<p>¡Felicidades! Has completado los fundamentos de lógica de programación. Ahora tienes las bases para aprender CUALQUIER lenguaje:</p><ul><li><strong>Python:</strong> El más popular para principiantes y ciencia de datos</li><li><strong>JavaScript:</strong> El lenguaje de la web</li><li><strong>Ruby:</strong> Elegante y productivo</li><li><strong>SQL:</strong> Para bases de datos</li></ul><p>Los conceptos son los mismos, solo cambia la sintaxis. ¡Ya eres un pensador lógico!</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el primer paso para resolver un problema?",
     "options": [
      "Empezar a programar",
      "Descomponer el problema en pasos pequeños",
      "Buscar en internet",
      "Elegir un lenguaje"
     ],
     "answer": "Descomponer el problema en pasos pequeños"
    },
    {
     "type": "multiple-choice",
     "question": "¿Para crear un sistema de calificaciones, qué conceptos usarías?",
     "options": [
      "Solo variables",
      "Variables, listas, condicionales, bucles y funciones",
      "Solo bucles",
      "Ninguno de los anteriores"
     ],
     "answer": "Variables, listas, condicionales, bucles y funciones"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué cambia entre lenguajes de programación?",
     "options": [
      "Los conceptos lógicos",
      "Solo la sintaxis (como se escribe)",
      "La lógica fundamental",
      "Todo cambia completamente"
     ],
     "answer": "Solo la sintaxis (como se escribe)"
    }
   ]
  }
 ],
 "practica": [
  {
   "title": "Práctica 1: Pseudocódigo",
   "content": "<h3>Escribe en Pseudocódigo</h3>\n        <p>Escribe el pseudocódigo para resolver estos problemas:</p>\n        <ol>\n        <li>Pedir el nombre de una persona y saludarla</li>\n        <li>Dado un número, determinar si es par o impar</li>\n        <li>Calcular el área de un rectángulo (base x altura)</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-markup\">ALGORITMO SaludarPersona\n    INICIO\n        ESCRIBIR \"¿Cuál es tu nombre?\"\n        LEER nombre\n        ESCRIBIR \"Hola, \" + nombre\n    FIN\n\nALGORITMO ParOImpar\n    INICIO\n        ESCRIBIR \"Ingresa un número\"\n        LEER numero\n        SI numero MOD 2 = 0 ENTONCES\n            ESCRIBIR \"Es par\"\n        SINO\n            ESCRIBIR \"Es impar\"\n        FIN SI\n    FIN</code></pre></div>"
  },
  {
   "title": "Práctica 1.1: Encontrar Errores en Lógica",
   "content": "<h3>Encuentra los Errores</h3>\n        <p>Este algoritmo tiene errores lógicos. Identifícalos.</p>\n        <div class=\"command-list mt-2 mb-2\">\n            <strong>Errores a buscar:</strong> Condiciones mal planteadas, pasos en desorden\n        </div>\n        <div id=\"error-code-1\" class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-markup\">ALGORITMO MayorDeTres\n    INICIO\n        LEER a, b, c\n        mayor = a\n        SI b > mayor ENTONCES\n            mayor = b\n        SI c > mayor ENTONCES\n            mayor = c\n        ESCRIBIR \"El mayor es: \", mayor\n    FIN</code></pre></div>\n        <button id=\"give-up-1\" class=\"btn-primary mt-4\">Rendirme y Ver Solución</button>\n        <div id=\"solution-1\" class=\"hidden mt-4\">\n            <p><strong>Solución:</strong> Faltaba la palabra ENTONCES en la segunda condición SI. Debe ser:</p>\n            <pre><code class=\"language-markup\">SI c > mayor ENTONCES</code></pre>\n        </div>"
  },
  {
   "title": "Práctica 2: Flujograma Mental",
   "content": "<h3>Ordena los Pasos</h3>\n        <p>Organiza estos pasos en el orden correcto para crear un algoritmo que calcule el promedio de 3 notas:</p>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-markup\">1. LEER nota1, nota2, nota3\n2. ESCRIBIR \"El promedio es: \", promedio\n3. promedio = (nota1 + nota2 + nota3) / 3\n4. INICIO\n5. FIN\n6. ALGORITMO CalcularPromedio</code></pre></div>\n        <p class=\"mt-4\"><strong>Orden correcto:</strong> 6, 4, 1, 3, 2, 5</p>"
  },
  {
   "title": "Práctica 3: Condicionales en Pseudocódigo",
   "content": "<h3>Escribe Pseudocódigo con Decisiones</h3>\n        <p>Escribe el pseudocódigo para:</p>\n        <ol>\n        <li>Determinar si una persona puede votar (edad >= 18)</li>\n        <li>Calcular descuento: si compra > 100, 10% descuento; sino, 5%</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-markup\">ALGORITMO VerificarEdad\n    INICIO\n        LEER edad\n        SI edad >= 18 ENTONCES\n            ESCRIBIR \"Puede votar\"\n        SINO\n            ESCRIBIR \"No puede votar\"\n        FIN SI\n    FIN\n\nALGORITMO CalcularDescuento\n    INICIO\n        LEER compra\n        SI compra > 100 ENTONCES\n            descuento = compra * 0.10\n        SINO\n            descuento = compra * 0.05\n        FIN SI\n        total = compra - descuento\n        ESCRIBIR \"Total a pagar: \", total\n    FIN</code></pre></div>"
  },
  {
   "title": "Práctica 4: Bucles en Pseudocódigo",
   "content": "<h3>Escribe Bucles</h3>\n        <p>Escribe el pseudocódigo para:</p>\n        <ol>\n        <li>Mostrar los números del 1 al 10</li>\n        <li>Sumar los primeros N números naturales</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-markup\">ALGORITMO MostrarNumeros\n    INICIO\n        PARA i = 1 HASTA 10 HACER\n            ESCRIBIR i\n        FIN PARA\n    FIN\n\nALGORITMO SumarN\n    INICIO\n        LEER N\n        suma = 0\n        PARA i = 1 HASTA N HACER\n            suma = suma + i\n        FIN PARA\n        ESCRIBIR \"La suma es: \", suma\n    FIN</code></pre></div>"
  },
  {
   "title": "Práctica 5: Algoritmo Completo",
   "content": "<h3>Proyecto Final de Lógica</h3>\n        <p>Diseña el pseudocódigo completo para un sistema que:</p>\n        <ol>\n        <li>Pida al usuario cuántos productos va a comprar</li>\n        <li>Para cada producto, pida nombre y precio</li>\n        <li>Calcule el total de la compra</li>\n        <li>Si el total > 200, aplique 15% de descuento</li>\n        <li>Muestre el total a pagar</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-markup\">ALGORITMO SistemaCompras\n    INICIO\n        LEER cantidad\n        total = 0\n        PARA i = 1 HASTA cantidad HACER\n            ESCRIBIR \"Nombre del producto: \"\n            LEER nombre\n            ESCRIBIR \"Precio de \", nombre\n            LEER precio\n            total = total + precio\n        FIN PARA\n        SI total > 200 ENTONCES\n            descuento = total * 0.15\n            total = total - descuento\n            ESCRIBIR \"Descuento aplicado: \", descuento\n        FIN SI\n        ESCRIBIR \"Total a pagar: \", total\n    FIN</code></pre></div>"
  }
 ]
};
