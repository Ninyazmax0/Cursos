import { T, M, E, R, A, Q } from './formato.js';

const js = { l: 'js' };

export default {
  0: [
    M('Una base de datos guarda filas en tablas y te las devuelve cuando preguntas.', 'SELECT * FROM usuarios;', 'Cambia `usuarios` por `productos`: otra tabla, otras columnas.', ['usuarios', 'productos']),
    M('**SQL**: tablas rígidas. **NoSQL**: documentos flexibles, como objetos.', 'const fila = [1, "Ana", "ana@email"];\nconst documento = { nombre: "Ana", amigos: ["bob"] };\nconsole.log(fila[1]);\nconsole.log(documento.amigos.length);', 'Añade otro amigo al documento. Una tabla necesitaría otra columna; aquí solo creces la lista.', ['["bob"]', '["bob", "carol"]'], js),
    Q('Aquí usarás los dos mundos: SQL para consultar, Firebase para tiempo real y usuarios.', 'Un chat que se actualiza solo en la pantalla. ¿Qué le va mejor?', ['Firebase (tiempo real)', 'Una hoja de cálculo'], 0, 'Firebase avisa a la app cuando algo cambia.')
  ],
  1: [
    Q('La app necesita saber **a qué proyecto** conectarse: eso es la configuración.', 'La `apiKey` de Firebase en una web…', ['Es secreta: nadie la puede ver', 'La ve cualquiera: protege las **reglas**, no la clave', 'No hace falta'], 1, 'Quien abre tu web la tiene. Lo que protege los datos son las reglas.', 'const firebaseConfig = {\n  apiKey: "AIzaSy...",\n  projectId: "mi-proyecto"\n};', { l: 'js' }),
    M('Firestore: **colección** → **documento** → **campos**.', 'const usuarios = {\n  usuario1: { nombre: "Ana", edad: 25 }\n};\nconsole.log(usuarios.usuario1.nombre);', 'Añade un `usuario2` y muestra su nombre.', [['edad: 25 }', 'edad: 25 },\n  usuario2: { nombre: "Leo" }'], ['usuarios.usuario1.nombre', 'usuarios.usuario2.nombre']], js)
  ],
  2: [
    M('`set` **reemplaza** el documento entero: lo que no mandes, desaparece.', 'let doc = { nombre: "Ana", edad: 25 };\ndoc = { nombre: "Ana García" };   // como set()\nconsole.log(doc);', 'Para no perder la edad, inclúyela también en el segundo.', ['{ nombre: "Ana García" }', '{ nombre: "Ana García", edad: 25 }'], js),
    A('`update` cambia **solo** los campos que dices.', 'let doc = { nombre: "Ana", edad: 25 };\ndoc = { edad: 26 };   // querías update()\nconsole.log(doc);', 'Se perdió el nombre. Copia lo anterior con `...doc` antes de cambiar la edad.', ['{ edad: 26 }', '{ ...doc, edad: 26 }'], js),
    M('Puedes borrar un documento entero o solo un campo.', 'const doc = { nombre: "Ana", ciudad: "Lima" };\ndelete doc.ciudad;\nconsole.log(doc);', 'Borra `nombre` en vez de `ciudad`.', ['delete doc.ciudad', 'delete doc.nombre'], js)
  ],
  3: [
    A('`get` lee **una vez**. Antes de usarlo, pregunta si existe.', 'const usuarios = { ana001: { nombre: "Ana" } };\nconst snap = usuarios["ana999"];\nconsole.log(snap.nombre);', 'No existe `ana999` y revienta. Pide el que sí está.', ['ana999', 'ana001'], js),
    E('`onSnapshot` avisa **cada vez** que el dato cambia.', 'const oyentes = [];\nconst escuchar = (f) => oyentes.push(f);\nconst guardar = (v) => oyentes.forEach((f) => f(v));\nescuchar((v) => console.log("Ahora vale", v));\nguardar(1);', 'Guarda otro valor: `guardar(2)`. El oyente responde solo.', '+guardar(2);', js),
    M('`getDocs` trae **toda** la colección; la recorres con `forEach`.', 'const docs = [{ id: "a1", nombre: "Ana" }, { id: "b2", nombre: "Leo" }];\ndocs.forEach((d) => console.log(d.id, "=>", d.nombre));', 'Añade un tercer documento.', ['"Leo" }]', '"Leo" }, { id: "c3", nombre: "Sol" }]'], js)
  ],
  4: [
    M('`SELECT` elige **columnas**; `*` son todas.', 'SELECT nombre, email FROM usuarios;', 'Pide también la ciudad.', ['nombre, email', 'nombre, email, ciudad']),
    M('`FROM` dice de qué tabla salen.', 'SELECT nombre FROM usuarios;', 'Pide los nombres de `productos`.', ['usuarios', 'productos']),
    M('SQL también calcula. `AS` le pone nombre a la columna.', 'SELECT precio * cantidad AS total FROM pedidos;', 'Súmale 15 % de impuesto: multiplica por `1.15`.', ['precio * cantidad', 'precio * cantidad * 1.15'])
  ],
  5: [
    M('`WHERE` deja pasar solo las filas que cumplen.', "SELECT nombre, ciudad FROM usuarios WHERE ciudad = 'Madrid';", "Cambia la ciudad. Por ejemplo, `'Lima'`.", ['Madrid', 'Lima']),
    M('`AND` pide las dos; `OR` se conforma con una.', "SELECT nombre, edad, ciudad FROM usuarios\nWHERE edad >= 30 AND ciudad = 'Madrid';", 'Cambia `AND` por `OR`. Salen más. ¿Por qué?', ['AND', 'OR']),
    M('`IN` es «alguno de estos»; `BETWEEN`, un rango; `LIKE`, un patrón con `%`.', "SELECT nombre, pais FROM usuarios\nWHERE pais IN ('España', 'México');", "Añade `'Colombia'` a la lista.", ["'México')", "'México', 'Colombia')"])
  ],
  6: [
    M('`ORDER BY` ordena: `ASC` sube, `DESC` baja.', 'SELECT nombre, precio FROM productos ORDER BY precio ASC;', 'Pon los caros primero.', ['ASC', 'DESC']),
    M('`LIMIT` se queda con las primeras. Con el orden, haces un «top».', 'SELECT nombre, precio FROM productos\nORDER BY precio DESC LIMIT 3;', 'Haz un top 5.', ['LIMIT 3', 'LIMIT 5'])
  ],
  7: [
    M('`COUNT`, `SUM` y `AVG` convierten muchas filas en **un** número.', 'SELECT COUNT(*) FROM usuarios;', 'Cambia `COUNT(*)` por `AVG(edad)`.', ['COUNT(*)', 'AVG(edad)']),
    E('`MIN` y `MAX`: el más chico y el más grande.', 'SELECT MAX(precio) AS caro\nFROM productos;', 'Añade el barato: escribe `, MIN(precio) AS barato` después de `caro`.', ['AS caro', 'AS caro, MIN(precio) AS barato']),
    M('Con `WHERE`, primero filtra y **después** cuenta.', 'SELECT COUNT(*) FROM usuarios WHERE activa = 1;', 'Cuenta las cuentas inactivas.', ['activa = 1', 'activa = 0'])
  ],
  8: [
    M('`GROUP BY` junta las filas iguales y calcula **por grupo**.', 'SELECT ciudad, COUNT(*) AS cuantos\nFROM usuarios\nGROUP BY ciudad;', 'Agrupa por país en vez de ciudad (en los dos sitios).', [['SELECT ciudad', 'SELECT pais'], ['BY ciudad', 'BY pais']]),
    M('`HAVING` filtra **grupos**, ya contados.', 'SELECT ciudad, COUNT(*) AS cuantos\nFROM usuarios\nGROUP BY ciudad\nHAVING COUNT(*) > 1;', 'Deja solo las ciudades con más de 2.', ['> 1', '> 2']),
    A('`WHERE` filtra filas **antes** de agrupar; `HAVING`, grupos **después**.', 'SELECT ciudad, COUNT(*)\nFROM usuarios\nGROUP BY ciudad\nWHERE edad >= 18;', 'El orden está mal. Sube el `WHERE` encima del `GROUP BY`.', 'SELECT ciudad, COUNT(*)\nFROM usuarios\nWHERE edad >= 18\nGROUP BY ciudad;')
  ],
  9: [
    E('`INSERT INTO` añade una fila.', "INSERT INTO usuarios (nombre, edad) VALUES ('Sol', 20);\nSELECT nombre, edad FROM usuarios WHERE edad < 25;", "Inserta a alguien más: otra línea `INSERT` con tu nombre antes del `SELECT`.", ["20);\nSELECT", "20);\nINSERT INTO usuarios (nombre, edad) VALUES ('Leo', 17);\nSELECT"]),
    A('`UPDATE` sin `WHERE` cambia **todas** las filas.', "UPDATE usuarios SET ciudad = 'Quito';\nSELECT nombre, ciudad FROM usuarios;", 'Solo Ana se mudó. Ponle `WHERE id = 1` al `UPDATE`.', ["'Quito';", "'Quito' WHERE id = 1;"]),
    A('`DELETE` sin `WHERE` vacía la tabla. No hay papelera.', 'DELETE FROM usuarios;\nSELECT COUNT(*) FROM usuarios;', 'Borra solo a quien tiene `id = 5`.', ['usuarios;', 'usuarios WHERE id = 5;'])
  ],
  10: [
    M('La **clave primaria** identifica la fila; la **foránea** apunta a la de otra tabla.', 'SELECT nombre, categoria_id FROM productos WHERE categoria_id = 3;\n', 'Mira la categoría 2 en vez de la 3.', ['= 3', '= 2']),
    M('Una categoría tiene **muchos** productos: relación 1 a muchos.', 'SELECT categoria_id, COUNT(*) AS productos\nFROM productos\nGROUP BY categoria_id;', 'Cambia `COUNT(*)` por `SUM(stock)` para ver cuánto hay de cada una.', ['COUNT(*)', 'SUM(stock)']),
    R('La integridad impide hijos sin padre.', 'PRAGMA foreign_keys = ON;\nINSERT INTO productos (nombre, categoria_id) VALUES (\'Fantasma\', 1);\nSELECT nombre, categoria_id FROM productos;', 'Ponle la categoría `99`, que no existe.', [", 1);", ", 99);"], { prueba: '!FOREIGN KEY' })
  ],
  11: [
    M('`INNER JOIN` une dos tablas y deja solo lo que **coincide**.', 'SELECT p.nombre, c.nombre AS categoria\nFROM productos p\nINNER JOIN categorias c ON p.categoria_id = c.id;', 'Añade el precio: `p.precio`.', ['c.nombre AS categoria', 'c.nombre AS categoria, p.precio']),
    M('`LEFT JOIN` conserva **todo** lo de la izquierda, aunque no tenga pareja.', 'SELECT p.nombre, c.nombre AS categoria\nFROM productos p\nINNER JOIN categorias c ON p.categoria_id = c.id;', 'Cambia `INNER` por `LEFT` y busca al producto sin categoría.', ['INNER', 'LEFT']),
    M('Para conservar el otro lado, basta con **poner esa tabla primero** y usar `LEFT`.', 'SELECT c.nombre AS categoria, p.nombre\nFROM categorias c\nLEFT JOIN productos p ON p.categoria_id = c.id AND p.precio > 30;', 'Sube el precio a `100` y mira las categorías que quedan vacías.', ['> 30', '> 100'])
  ],
  12: [
    M('Una subconsulta se resuelve **primero** y la de fuera usa su resultado.', 'SELECT nombre, edad FROM usuarios\nWHERE edad > (SELECT AVG(edad) FROM usuarios);', 'Cambia `>` por `<`: los menores que el promedio.', ['edad >', 'edad <']),
    M('Sirven para comparar con un valor calculado al momento.', 'SELECT nombre, precio FROM productos\nWHERE precio > (SELECT AVG(precio) FROM productos);', 'Compara con el más barato: `MIN` en vez de `AVG`.', ['AVG', 'MIN']),
    M('**Correlacionada**: la de dentro mira la fila de fuera, una por una.', 'SELECT nombre, precio, categoria_id FROM productos p\nWHERE precio > (SELECT AVG(precio) FROM productos\n                WHERE categoria_id = p.categoria_id);', 'Cambia `>` por `<`: lo barato de cada categoría.', ['precio >', 'precio <'])
  ],
  13: [
    E('Un índice es como el de un libro: busca sin leer todo.', "EXPLAIN QUERY PLAN\nSELECT * FROM usuarios WHERE email = 'ana@gmail.com';", 'Antes, crea el índice: `CREATE INDEX i_email ON usuarios(email);`. Lee cómo cambia el plan.', ['EXPLAIN', 'CREATE INDEX i_email ON usuarios(email);\nEXPLAIN']),
    M('Se indexa lo que usas para **filtrar, unir u ordenar**.', 'CREATE INDEX i_cat ON productos(categoria_id);\nEXPLAIN QUERY PLAN\nSELECT * FROM productos WHERE categoria_id = 2;', 'Filtra por `stock`, que no tiene índice. Vuelve a leer todo (`SCAN`).', ['WHERE categoria_id = 2', 'WHERE stock = 7']),
    Q('Los índices aceleran leer, pero **frenan escribir**.', '¿Indexarías todas las columnas?', ['Sí, todo más rápido', 'No: cada `INSERT` tendría que actualizarlos todos'], 1, 'Se indexa lo que de verdad consultas.')
  ],
  14: [
    M('Una transacción es **todo o nada**. `COMMIT` confirma; `ROLLBACK` deshace.', 'BEGIN;\nUPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;\nUPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;\nCOMMIT;\nSELECT titular, saldo FROM cuentas;', 'Cambia `COMMIT` por `ROLLBACK`. El dinero no se mueve.', ['COMMIT', 'ROLLBACK']),
    A('**Atomicidad**: nadie debe quedarse a medias.', 'BEGIN;\nUPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;\nCOMMIT;\nSELECT titular, saldo FROM cuentas;', 'A Ana le quitaron 100 y a Bruno no le llegaron. Añade el segundo `UPDATE` antes del `COMMIT`.', ['COMMIT;', 'UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;\nCOMMIT;']),
    M('`SAVEPOINT` deja volver a la mitad sin perderlo todo.', "BEGIN;\nINSERT INTO categorias VALUES (10, 'juegos');\nSAVEPOINT p1;\nINSERT INTO categorias VALUES (11, 'error');\nROLLBACK TO p1;\nCOMMIT;\nSELECT * FROM categorias;", 'Quita la línea `ROLLBACK TO p1;` y mira qué se queda.', ['ROLLBACK TO p1;\n', ''])
  ],
  15: [
    Q('Normalizar es **no repetir** el mismo dato en mil sitios.', 'El nombre del cliente está copiado en sus 50 pedidos y cambia. ¿Qué pasa?', ['Nada', 'Hay que corregir 50 filas y alguna se quedará vieja'], 1, 'Por eso el nombre vive en una sola tabla y los pedidos apuntan a ella.', undefined, { l: 'js' }),
    M('**1FN**: un solo valor por celda, nada de listas.', "CREATE TABLE malo (pedido INT, productos TEXT);\nINSERT INTO malo VALUES (1, '2,6');\nSELECT * FROM malo WHERE productos = '6';", "No encuentra nada. Sepáralo en dos filas: `VALUES (1, '2'), (1, '6')`.", ["(1, '2,6')", "(1, '2'), (1, '6')"]),
    M('**2FN y 3FN**: cada dato depende solo de la clave. Lo demás, a su tabla y se une.', 'SELECT pe.id, u.nombre\nFROM pedidos pe JOIN usuarios u ON u.id = pe.usuario_id;', 'El nombre no está en `pedidos`, se trae. Añade también `u.ciudad`.', ['u.nombre', 'u.nombre, u.ciudad'])
  ],
  16: [
    Q('Auth responde **quién eres**. La contraseña la guarda Firebase, no tu base.', '¿Dónde NO debe quedar la contraseña de un usuario?', ['En Firebase Auth', 'En un campo de tu colección `users`'], 1, 'Si alguien lee tu base, la tiene.', undefined, { l: 'js' }),
    M('Iniciar sesión puede fallar: hay que responder a las dos cosas.', 'function entrar(correo, clave) {\n  if (clave !== "secreta1") return "Contraseña incorrecta";\n  return "Hola " + correo;\n}\nconsole.log(entrar("ana@test.com", "123"));', 'Entra con la contraseña correcta.', ['"123"', '"secreta1"'], js),
    E('`onAuthStateChanged` avisa cuando alguien entra **o sale**.', 'const alCambiar = (usuario) => {\n  console.log(usuario ? "Dentro: " + usuario : "Fuera");\n};\nalCambiar("ana");', 'Simula que cierra sesión: llama `alCambiar(null)`.', '+alCambiar(null);', js)
  ],
  17: [
    M('Las **reglas** deciden quién lee y escribe. La web no puede saltárselas.', 'const puedeLeer = (auth) => auth !== null;\nconsole.log(puedeLeer(null));\nconsole.log(puedeLeer({ uid: "ana" }));', 'Haz la regla abierta (`=> true`) y mira quién entra. Así estaba tu base.', ['auth !== null', 'true'], js),
    A('La regla más usada: **solo el dueño**.', 'const puede = (auth, uid) => auth !== null;\nconsole.log(puede({ uid: "leo" }, "ana"));', 'Leo puede tocar lo de Ana. Exige además `auth.uid === uid`.', ['auth !== null;', 'auth !== null && auth.uid === uid;'], js),
    M('También validan **qué** se guarda.', 'const valido = (d) => d.nombre.length < 10;\nconsole.log(valido({ nombre: "Ana" }));\nconsole.log(valido({ nombre: "Anastasiaaaa" }));', 'Sube el límite a 50.', ['< 10', '< 50'], js)
  ],
  18: [
    Q('Un **procedimiento** es SQL guardado en la base para reutilizarlo.', '¿Para qué sirve?', ['Para no repetir los mismos pasos en cada programa', 'Para que la base pese menos'], 0, 'Se escribe una vez y se llama por su nombre.', 'CALL crear_pedido(1, 6, 2);', { l: 'sql' }),
    M('Una **función** devuelve un valor y se usa dentro del `SELECT`.', 'SELECT UPPER(nombre) AS grito FROM usuarios;', 'Usa otra función: `LENGTH(nombre)`.', ['UPPER(nombre)', 'LENGTH(nombre)']),
    M('Un **trigger** corre solo cuando pasa algo, como un pedido nuevo.', 'CREATE TRIGGER baja AFTER INSERT ON pedidos\nBEGIN\n  UPDATE productos SET stock = stock - NEW.cantidad WHERE id = NEW.producto_id;\nEND;\nINSERT INTO pedidos (producto_id, cantidad) VALUES (6, 1);\nSELECT nombre, stock FROM productos WHERE id = 6;', 'Pide 10 en vez de 1. El stock baja sin que lo toques.', ['(6, 1)', '(6, 10)'])
  ],
  19: [
    Q('Antes de responder, ejecuta la consulta **en tu cabeza**.', '¿Cuántas filas devuelve un `COUNT(*)` sin `GROUP BY`?', ['Una', 'Una por cada fila'], 0, 'Junta todo en un solo número.'),
    E('Une lo aprendido: `JOIN`, agrupar y ordenar.', 'SELECT u.nombre, SUM(p.total) AS gastado\nFROM pedidos p JOIN usuarios u ON u.id = p.usuario_id\nGROUP BY u.nombre', 'Añade `ORDER BY gastado DESC` al final.', '+ORDER BY gastado DESC'),
    M('Última: predice **antes** de ejecutar.', "SELECT ciudad, COUNT(*) FROM usuarios\nWHERE activa = 1\nGROUP BY ciudad;", 'Cambia a `activa = 0` y adivina qué ciudades salen.', ['activa = 1', 'activa = 0'])
  ]
};
