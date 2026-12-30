// Catalogo de cursos: que hay, donde vive en el mundo y como se carga cada uno.

import { CAZAS, SIN_ADIVINA } from '../../contenido/cazas.js';

export const CURSOS = [
  { id: 'intro', nombre: 'Lógica desde cero', corto: 'Lógica', lugar: 'El Camino de los Torii', escena: 'intro', icono: 'puerta', color: '--farol', llave: 'introProgress', niveles: 9,
    resumen: 'Pensar en pasos antes de escribir una sola línea. El punto de partida.' },
  { id: 'ia', nombre: 'Entiende a la IA', corto: 'IA', lugar: 'La Sala del Espejo', escena: 'ia', icono: 'espejo', color: '--glicina', llave: 'iaProgress', niveles: 10,
    resumen: 'Qué hace la IA cuando te escribe código, dónde se equivoca y cómo revisarla.' },
  { id: 'web', nombre: 'HTML, CSS y JavaScript', corto: 'Web', lugar: 'La Calle de los Letreros', escena: 'web', icono: 'globo', color: '--cian', llave: 'webProgress', niveles: 20,
    resumen: 'Cómo está hecha una página, cómo se viste y cómo reacciona.' },
  { id: 'python', nombre: 'Python', corto: 'Python', lugar: 'El Jardín de la Serpiente', escena: 'python', icono: 'serpiente', color: '--jade', llave: 'pythonProgress', niveles: 105,
    resumen: 'Veinte niveles de base, cinco proyectos de verdad y cuatro rutas: automatizar, datos, web e ingeniería.' },
  { id: 'ruby', nombre: 'Ruby', corto: 'Ruby', lugar: 'La Mina de los Rubíes', escena: 'ruby', icono: 'gema', color: '--sello', llave: 'rubyProgress', niveles: 20,
    resumen: 'Un lenguaje que se lee casi como una frase. Bloques, clases y estilo.' },
  { id: 'database', nombre: 'Bases de datos y SQL', corto: 'SQL', lugar: 'El Gran Archivo', escena: 'sql', icono: 'base', color: '--oro', llave: 'databaseProgress', niveles: 20,
    resumen: 'Preguntarle cosas a los datos con SQL, y un anexo sobre Firebase.' }
];

export const cursoPorId = (id) => CURSOS.find((c) => c.id === id) || null;

