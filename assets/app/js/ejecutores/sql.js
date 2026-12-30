// SQL real con SQLite en el navegador (sql.js), sobre una base de practica,
// y una "radiografia" que muestra el orden en que se resuelve un SELECT.
const CDN = 'https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/';
let motor = null;

export const BASE_DE_PRACTICA = `
CREATE TABLE usuarios (id INTEGER PRIMARY KEY, nombre TEXT, email TEXT, edad INTEGER, ciudad TEXT, pais TEXT, activa INTEGER DEFAULT 1, estado TEXT, dominio TEXT, ultimo_login TEXT);
INSERT INTO usuarios VALUES
(1,'Ana','ana@gmail.com',25,'Madrid','España',1,'activo','gmail.com','2024-05-02'),
(2,'Bruno','bruno@correo.es',17,'Sevilla','España',1,'activo','correo.es','2024-03-11'),
(3,'Carla','carla@gmail.com',31,'Madrid','España',0,'inactivo','gmail.com','2022-12-30'),
(4,'Diego','diego@correo.mx',22,'Guadalajara','México',1,'activo','correo.mx','2024-06-19'),
(5,'Elena','elena@gmail.com',40,'Bogotá','Colombia',1,'activo','gmail.com','2024-01-08'),
(6,'Fabián','fabian@correo.pe',19,'Lima','Perú',0,'inactivo','correo.pe','2022-09-14'),
(7,'Gala','gala@correo.es',28,'Madrid','España',1,'activo','correo.es','2024-07-01'),
(8,'Hugo','hugo@correo.mx',35,'Guadalajara','México',1,'activo','correo.mx','2023-11-23');
CREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT);
INSERT INTO categorias VALUES (1,'electronica'),(2,'libros'),(3,'cocina'),(4,'jardin');
CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, precio REAL, categoria TEXT, categoria_id INTEGER REFERENCES categorias(id), stock INTEGER, ventas INTEGER);
INSERT INTO productos VALUES
(1,'Teclado',45,'electronics',1,12,300),
(2,'Monitor',180,'electronics',1,4,9500),
(3,'Audífonos',60,'electronics',1,20,4200),
(4,'Novela',15,'libros',2,50,800),
(5,'Atlas',38,'libros',2,7,240),
(6,'Tetera',27,'cocina',3,30,11800),
(7,'Sartén',33,'cocina',3,0,5100),
(8,'Maceta',9,'jardin',4,80,1500),
(9,'Lámpara',120,NULL,NULL,6,700);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, usuario_id INTEGER, producto_id INTEGER, cantidad INTEGER, precio REAL, total REAL, fecha TEXT, estado TEXT);
INSERT INTO pedidos VALUES
(1,1,2,1,180,180,'2024-02-10','entregado'),
(2,1,6,2,27,54,'2024-03-05','entregado'),
(3,4,4,3,15,45,'2024-04-18','pendiente'),
(4,5,3,1,60,60,'2023-12-20','entregado'),
(5,7,1,2,45,90,'2024-05-22','enviado'),
(6,5,6,1,27,27,'2024-06-02','pendiente'),
(7,8,8,5,9,45,'2024-06-15','enviado'),
(8,2,4,1,15,15,'2024-07-03','pendiente');
CREATE TABLE cuentas (id INTEGER PRIMARY KEY, titular TEXT, saldo REAL);
INSERT INTO cuentas VALUES (1,'Ana',500),(2,'Bruno',250);
`;

function cargarScript(src) {
  return new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = () => { s.remove(); mal(new Error('No se pudo descargar SQLite. Revisa tu conexión.')); };
    document.head.appendChild(s);
  });
}

export function prepararSql() {
  motor ||= (async () => {
    if (!window.initSqlJs) await cargarScript(CDN + 'sql-wasm.js');
    return window.initSqlJs({ locateFile: (f) => CDN + f });
  })().catch((e) => { motor = null; throw e; });
  return motor;
}

export async function nuevaBase() {
  const SQL = await prepararSql();
  const db = new SQL.Database();
  db.run(BASE_DE_PRACTICA);
  return db;
}

const EXPLICA = [
  [/no such table: (\S+)/i, (m) => `No existe la tabla "${m[1]}". Mira la lista de tablas.`],
  [/no such column: (\S+)/i, (m) => `No existe la columna "${m[1]}". Si la sugirió una IA, se la inventó.`],
  [/syntax error/i, () => 'Hay un error de escritura: revisa comas, comillas y el orden de las cláusulas.'],
  [/ambiguous column/i, () => 'Dos tablas tienen esa columna: di de cuál (tabla.columna).'],
  [/misuse of aggregate/i, () => 'Para filtrar por un COUNT o SUM se usa HAVING, no WHERE.']
];

export function describirError(e) {
  const mensaje = e?.message || String(e);
  const hallado = EXPLICA.find(([re]) => re.test(mensaje));
  return { nombre: 'SQL', mensaje, linea: null, explicacion: hallado ? hallado[1](mensaje.match(hallado[0])) : 'Revisa la consulta paso a paso.' };
}

