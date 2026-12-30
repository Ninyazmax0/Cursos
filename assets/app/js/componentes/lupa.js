// Motor de La Lupa: explica codigo linea por linea y marca riesgos. Todo ocurre en el navegador.

export function detectar(codigo) {
  const t = codigo.trim();
  if (/^\s*<(!doctype|html|div|head|body|section|p|h\d|ul|form|span|a|img|script|style)\b/i.test(t)) return 'html';
  if (/^\s*(select|insert\s+into|update\s+\w+\s+set|delete\s+from|create\s+(table|index|view|trigger)|alter\s+table|drop\s+table)\b/i.test(t)) return 'sql';
  if (/^\s*(def \w+.*:\s*$|from \w[\w.]* import|import \w+\s*$|class \w+(\(.*\))?:\s*$|elif\b|print\()/m.test(t) && !/;\s*$/m.test(t)) return 'python';
  if (/\b(puts|attr_accessor|do \|\w+\||elsif|unless)\b|^\s*end\s*$/m.test(t)) return 'ruby';
  if (/\b(const|let|var|function)\b|=>|console\.|document\.|;\s*$/m.test(t)) return 'js';
  if (/^\s*(git|npm|pip|cd|mkdir|rm|sudo|curl|docker)\b/m.test(t)) return 'terminal';
  if (/^[\w\s.#:,>\-[\]="]+\{[^}]*:[^}]*\}/m.test(t)) return 'css';
  return 'python';
}

const corto = (s, n = 60) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

// Cada regla: [expresion, (coincidencia) => explicacion]. La primera que encaja gana.
const REGLAS = {
  python: [
    [/^from\s+([\w.]+)\s+import\s+(.+)$/, (m) => `Trae ${m[2]} desde el módulo ${m[1]} para usarlo aquí.`],
    [/^import\s+([\w., ]+?)(\s+as\s+(\w+))?$/, (m) => `Carga ${m[1]}${m[3] ? ` y lo llama ${m[3]}` : ''}: código que otra persona ya escribió.`],
    [/^class\s+(\w+)/, (m) => `Define ${m[1]}, un molde para crear objetos con sus datos y acciones.`],
    [/^(async\s+)?def\s+(\w+)\s*\((.*)\)/, (m) => `Define la función ${m[2]}${m[3].trim() ? `, que recibe ${m[3]}` : ', sin parámetros'}. Todavía no se ejecuta: solo queda guardada.`],
    [/^return\b\s*(.*)$/, (m) => (m[1] ? `Devuelve ${corto(m[1])} a quien llamó la función y sale de ella.` : 'Sale de la función sin devolver nada.')],
    [/^if\s+__name__\s*==/, () => 'Lo de dentro solo corre si ejecutas este archivo directamente, no si lo importas.'],
    [/^if\s+(.+):/, (m) => `Pregunta si ${corto(m[1])}. Solo entonces entra al bloque.`],
    [/^elif\s+(.+):/, (m) => `Si lo anterior no se cumplió, prueba con ${corto(m[1])}.`],
    [/^else\s*:/, () => 'Lo que se hace cuando ninguna condición anterior se cumplió.'],
    [/^for\s+(.+?)\s+in\s+(.+):/, (m) => `Repite el bloque una vez por cada elemento de ${corto(m[2])}, llamándolo ${m[1]}.`],
    [/^while\s+(.+):/, (m) => `Repite mientras ${corto(m[1])} siga siendo verdad. Algo dentro tiene que cambiarlo.`],
    [/^try\s*:/, () => 'Intenta ejecutar lo que sigue; si falla, el error se atiende más abajo.'],
    [/^except\b\s*(.*):/, (m) => (m[1] ? `Qué hacer si ocurre ${m[1]}.` : 'Atrapa cualquier error, sea cual sea.')],
    [/^finally\s*:/, () => 'Esto se ejecuta siempre, haya error o no.'],
    [/^with\s+(.+?)\s+as\s+(\w+)/, (m) => `Abre ${corto(m[1])} como ${m[2]} y lo cierra solo al terminar.`],
    [/^raise\s+(.+)/, (m) => `Provoca un error a propósito: ${corto(m[1])}.`],
    [/^assert\s+(.+)/, (m) => `Comprueba que ${corto(m[1])}. Si es falso, el programa se detiene.`],
    [/^print\s*\((.*)\)\s*$/, (m) => `Muestra en pantalla ${corto(m[1]) || 'una línea vacía'}.`],
    [/^([\w.\[\]"']+)\s*(\+|-|\*|\/)=\s*(.+)$/, (m) => `Toma el valor de ${m[1]}, le ${{ '+': 'suma', '-': 'resta', '*': 'multiplica', '/': 'divide' }[m[2]]} ${corto(m[3])} y lo guarda de nuevo.`],
    [/^(\w+)\s*=\s*\[\s*.+\s+for\s+.+\s+in\s+.+\]$/, (m) => `Construye una lista nueva en una sola línea y la guarda en ${m[1]}.`],
    [/^([\w, .\[\]"']+?)\s*=(?!=)\s*(.+)$/, (m) => `Guarda ${corto(m[2])} con el nombre ${m[1]}.`],
    [/^(pass|break|continue)$/, (m) => ({ pass: 'No hace nada; reserva el lugar.', break: 'Corta el bucle aquí.', continue: 'Salta a la siguiente vuelta del bucle.' })[m[1]]],
    [/^@(\w[\w.]*)/, (m) => `Decorador: ${m[1]} modifica o registra la función de abajo.`],
    [/^([\w.]+)\((.*)\)$/, (m) => `Llama a ${m[1]}${m[2] ? ` pasándole ${corto(m[2], 40)}` : ''}.`]
  ],
  js: [
    [/^import\s+(.+?)\s+from\s+['"](.+)['"]/, (m) => `Trae ${corto(m[1], 40)} desde ${m[2]}.`],
    [/^export\s+/, () => 'Deja esto disponible para que otros archivos lo importen.'],
    [/^(export\s+)?(async\s+)?function\s+(\w+)\s*\((.*)\)/, (m) => `Define la función ${m[3]}${m[4] ? `, que recibe ${m[4]}` : ''}${m[2] ? '. Es asíncrona: puede esperar cosas lentas' : ''}.`],
    [/^(const|let|var)\s+(\w+)\s*=\s*(async\s*)?\(?[\w\s,{}]*\)?\s*=>/, (m) => `Guarda en ${m[2]} una función flecha.`],
    [/^(const|let|var)\s+([\w{}[\], ]+?)\s*=\s*await\s+(.+)/, (m) => `Espera a que termine ${corto(m[3], 40)} y guarda la respuesta en ${m[2]}.`],
    [/^(const|let|var)\s+([\w{}[\], :]+?)\s*=\s*(.+?);?$/, (m) => `Crea ${m[2]} con el valor ${corto(m[3], 45)}. ${m[1] === 'const' ? 'No se podrá reasignar.' : m[1] === 'var' ? 'var es la forma antigua; hoy se usa let o const.' : 'Podrá cambiar.'}`],
    [/^(const|let|var)\s+(\w+)\s*;?$/, (m) => `Declara ${m[2]} sin valor todavía (undefined).`],
    [/^(}\s*)?else\s+if\s*\((.+)\)/, (m) => `Si lo anterior no, prueba con ${corto(m[2])}.`],
    [/^if\s*\((.+?)\)\s*(return\b.*)?/, (m) => `Si ${corto(m[1])}${m[2] ? `, hace: ${corto(m[2], 30)}` : ', entra al bloque'}.`],
    [/^(}\s*)?else\b/, () => 'El camino alternativo, cuando la condición fue falsa.'],
    [/^for\s*\(\s*(const|let|var)\s+(\w+)\s+of\s+(.+)\)/, (m) => `Recorre ${corto(m[3], 40)}, un elemento por vuelta, llamándolo ${m[2]}.`],
    [/^for\s*\((.+)\)/, (m) => `Bucle con contador: ${corto(m[1])}.`],
    [/^while\s*\((.+)\)/, (m) => `Repite mientras ${corto(m[1])}.`],
    [/^return\b\s*(.*?);?$/, (m) => (m[1] ? `Devuelve ${corto(m[1])} y sale de la función.` : 'Sale de la función.')],
    [/^console\.(log|error|warn)\((.*)\)/, (m) => `Escribe en la consola ${corto(m[2])}.`],
    [/^try\b/, () => 'Intenta lo que sigue; un fallo se atrapa en catch.'],
    [/^(}\s*)?catch\b/, () => 'Aquí llega cualquier error del bloque anterior.'],
    [/document\.(querySelector(All)?|getElementById)\((['"`])(.+?)\3\)/, (m) => `Busca en la página ${m[4]}.`],
    [/\.addEventListener\(\s*['"](\w+)['"]/, (m) => `Se queda escuchando: cuando ocurra «${m[1]}», ejecuta esa función.`],
    [/\bfetch\s*\((.+)\)/, (m) => `Pide datos por la red a ${corto(m[1], 40)}. Puede fallar o tardar.`],
    [/\.(map|filter|reduce|forEach|find|some|every|sort)\s*\(/, (m) => ({ map: 'Crea una lista nueva transformando cada elemento.', filter: 'Se queda solo con los elementos que cumplen la condición.', reduce: 'Combina toda la lista en un solo valor.', forEach: 'Hace algo con cada elemento.', find: 'Devuelve el primero que cumple.', some: '¿Al menos uno cumple?', every: '¿Todos cumplen?', sort: 'Ordena la lista (la modifica).' })[m[1]]],
    [/^([\w.\[\]]+)\s*(\+|-)=\s*(.+?);?$/, (m) => `${m[2] === '+' ? 'Suma' : 'Resta'} ${corto(m[3])} a ${m[1]}.`],
    [/^([\w.\[\]]+)\s*=(?!=)\s*(.+?);?$/, (m) => `Cambia ${m[1]} por ${corto(m[2], 45)}.`],
    [/^([\w.]+)\((.*)\);?$/, (m) => `Llama a ${m[1]}${m[2] ? ` con ${corto(m[2], 40)}` : ''}.`],
    [/^[)}\]]+[;,]?$/, () => 'Cierra el bloque que estaba abierto.']
  ],
  ruby: [
    [/^require(_relative)?\s+['"](.+)['"]/, (m) => `Carga la librería ${m[2]}.`],
    [/^class\s+(\w+)(\s*<\s*(\w+))?/, (m) => `Define la clase ${m[1]}${m[3] ? `, que hereda de ${m[3]}` : ''}.`],
    [/^module\s+(\w+)/, (m) => `Agrupa código bajo el nombre ${m[1]}.`],
    [/^def\s+([\w.?!=]+)\s*(\(.*\))?/, (m) => `Define el método ${m[1]}${m[2] ? ` ${m[2]}` : ''}.`],
    [/^end$/, () => 'Cierra el bloque que estaba abierto.'],
    [/^(if|unless)\s+(.+)/, (m) => (m[1] === 'if' ? `Si ${corto(m[2])}, entra.` : `A menos que ${corto(m[2])}: entra solo si es falso.`)],
    [/^elsif\s+(.+)/, (m) => `Si no, prueba con ${corto(m[1])}.`],
    [/^else$/, () => 'El camino alternativo.'],
    [/\.(each|map|select|reject|times|reduce|upto)\b.*?(\|(.+?)\|)?/, (m) => `${{ each: 'Recorre cada elemento', map: 'Transforma cada elemento en una lista nueva', select: 'Se queda con los que cumplen', reject: 'Descarta los que cumplen', times: 'Repite varias veces', reduce: 'Acumula en un solo valor', upto: 'Cuenta hacia arriba' }[m[1]]}${m[3] ? `, llamándolo ${m[3]}` : ''}.`],
    [/^(puts|print|p)\s+(.+)/, (m) => `Muestra ${corto(m[2])}.`],
    [/^attr_(accessor|reader|writer)\s+(.+)/, (m) => `Crea métodos para ${m[1] === 'reader' ? 'leer' : m[1] === 'writer' ? 'escribir' : 'leer y escribir'} ${m[2]}.`],
    [/^rescue\b\s*(.*)/, (m) => `Qué hacer si ocurre ${m[1] || 'un error'}.`],
    [/^return\b\s*(.*)/, (m) => `Devuelve ${corto(m[1] || 'nil')}.`],
    [/^(@?\w+)\s*=\s*(.+)/, (m) => `Guarda ${corto(m[2])} en ${m[1]}${m[1].startsWith('@') ? ' (dato del objeto)' : ''}.`]
  ],
  sql: [
    [/^select\s+(.+)/i, (m) => `Elige qué columnas ver: ${corto(m[1])}.`],
    [/^from\s+(.+)/i, (m) => `De qué tabla salen los datos: ${corto(m[1])}.`],
    [/^(left|right|inner|full)?\s*(outer\s+)?join\s+(\S+)/i, (m) => `Pega la tabla ${m[3]}${/left/i.test(m[1] || '') ? ' conservando todas las filas de la izquierda' : ''}.`],
    [/^on\s+(.+)/i, (m) => `La regla para emparejar filas: ${corto(m[1])}.`],
    [/^where\s+(.+)/i, (m) => `Filtra fila por fila: solo pasan las que cumplen ${corto(m[1])}.`],
    [/^(and|or)\s+(.+)/i, (m) => `${m[1].toLowerCase() === 'and' ? 'Además' : 'O bien'}: ${corto(m[2])}.`],
    [/^group\s+by\s+(.+)/i, (m) => `Junta las filas en grupos según ${corto(m[1])}.`],
    [/^having\s+(.+)/i, (m) => `Filtra grupos enteros: ${corto(m[1])}.`],
    [/^order\s+by\s+(.+)/i, (m) => `Ordena el resultado por ${corto(m[1])}.`],
    [/^limit\s+(.+)/i, (m) => `Devuelve como mucho ${m[1]} filas.`],
    [/^insert\s+into\s+(\S+)/i, (m) => `Agrega filas nuevas a ${m[1]}.`],
    [/^values\b/i, () => 'Los valores que se insertan, en el orden de las columnas.'],
    [/^update\s+(\S+)/i, (m) => `Va a modificar filas de ${m[1]}.`],
    [/^set\s+(.+)/i, (m) => `Los cambios: ${corto(m[1])}.`],
    [/^delete\s+from\s+(\S+)/i, (m) => `Borra filas de ${m[1]}.`],
    [/^create\s+table\s+(\S+)/i, (m) => `Crea la tabla ${m[1]}.`],
    [/^drop\s+table\s+(\S+)/i, (m) => `Elimina la tabla ${m[1]} con todo dentro.`]
  ],
  html: [
    [/^<!doctype/i, () => 'Avisa al navegador que es HTML moderno.'],
    [/^<!--/, () => 'Comentario: no se ve en la página.'],
    [/^<\/(\w+)>/, (m) => `Cierra <${m[1]}>.`],
    [/^<script[^>]*src=["']([^"']+)/i, (m) => `Carga y ejecuta código desde ${m[1]}.`],
    [/^<a\s[^>]*href=["']([^"']*)/i, (m) => `Un enlace que lleva a ${m[1] || '(ningún lado)'}.`],
    [/^<img\s[^>]*src=["']([^"']*)/i, (m) => `Muestra la imagen ${corto(m[1], 40)}.`],
    [/^<input[^>]*type=["'](\w+)/i, (m) => `Un campo de tipo ${m[1]}.`],
    [/^<(\w+)/, (m) => `${{ html: 'La raíz de la página', head: 'Datos sobre la página (no se ven)', body: 'Lo que sí se ve', title: 'El nombre de la pestaña', meta: 'Información para el navegador', link: 'Conecta un archivo externo, como estilos', style: 'Reglas de apariencia', script: 'Código JavaScript', h1: 'El título principal', h2: 'Un subtítulo', h3: 'Un subtítulo menor', p: 'Un párrafo', ul: 'Una lista sin números', ol: 'Una lista numerada', li: 'Un elemento de la lista', div: 'Una caja para agrupar', span: 'Un trozo de texto marcado', form: 'Un formulario', button: 'Un botón', label: 'El nombre visible de un campo', table: 'Una tabla', tr: 'Una fila', td: 'Una celda', th: 'Una celda de encabezado', header: 'La cabecera', nav: 'La navegación', main: 'El contenido principal', section: 'Una sección', article: 'Un contenido independiente', footer: 'El pie' }[m[1].toLowerCase()] || `Un elemento <${m[1]}>`}.`]
  ],
  css: [
    [/^@media\s+(.+?)\s*\{?$/, (m) => `Estas reglas solo valen cuando ${m[1]}.`],
    [/^([^{}:]+|[^{}]+:(hover|focus|active)[^{}]*)\{$/, (m) => `Empiezan las reglas para: ${m[1].trim()}.`],
    [/^([\w-]+)\s*:\s*([^;]+);?/, (m) => `Fija ${m[1]} en ${m[2]}.`],
    [/^\}$/, () => 'Fin de las reglas de ese selector.']
  ],
  terminal: [
    [/^git\s+(\w+)/, (m) => `Git: ${{ clone: 'copia un repositorio', add: 'prepara cambios', commit: 'guarda un punto de regreso', push: 'sube tus commits', pull: 'trae cambios ajenos', status: 'muestra qué cambió', diff: 'muestra las diferencias', reset: 'deshace; puede perder trabajo', checkout: 'cambia de rama o restaura archivos' }[m[1]] || m[1]}.`],
    [/^(npm|pip)\s+(i|install)\s+(.*)/, (m) => `Descarga e instala ${m[3] || 'las dependencias del proyecto'}. Es código de terceros.`],
    [/^(sudo\s+)?rm\s+(.*)/, (m) => `Borra ${m[2]}. No va a la papelera.`],
    [/^cd\s+(.*)/, (m) => `Entra en la carpeta ${m[1]}.`],
    [/^mkdir\s+(.*)/, (m) => `Crea la carpeta ${m[1]}.`],
    [/^curl\s+(.*)/, (m) => `Hace una petición web: ${corto(m[1])}.`]
  ]
};

const RIESGOS = [
  [/\beval\s*\(|\bexec\s*\(/, 'alto', 'Ejecuta texto como código. Si ese texto viene de fuera, cualquiera puede correr lo que quiera.', ['python', 'js', 'ruby']],
  [/\.innerHTML\s*=(?!\s*['"`]\s*['"`])|insertAdjacentHTML|document\.write/, 'alto', 'Mete texto como HTML. Si viene del usuario, puede inyectar código en la página. Usa textContent.', ['js', 'html']],
  [/(["'`])\s*(select|insert|update|delete)\b[^"'`]*\1\s*\+|(select|insert|update|delete)\b.*(\$\{|#\{|\{\w+\}|" *\+|' *\+|%s["'] *%)/i, 'alto', 'Arma SQL pegando texto: riesgo de inyección. Usa consultas con parámetros.', ['python', 'js', 'ruby']],
  [/(password|passwd|contrase|secret|api[_-]?key|token)\w*["']?\s*[:=]\s*["'][^"']{6,}["']/i, 'alto', 'Parece haber un secreto escrito en el código. Sácalo de aquí y, si ya se publicó, cámbialo.'],
  [/sk_live_|AKIA[0-9A-Z]{12}|ghp_[A-Za-z0-9]{20}|-----BEGIN [A-Z ]*PRIVATE KEY/, 'alto', 'Esto tiene forma de clave real. No la compartas; revócala si ya salió.'],
  [/^\s*except\s*:\s*$|except\s+Exception\s*:\s*\n\s*pass|catch\s*\(\w*\)\s*\{\s*\}/m, 'medio', 'Atrapa todos los errores y puede esconderlos. Atrapa solo lo que sabes manejar.'],
  [/\bdelete\s+from\s+\w+\s*;?\s*$/im, 'alto', 'DELETE sin WHERE borra todas las filas.', ['sql']],
  [/\bupdate\s+\w+\s+set\b(?![\s\S]*\bwhere\b)/i, 'alto', 'UPDATE sin WHERE cambia todas las filas.', ['sql']],
  [/\bdrop\s+(table|database)\b|\btruncate\s+table\b/i, 'alto', 'Elimina datos de forma permanente.', ['sql', 'python', 'js']],
  [/\brm\s+-\w*r\w*f|\brm\s+-\w*f\w*r|shutil\.rmtree|rimraf|Remove-Item\b.*-Recurse/i, 'alto', 'Borra carpetas enteras sin preguntar. Comprueba dos veces la ruta.'],
  [/shell\s*=\s*True|os\.system\(|child_process/, 'medio', 'Ejecuta comandos del sistema. Con datos de fuera es muy peligroso.'],
  [/pickle\.loads?\(|yaml\.load\((?![^)]*Safe)/, 'medio', 'Cargar datos así puede ejecutar código escondido en ellos.', ['python']],
  [/verify\s*=\s*False|rejectUnauthorized\s*:\s*false/, 'alto', 'Desactiva la comprobación del certificado: cualquiera puede hacerse pasar por el servidor.'],
  [/(src|href|fetch\(|get\()\s*=?\s*["']http:\/\/(?!localhost|127\.)/, 'medio', 'Usa http sin cifrar: lo que viaje se puede leer o cambiar.'],
  [/allow\s+(read\s*,\s*)?write\s*:\s*if\s+true/, 'alto', 'Cualquiera en internet puede escribir en la base de datos.'],
  [/while\s+True\s*:|while\s*\(\s*true\s*\)|^\s*loop\s+do/m, 'aviso', 'Bucle infinito a propósito: asegúrate de que haya un break.'],
  [/curl\b[^|\n]*\|\s*(sudo\s+)?(ba)?sh|iwr\b[^|\n]*\|\s*iex/i, 'alto', 'Descarga un guion y lo ejecuta sin que lo leas.']
];

function preguntas(codigo, lenguaje) {
  const q = [];
  if (/\bfor\b|\beach\b|\.map\(/.test(codigo)) q.push('¿Qué pasa si la lista llega vacía?');
  if (/\[\s*0\s*\]|\[\s*-1\s*\]|len\(\w+\)\s*-\s*1/.test(codigo)) q.push('Se toma una posición concreta: ¿existe siempre?');
  if (/\s\/\s|\/\s*len\(|\/=/.test(codigo) && lenguaje !== 'html' && lenguaje !== 'css') q.push('Hay una división: ¿puede ser cero el de abajo?');
  if (/int\(|float\(|Number\(|parseInt|\.to_i/.test(codigo)) q.push('¿Qué pasa si el texto no es un número?');
  if (/fetch\(|requests\.|open\(|File\.|readFile/.test(codigo)) q.push('Depende de la red o de un archivo: ¿qué pasa si no está?');
  if (/[<>]=?\s*\d+/.test(codigo)) q.push('Mira el número de la comparación: ¿el valor exacto debe entrar o quedarse fuera?');
  if (/\b(def|function)\b|=>/.test(codigo)) q.push('¿Con qué datos probarías la función para intentar romperla?');
  if (lenguaje === 'sql' && /\bwhere\b/i.test(codigo)) q.push('¿Qué pasa con las filas donde esa columna es NULL?');
  if (lenguaje === 'html') q.push('¿Se entiende la página sin ver las imágenes ni el color?');
  q.push('¿Podrías contarle a alguien, sin mirar, qué hace esto?');
  return [...new Set(q)].slice(0, 5);
}

export function analizar(codigo, lenguaje = detectar(codigo)) {
  const reglas = REGLAS[lenguaje] || [];
  const comentario = { python: /^#\s?(.*)/, ruby: /^#\s?(.*)/, js: /^(\/\/|\/\*|\*)\s?(.*)/, sql: /^--\s?(.*)/, css: /^(\/\*|\*)(.*)/, terminal: /^#\s?(.*)/ }[lenguaje];
  const lineas = codigo.replace(/\r/g, '').split('\n').map((original, i) => {
    let t = original.trim();
    if (!t) return { n: i + 1, texto: original, explica: '' };
    if (comentario?.test(t)) return { n: i + 1, texto: original, explica: 'Comentario para personas; la máquina lo ignora.', comentario: true };
    if (lenguaje === 'js') t = t.replace(/\s*\/\/.*$/, '').replace(/\s*\{$/, (m) => m);
    for (const [re, fn] of reglas) {
      const m = re.exec(t);
      if (m) return { n: i + 1, texto: original, explica: fn(m) };
    }
    return { n: i + 1, texto: original, explica: '' };
  });
  const riesgos = [];
  for (const [re, nivel, texto, solo] of RIESGOS) {
    if (solo && !solo.includes(lenguaje)) continue;
    const m = re.exec(codigo);
    if (m) riesgos.push({ nivel, texto, linea: codigo.slice(0, m.index + (m[0].startsWith('\n') ? 1 : 0)).split('\n').length });
  }
  riesgos.sort((a, b) => ['alto', 'medio', 'aviso'].indexOf(a.nivel) - ['alto', 'medio', 'aviso'].indexOf(b.nivel));
  return { lenguaje, lineas, riesgos, preguntas: preguntas(codigo, lenguaje) };
}

// ---------- Palabras del diccionario de la academia ----------
let diccionario = null;
export function cargarDiccionario() {
  diccionario ||= new Promise((ok) => {
    if (window.globalDictionary) return ok(window.globalDictionary);
    const s = document.createElement('script');
    s.src = new URL('../../../js/dictionaries.js', import.meta.url).href;
    s.onload = () => ok(window.globalDictionary || {});
    s.onerror = () => ok({});
    document.head.appendChild(s);
  });
  return diccionario;
}

export async function palabrasDe(codigo, lenguaje) {
  const todo = await cargarDiccionario();
  const dic = todo[{ js: 'web', html: 'web', css: 'web', sql: 'database' }[lenguaje] || lenguaje] || {};
  const limpio = codigo.replace(/"[^"\n]*"|'[^'\n]*'/g, '""');
  const hallados = [];
  for (const [palabra, ficha] of Object.entries(dic)) {
    if (palabra.length < 2) continue;
    const escapada = palabra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = /^\w/.test(palabra) ? new RegExp(`(^|[^\\w.-])${escapada}(?![\\w-])`, lenguaje === 'sql' ? 'i' : '') : new RegExp(escapada);
    if (re.test(limpio)) hallados.push({ palabra, ...ficha });
    if (hallados.length >= 16) break;
  }
  return hallados;
}
