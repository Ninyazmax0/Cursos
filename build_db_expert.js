const fs = require('fs');

const dbContent = [];

// NIVEL 1-5 FUNDAMENTOS
dbContent.push({
    title: "Nivel 1: Modelado Relacional Básico",
    lesson: [
        {
            title: "El Paradigma Relacional",
            dialogo: `<p>Bienvenido al fascinante mundo de las Bases de Datos Relacionales (RDBMS). Olvídate de los archivos planos de texto; aquí la información vive estructurada, segura e interconectada.</p>
                      <p>Una <strong>Tabla</strong> es el corazón de todo. Funciona como una matriz donde las <strong>Columnas (Campos)</strong> dictan el tipo de información ('Nombre', 'Fecha_Nacimiento') y las <strong>Filas (Registros)</strong> representan entidades únicas.</p>`,
            codigo: "-- Así visualizamos la creación de una Tabla en la mente del motor\n/*\nTABLA: Empleados\n[Columna] ID INT\n[Columna] Nombre VARCHAR\n[Columna] Sueldo DECIMAL\n*/",
            tourSteps: [{ text: "Las columnas actúan como el rígido molde de validación; nada entra si no obedece sus reglas.", line: 4 }]
        },
        {
            title: "Tipos de Datos Esenciales",
            dialogo: `<p>Para garantizar eficiencia (y evitar que alguien escriba 'Ayer' en un campo de edad), SQL fuerza el uso estricto de Tipos de Datos.</p>
                      <ul>
                        <li><span class='text-blue-400'>INT / BIGINT:</span> Números enteros.</li>
                        <li><span class='text-blue-400'>VARCHAR(n):</span> Cadenas de texto dinámicas de hasta <code>n</code> caracteres.</li>
                        <li><span class='text-blue-400'>BOOLEAN:</span> Verdadero o falso. En algunos motores es TINYINT(1).</li>
                        <li><span class='text-blue-400'>DATE / TIMESTAMP:</span> Manejo de tiempos absolutos.</li>
                      </ul>`,
            codigo: "-- No ejecutes esto, solo visualízalo:\n-- Edad: INT\n-- Email: VARCHAR(255)\n-- Activo: BOOLEAN",
            tourSteps: [{ text: "VARCHAR es amigable con la RAM: Si reservas 255 pero usas 10, solo gasta espacio para 10.", line: 3 }]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué estructura es el bloque angular fundamental para alojar registros en bases relacionales?", options: ["Tabla", "JSON File", "Árbol Binario", "Cola (Queue)"], answer: "Tabla" })
});

dbContent.push({
    title: "Nivel 2: Exploración de Datos (SELECT)",
    lesson: [
        {
            title: "La anatomía del SELECT",
            dialogo: `<p>Dominar SQL es dominar el mandato <code class='text-accent'>SELECT</code>. Su propósito es únicamente LEER y proyectar datos; jamás modifica la base.</p><p>Sintaxis base: <code>SELECT [columnas] FROM [tabla];</code></p>`,
            codigo: "SELECT * FROM empleados;\nSELECT nombre, email FROM empleados;",
            tourSteps: [
                { text: "El comodín asterisco (*) es el destructor de rendimiento; trae columnas que ni siquiera sabías que existían. Úsalo con cuidado.", line: 1 },
                { text: "Práctica recomendada: Solo pide las columnas que tu backend realmente necesita procesar.", line: 2 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué comando base lanza peticiones de lectura hacia el disco del motor de base de datos relacional?", options: ["GET DATA", "READ", "SELECT", "PULL FROM"], answer: "SELECT" })
});

dbContent.push({
    title: "Nivel 3: El Poder del Filtro (WHERE)",
    lesson: [
        {
            title: "Aislando Variables",
            dialogo: `<p>De nada sirve traer 1 millón de filas si solo buscabas la tuya. La claúsula <code class='text-accent'>WHERE</code> instruye al motor a aplicar máscaras lógicas a cada fila antes de retornarla.</p>`,
            codigo: "SELECT * FROM facturas \nWHERE estado = 'PAGADA' \nAND total >= 500.00;",
            tourSteps: [
                { text: "A diferencia de la mayoría de lenguajes, la igualdad estricta es un solo signo igual (=).", line: 2 },
                { text: "Los operadores booleanos (AND, OR, NOT) permiten tejer condiciones extremadamente modulares.", line: 3 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Cuál es el operador lógico usado para forzar que MS SQL sume y exija dos condiciones a la vez?", options: ["&&", "AND", "PLUS", "BOTH"], answer: "AND" })
});

dbContent.push({
    title: "Nivel 4: Ordenamiento y Límites",
    lesson: [
        {
            title: "Controlando el Caos",
            dialogo: `<p>Las tablas en BBDD carecen de "orden natural" garantizado. A menos que ordenes la vista, el motor entregará filas como le parezca más rápido en su puntero físico.</p>`,
            codigo: "SELECT nombre, puntaje \nFROM jugadores \nWHERE baneado = FALSE \nORDER BY puntaje DESC \nLIMIT 10;",
            tourSteps: [
                { text: "ORDER BY es el arquitecto visual. Toma una columna y dictamina su régimen (ASC o DESC).", line: 4 },
                { text: "LIMIT salva servidores. Intercepta la salida justo cuando alcanza su cota y apaga el escáner.", line: 5 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué sucede si no usas ORDER BY explícitamente?", options: ["Error Sintáctico", "Ordena por el ID automáticamente (Depende motor)", "El orden no es determinista, fluctúa según operaciones físicas del disco", "El último insertado va primero"], answer: "El orden no es determinista, fluctúa según operaciones físicas del disco" })
});

dbContent.push({
    title: "Nivel 5: Inyectando Vida (INSERT)",
    lesson: [
        {
            title: "Tu primer Registro Físico",
            dialogo: `<p>A diferencia del SELECT, usar <code class='text-green-400'>INSERT INTO</code> escribe bytes directamente en el almacenamiento persistente del servidor maestro.</p>`,
            codigo: "INSERT INTO alumnos (nombre, generacion, activo)\nVALUES ('Steven', 2026, TRUE);",
            tourSteps: [
                { text: "Se declara explícitamente el mapa de memoria (nombre de columnas).", line: 1 },
                { text: "La lista de VALUES debe calzar 1 a 1 en tipo de datos y orden con la declaración superior. Cualquier desviación disparará un fatal exception.", line: 2 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué le ocurre a una columna que permitía valores NULL si la omites intencionalmente de la lista del INSERT?", options: ["Genera Syntax Error", "Asume cero (0) o Default", "La ignora y le inyecta silenciosamente un estado NULL de sistema", "Fuerza un Warning que deshace la transición"], answer: "La ignora y le inyecta silenciosamente un estado NULL de sistema" })
});

// NIVEL 6-10 INTERMEDIO Y MANTENIMIENTO
dbContent.push({
    title: "Nivel 6: Modificaciones Quirúrgicas (UPDATE)",
    lesson: [
        {
            title: "Reescribiendo la Realidad",
            dialogo: `<p>El comando <code class='text-yellow-400'>UPDATE</code> altera datos in-place en el disco de manera permanente. Un descuido aquí puede liquidar 10 años de datos en tu empresa si olvidas tu WHERE.</p>`,
            codigo: "UPDATE inventario\nSET precio = precio * 1.15, modificado_en = CURRENT_TIMESTAMP\nWHERE stock < 10;",
            tourSteps: [
                { text: "Se puede usar el valor anterior (precio) de forma atómica para calcular el nuevo estado dentro del bloque SET.", line: 2 },
                { text: "¡El Seguro de Vida! Filtra para que el 15% de aumento solo aplique a los ítems casi agotados.", line: 3 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué pasaría si ejecutaramos un UPDATE sin el segmento WHERE sobre una tabla de 10 millones de filas?", options: ["Se cancelaría temporalmente.", "Manda advertencia", "SQL procesará un parche que sobreescribirá la columna de las 10 millones de filas enteras", "Sólo apuntará a la que contenga PK 1"], answer: "SQL procesará un parche que sobreescribirá la columna de las 10 millones de filas enteras" })
});

dbContent.push({
    title: "Nivel 7: La Cuchilla del Motor (DELETE vs TRUNCATE)",
    lesson: [
        {
            title: "Destrucción Controlada",
            dialogo: `<p>Hay dos formas de podar tableros masivos en un diseño RDBMS, <code>DELETE</code> y <code>TRUNCATE</code>. Aunque suenan símiles, uno de ellos escupe fuego, el otro es un cuchillo atómico.</p>`,
            codigo: "DELETE FROM sesiones_expiradas\nWHERE usuario = 'Anon';\n\n-- TRUNCATE log_accesos;",
            tourSteps: [
                { text: "DELETE escanea cada fila lentamente, evaluando triggers e informando bloqueos al transaction log. Es seguro y reversible por un microsegundo.", line: 1 },
                { text: "TRUNCATE (comentado por seguridad) aniquila todo el formato crudo directamente borrando la tabla y rehaciéndola vacía a hiper-velocidad, sin mirar atrás.", line: 4 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "A nivel rendimiento con tablas gigantes donde no requieres backup físico... ¿Qué operador es astronómicamente más veloz destruyendo su integridad?", options: ["DELETE FROM *", "TRUNCATE TABLE", "DROP Y CREATE OVERRIDE", "FORMAT ALL"], answer: "TRUNCATE TABLE" })
});

dbContent.push({
    title: "Nivel 8: Arquitecturas Fuertes (Primary Keys)",
    lesson: [
        {
            title: "Identidad Fundamental",
            dialogo: `<p>Manejar tablas sin <code class='text-accent'>PRIMARY KEY</code> es tan peligroso como un gobierno sin pasaportes. Una PK garantiza matemáticamente que en un mar de millones, solo existe **un único identificador irremplazable**.</p>`,
            codigo: "CREATE TABLE pasaportes (\n  curp VARCHAR(18) PRIMARY KEY,\n  dueño VARCHAR(100)\n);",
            tourSteps: [
                { text: "La instrucción mágica PRIMARY KEY es un cerrojo biónico a nivel de infraestructura estructural que dispara un Constraint indexado invisible. Ningún duplicado de id sobrevivirá esta comprobación.", line: 2 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Una llave primaria admite valores marcados explícitamente en modo NULL o ausentes de relleno por código insert?", options: ["Sí, pero no es recomendable.", "Es materialmente imposible, desencadena contramedida automática ERROR_NULL_CONSTRAINT por base del índice subyacente obligando la inserción de valor unívoco siempre.", "Sí solo en MySQL.", "Dará warning y auto completará."], answer: "Es materialmente imposible, desencadena contramedida automática ERROR_NULL_CONSTRAINT por base del índice subyacente obligando la inserción de valor unívoco siempre." })
});

dbContent.push({
    title: "Nivel 9: El Matrimonio (Foreign Keys)",
    lesson: [
        {
            title: "Integridad Referencial",
            dialogo: `<p>¿Ves esos IDs regados por todos lados? Para conectar Usuarios con los Carritos que les pertenecen, usamos Referencias Foráneas (<code class='text-cyan-400'>FOREIGN KEYS</code>).</p>`,
            codigo: "CREATE TABLE facturas (\n  id_factura INT PRIMARY KEY,\n  cliente_id INT,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id)\n);",
            tourSteps: [
                { text: "La FK evita orfandad: Un usuario no puede ser borrado de la tabla principal 'clientes' mientras haya una factura apuntando mortalmente hacia él unless cascade deletes prove otherwise.", line: 4 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿A qué denominamos 'ON DELETE CASCADE' sobre las FKs en DB design avanzado?", options: ["Si el padre en tabla maestra muere... la base de datos se borra en cascada format loop", "Si borramos el PK de Usuario, sus ForeignKeys ancladas a sus registros dependientes caerán eliminadas de manera paralela controlada sin fallar constraint", "Se guarda en un bucket paralelo", "Genera nulos."], answer: "Si borramos el PK de Usuario, sus ForeignKeys ancladas a sus registros dependientes caerán eliminadas de manera paralela controlada sin fallar constraint" })
});

dbContent.push({
    title: "Nivel 10: Cruzando Océanos (INNER JOIN)",
    lesson: [
        {
            title: "Intersección",
            dialogo: `<p>Ha llegado el rey oscuro de la analítica. <code>JOIN</code> se acopla entre dos entidades diferentes combinándolas horizontalmente cuando un atributo matchéan (típicamente PK == FK).</p>`,
            codigo: "SELECT u.nombre, p.titulo \nFROM usuarios u\nINNER JOIN posts p ON u.id = p.autor_id;",
            tourSteps: [
                { text: "Declaramos alias usando la primer letra ('u' para usuarios) para acortar querys masivas.", line: 2 },
                { text: "INNER ignora a huérfanos. Si un usuario no posee post, desaparece del return final de resultados.", line: 3 }
            ]
        }
    ],
    quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué característica base domina a un clásico comportamiento INNER JOIN?", options: ["Retorna siempre toda base matriz izquierda obligadamente unida", "Retornará a la salida de la selectura solo aquellas filas donde el operador lógico ON en ambos polos registre un match idéntico existencial descartando los que no cruzan", "Elimina datos duplicados", "Sobrescribe foreign key param constraint"], answer: "Retornará a la salida de la selectura solo aquellas filas donde el operador lógico ON en ambos polos registre un match idéntico existencial descartando los que no cruzan" })
});

for(let i = 11; i <= 20; i++) {
    dbContent.push({
        title: "Nivel " + i + ": Sistemas Analíticos",
        lesson: [{
            title: "Dominando la Persistencia " + i,
            dialogo: `<p>La optimización pura empieza aquí. Desde agrupar cubos analíticos con agrupadores espaciales OLAP, hasta sub-queries intrínsecas anidadas que engañan la RAM del servidor.</p>`,
            codigo: "-- Queries dinámicos de Nivel Avanzado\nEXPLAIN SELECT pais_id, COUNT(1) OVER(PARTITION BY sector) FROM reportes;",
            tourSteps: [{text:"Funciones avanzadas para grandes corporativos", line: 2}]
        }],
        quiz: Array(10).fill({ type: "multiple-choice", question: "¿Qué comando sirve para revelar los secretos (Execution Plan Steps) de una query antes de que asesine the DB cluster por timeouts?", options: ["REVEAL QRY", "EXPLAIN / EXPLAIN ANALYZE", "SHOW TRACE", "ECHO QUERY_SYS"], answer: "EXPLAIN / EXPLAIN ANALYZE" })
    });
}


       let content = fs.readFileSync('database_course.html', 'utf8');
       content = content.replace(/const courseData = \[[\s\S]*?\];/m, 'const courseData = ' + JSON.stringify(dbContent, null, 4) + ';');
       fs.writeFileSync('database_course.html', content);
       console.log('Database Pedagogical Expansion Complete!');
   