/** Ejecuta un guion y devuelve las tablas de resultado y cuantas filas cambiaron. */
export async function ejecutarSql(consulta, db) {
  const propia = db || (await nuevaBase());
  try {
    const tablas = propia.exec(consulta).map((r) => ({ columnas: r.columns, filas: r.values }));
    return { tablas, cambiadas: propia.getRowsModified(), error: null };
  } catch (e) {
    return { tablas: [], cambiadas: 0, error: describirError(e) };
  } finally {
    if (!db) propia.close();
  }
}

// ---------- Radiografia de un SELECT ----------

/** Posiciones de las clausulas de primer nivel (fuera de comillas y parentesis). */
export function partirSelect(consulta) {
  const limpio = consulta.replace(/--[^\n]*/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ').trim().replace(/;+\s*$/, '');
  if (!/^select\b/i.test(limpio) || limpio.includes(';')) return null;
  const marcas = [];
  let hondo = 0, comilla = '';
  const re = /^(select|from|where|group\s+by|having|order\s+by|limit|union|intersect|except)\b/i;
  for (let i = 0; i < limpio.length; i++) {
    const c = limpio[i];
    if (comilla) { if (c === comilla) comilla = ''; continue; }
    if (c === "'" || c === '"' || c === '`') { comilla = c; continue; }
    if (c === '(') hondo++;
    else if (c === ')') hondo--;
    else if (!hondo && (i === 0 || /[\s)]/.test(limpio[i - 1]))) {
      const m = re.exec(limpio.slice(i));
      if (m) { marcas.push({ clave: m[1].toLowerCase().replace(/\s+/g, ' '), ini: i, fin: i + m[0].length }); i += m[0].length - 1; }
    }
  }
  if (marcas.some((m) => ['union', 'intersect', 'except'].includes(m.clave))) return null;
  const partes = {};
  marcas.forEach((m, k) => { partes[m.clave] = limpio.slice(m.fin, marcas[k + 1]?.ini ?? limpio.length).trim(); });
  return partes.from ? partes : null;
}

export async function radiografia(consulta) {
  const p = partirSelect(consulta);
  if (!p) return null;
  const db = await nuevaBase();
  const ver = (sql) => {
    const r = db.exec(sql)[0];
    return r ? { columnas: r.columns, filas: r.values } : { columnas: [], filas: [] };
  };
  try {
    const etapas = [];
    const desde = `FROM ${p.from}`;
    const donde = p.where ? ` WHERE ${p.where}` : '';
    const grupo = p['group by'] ? ` GROUP BY ${p['group by']}` : '';
    const teniendo = p.having ? ` HAVING ${p.having}` : '';
    const orden = p['order by'] ? ` ORDER BY ${p['order by']}` : '';
    const tope = p.limit ? ` LIMIT ${p.limit}` : '';
    const inicio = ver(`SELECT * ${desde}`);
    etapas.push({ clausula: 'FROM', texto: p.from, explica: /\bjoin\b/i.test(p.from) ? 'Primero se juntan las tablas. Aquí todavía no se ha filtrado nada.' : 'Primero se toma la tabla completa.', tabla: inicio });
    if (p.where) {
      const filtrada = ver(`SELECT * ${desde}${donde}`);
      const quedan = new Set(filtrada.filas.map((f) => JSON.stringify(f)));
      etapas.push({ clausula: 'WHERE', texto: p.where, explica: `Se revisa fila por fila: pasan ${filtrada.filas.length} de ${inicio.filas.length}.`, tabla: inicio, fuera: inicio.filas.map((f) => !quedan.has(JSON.stringify(f))) });
    }
    if (p['group by']) {
      const t = ver(`SELECT ${p['group by']}, COUNT(*) AS filas_del_grupo ${desde}${donde}${grupo}`);
      etapas.push({ clausula: 'GROUP BY', texto: p['group by'], explica: `Las filas que quedaban se amontonan en ${t.filas.length} grupos.`, tabla: t });
    }
    if (p.having) {
      const todos = ver(`SELECT ${p['group by'] || '1'}, COUNT(*) AS filas_del_grupo ${desde}${donde}${grupo}`);
      const quedan = ver(`SELECT ${p['group by'] || '1'}, COUNT(*) AS filas_del_grupo ${desde}${donde}${grupo}${teniendo}`);
      const set = new Set(quedan.filas.map((f) => JSON.stringify(f)));
      etapas.push({ clausula: 'HAVING', texto: p.having, explica: `HAVING filtra grupos enteros: quedan ${quedan.filas.length}.`, tabla: todos, fuera: todos.filas.map((f) => !set.has(JSON.stringify(f))) });
    }
    const elegido = ver(`SELECT ${p.select} ${desde}${donde}${grupo}${teniendo}`);
    etapas.push({ clausula: 'SELECT', texto: p.select, explica: 'Recién ahora se eligen y calculan las columnas que vas a ver.', tabla: elegido });
    if (p['order by']) etapas.push({ clausula: 'ORDER BY', texto: p['order by'], explica: 'Se ordena el resultado. Sin esto, el orden no está garantizado.', tabla: ver(`SELECT ${p.select} ${desde}${donde}${grupo}${teniendo}${orden}`) });
    if (p.limit) etapas.push({ clausula: 'LIMIT', texto: p.limit, explica: 'Al final se recorta el número de filas.', tabla: ver(`SELECT ${p.select} ${desde}${donde}${grupo}${teniendo}${orden}${tope}`) });
    return etapas;
  } finally {
    db.close();
  }
}