// ---------- Deteccion de lenguaje de un ejemplo ----------
export function lenguajeDe(curso, codigo = '') {
  const t = codigo.trim();
  if (curso === 'python') return 'python';
  if (curso === 'ruby') return 'ruby';
  if (curso === 'database') return /^\s*(--.*\n\s*)*(select|insert|update|delete|create|alter|drop|begin|with)\b/i.test(t) ? 'sql' : 'js';
  if (t.startsWith('<')) return 'html';
  if (/\b(const|let|var|function|console\.|=>)/.test(t)) return 'js';
  if (/[.#]?[\w-]+\s*\{[^}]*:[^}]*\}/.test(t) || /^\s*[.#@:]?[\w-]+[^\n{]*\{/.test(t)) return 'css';
  if (/<\/?[a-z][^>]*>/i.test(t)) return 'html';
  return curso === 'intro' ? 'texto' : 'js';
}

const ficha = (curso) => (c) => ({
  titulo: c.title || '',
  html: c.dialogo || c.content || '',
  codigo: c.codigo || '',
  diagrama: c.diagrama || '',
  clave: c.clave || '',
  voz: c.voz || '',
  lenguaje: c.codigo ? lenguajeDe(curso, c.codigo) : '',
  pasos: (c.tourSteps || []).map((p) => ({ texto: p.text, linea: p.line }))
});

const preguntas = (lista) => (lista || [])
  .filter((q) => q && q.question && Array.isArray(q.options))
  .map((q) => ({ pregunta: q.question, opciones: q.options.map(String), respuesta: String(q.answer) }));

function nivelDe(curso, crudo, idx, extra = {}) {
  return {
    curso,
    idx,
    id: String(idx + 1),
    titulo: String(crudo.title || `Nivel ${idx + 1}`).replace(/^Nivel \d+:\s*/i, ''),
    fichas: (crudo.lesson || []).map(ficha(curso)),
    quiz: preguntas(crudo.quiz),
    ...extra
  };
}

// Cada seccion es una cadena de desbloqueo propia cuando `independiente` es true.
function secciones(lista) {
  return lista.map(([titulo, niveles, extra = {}]) => ({ titulo, niveles, ...extra }));
}

async function cargarSimple(id, archivo, cortes) {
  const [datos, retos] = await Promise.all([
    import(`../../contenido/${archivo}.js`).then((m) => m.default),
    import('../../contenido/retos.js').then((m) => m.RETOS[id] || {})
  ]);
  const niveles = datos.niveles.map((n, i) => nivelDe(id, n, i, { reto: retos[i] || null }));
  const trozos = cortes.map(([titulo, indices, extra]) => [titulo, indices.map((i) => niveles[i]).filter(Boolean), extra]);
  return { secciones: secciones(trozos), practica: datos.practica || [] };
}

const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const CARGADORES = {
  intro: async () => {
    const [curso, propias] = await Promise.all([
      cargarSimple('intro', 'intro', [['Pensar como programador', rango(0, 8)]]),
      import('../../contenido/intro-quiz.js').then((m) => m.default)
    ]);
    curso.secciones[0].niveles.forEach((n) => { if (propias[n.idx]) n.quiz = propias[n.idx]; });
    return curso;
  },
  web: () => cargarSimple('web', 'web', [['HTML: la estructura', rango(0, 5)], ['CSS: la apariencia', rango(6, 10)], ['Tailwind', rango(11, 13)], ['JavaScript: la conducta', rango(14, 18)], ['Proyecto final', [19]]]),
  ruby: () => cargarSimple('ruby', 'ruby', [['Primeros pasos', rango(0, 5)], ['Colecciones y bloques', rango(6, 12)], ['Objetos y oficio', rango(13, 19)]]),
  // SQL primero: Firebase quedaba antes del primer SELECT y confundia.
  database: () => cargarSimple('database', 'database', [
    ['Preguntar con SQL', [0, ...rango(4, 9)]], ['Relacionar y afinar', [...rango(10, 15), 18, 19]],
    ['Anexo: Firebase', [1, 2, 3, 16, 17], { independiente: true }]
  ]),
  ia: async () => {
    const m = await import('../../contenido/ia.js');
    const niveles = m.default.map((n, i) => ({ curso: 'ia', idx: i, id: String(i + 1), ...n }));
    return { secciones: secciones([['Entender antes de confiar', niveles.slice(0, 5)], ['Revisar como alguien que sabe', niveles.slice(5)]]), practica: [] };
  },
  python: async () => {
    const [{ TRACKS }, { VOZ_LINES }] = await Promise.all([
      import('../../../js/curso/tracks/index.js'),
      import('../../../js/curso/voz-data.js')
    ]);
    const lista = TRACKS.map((ruta, r) => {
      // Lumen tiene una frase propia para cada ficha, en el mismo orden.
      const conVoz = (l) => ({ ...l, lesson: l.lesson.map((c, k) => ({ ...c, voz: VOZ_LINES[l.id]?.[k] || c.voz || '' })) });
      const niveles = ruta.levels.map((l, i) => nivelDe('python', conVoz(l), i, {
        id: r === 0 ? String(i + 1) : l.id,
        ruta: r === 0 ? null : l.id,
        reto: l.challenge || null,
        examen: l.isExam ? l.exam : null,
        escena: l.escena || null,
        llevar: l.llevar || null
      }));
      return [ruta.title, niveles, { independiente: true, descripcion: ruta.tagline, clave: ruta.id }];
    });
    return { secciones: secciones(lista), practica: [] };
  }
};

const cache = new Map();

export function cargarCurso(id) {
  if (!cursoPorId(id)) return Promise.reject(new Error('Curso desconocido'));
  if (!cache.has(id)) {
    cache.set(id, CARGADORES[id]().then((c) => {
      const niveles = c.secciones.flatMap((s) => s.niveles);
      for (const n of niveles) {
        const llave = `${id}:${n.ruta || n.id}`;
        n.caza ||= CAZAS[llave] || null;
        n.sinAdivina = SIN_ADIVINA.has(llave);
      }
      // cadena de desbloqueo: cada nivel apunta al anterior de su cadena
      let anterior = null;
      for (const s of c.secciones) {
        if (s.independiente) anterior = null;
        for (const n of s.niveles) { n.anterior = anterior; anterior = n; }
      }
      return { ...cursoPorId(id), ...c, todos: niveles, porId: new Map(niveles.map((n) => [n.id, n])) };
    }).catch((e) => { cache.delete(id); throw e; }));
  }
  return cache.get(id);
}
