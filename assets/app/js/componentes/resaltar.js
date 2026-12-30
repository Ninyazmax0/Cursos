// Coloreado de sintaxis pequeno y suficiente para ensenar.
import { esc } from '../ui.js';

const PALABRAS = {
  python: 'and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield match case',
  js: 'async await break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield',
  ruby: 'alias and begin break case class def defined? do else elsif end ensure false for if in module next nil not or redo rescue retry return self super then true undef unless until when while yield require attr_accessor attr_reader puts',
  sql: 'select from where group by having order limit offset insert into values update set delete create table drop alter join inner left right full outer on as and or not null is in between like distinct union all exists primary key foreign references index view begin commit rollback transaction savepoint asc desc count sum avg min max int integer text varchar decimal real if then case when end trigger procedure function returns',
  texto: 'SI ENTONCES SINO FIN MIENTRAS PARA HACER IMPRIMIR LEER Y O NO VERDADERO FALSO FUNCION RETORNAR'
};
const CONJUNTO = Object.fromEntries(Object.entries(PALABRAS).map(([k, v]) => [k, new Set(v.split(' '))]));

const REGLAS = {
  python: /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rbf]{0,2}"(?:\\.|[^"\\\n])*"?|[rbf]{0,2}'(?:\\.|[^'\\\n])*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_À-ɏ][\wÀ-ɏ]*)(?=\s*\()|([A-Za-z_À-ɏ][\wÀ-ɏ]*)|([+\-*/%=<>!&|^~]+)/g,
  js: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|([+\-*/%=<>!&|^~?]+)/g,
  ruby: /(#(?!\{)[^\n]*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|:[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*[?!]?)(?=\s*\()|(@?[A-Za-z_]\w*[?!]?)|([+\-*/%=<>!&|^~]+)/g,
  sql: /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*'?|"[^"]*"?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)|([+\-*/%=<>!|]+)/g,
  texto: /((?:\/\/|#)[^\n]*)|("[^"\n]*"?|'[^'\n]*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-zÀ-ɏ_][\wÀ-ɏ]*)(?=\s*\()|([A-Za-zÀ-ɏ_][\wÀ-ɏ]*)|([+\-*/%=<>!]+)/g
};

const span = (clase, t) => `<span class="tk-${clase}">${esc(t)}</span>`;

function generico(codigo, lenguaje) {
  const re = new RegExp(REGLAS[lenguaje] || REGLAS.js);
  const claves = CONJUNTO[lenguaje] || CONJUNTO.js;
  let salida = '', ultimo = 0, m;
  while ((m = re.exec(codigo))) {
    salida += esc(codigo.slice(ultimo, m.index));
    ultimo = re.lastIndex;
    const [todo, com, cad, num, fun, id, op] = m;
    if (com) salida += span('c', com);
    else if (cad) salida += span('s', cad);
    else if (num) salida += span('n', num);
    else if (fun || id) {
      const palabra = fun || id;
      const esClave = lenguaje === 'sql' ? claves.has(palabra.toLowerCase()) : claves.has(palabra);
      salida += esClave ? span('k', palabra) : fun ? span('f', palabra) : /^[A-Z][a-z]/.test(palabra) ? span('a', palabra) : esc(palabra);
    } else if (op) salida += span('o', op);
    else salida += esc(todo);
    if (m.index === re.lastIndex) re.lastIndex++;
  }
  return salida + esc(codigo.slice(ultimo));
}

function marcado(codigo) {
  const re = /(<!--[\s\S]*?-->)|(<\/?)([\w!-]+)((?:[^<>"']|"[^"]*"|'[^']*')*)(\/?>)/g;
  let salida = '', ultimo = 0, m;
  while ((m = re.exec(codigo))) {
    salida += esc(codigo.slice(ultimo, m.index));
    ultimo = re.lastIndex;
    if (m[1]) { salida += span('c', m[1]); continue; }
    const atributos = m[4].replace(/([\w:-]+)(\s*=\s*)("[^"]*"|'[^']*'|\{h\d\})?|("[^"]*"|'[^']*')|([^\w"']+|[\w-]+)/g,
      (todo, nombre, igual, valor, cad, resto) => nombre ? span('a', nombre) + esc(igual || '') + (valor ? span('s', valor) : '') : cad ? span('s', cad) : esc(resto ?? todo));
    salida += span('o', m[2]) + span('t', m[3]) + atributos + span('o', m[5]);
  }
  return salida + esc(codigo.slice(ultimo));
}

function estilos(codigo) {
  const re = /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(@[\w-]+)|([\w-]+)(?=\s*:[^{}]*(?:;|\}|$))|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?)|([{};:,>])/gm;
  let salida = '', ultimo = 0, m;
  while ((m = re.exec(codigo))) {
    salida += esc(codigo.slice(ultimo, m.index));
    ultimo = re.lastIndex;
    const [, com, cad, arroba, prop, num, punto] = m;
    salida += com ? span('c', com) : cad ? span('s', cad) : arroba ? span('k', arroba) : prop ? span('f', prop) : num ? span('n', num) : span('o', punto);
  }
  return salida + esc(codigo.slice(ultimo));
}

export function resaltar(codigo = '', lenguaje = 'js') {
  if (lenguaje === 'html') return marcado(codigo);
  if (lenguaje === 'css') return estilos(codigo);
  return generico(codigo, lenguaje);
}

/** Separa el HTML coloreado en lineas sin romper etiquetas. */
export function lineasResaltadas(codigo, lenguaje) {
  const html = resaltar(codigo, lenguaje);
  const lineas = [];
  let abierta = '';
  for (const trozo of html.split('\n')) {
    let linea = abierta + trozo;
    const tags = linea.match(/<span class="[^"]*">|<\/span>/g) || [];
    const pila = [];
    for (const t of tags) { if (t === '</span>') pila.pop(); else pila.push(t); }
    linea += '</span>'.repeat(pila.length);
    abierta = pila.join('');
    lineas.push(linea);
  }
  return lineas;
}

/** Bloque de codigo numerado. `clases` = {numeroDeLinea: 'marcada'|'mala'|'buena'} */
export function bloqueCodigo(codigo, lenguaje, { clases = {}, pulsable = false, numeros = true } = {}) {
  const etiqueta = pulsable ? 'button type="button"' : 'div';
  const cierre = pulsable ? 'button' : 'div';
  return `<div class="codigo" data-lenguaje="${esc(lenguaje)}"><pre>${lineasResaltadas(codigo.replace(/\n+$/, ''), lenguaje)
    .map((l, i) => `<${etiqueta} class="ln ${clases[i + 1] || ''}" data-linea="${i + 1}">${numeros ? `<em>${i + 1}</em>` : ''}<span>${l || ' '}</span></${cierre}>`).join('')}</pre></div>`;
}
