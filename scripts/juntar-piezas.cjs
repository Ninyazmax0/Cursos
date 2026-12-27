// Junta los .svg de assets/app/piezas en assets/app/js/arte/piezas.js, que es lo que
// carga la app (una sola descarga en vez de una por pieza).
// server.js lo hace solo cuando cambia una pieza. A mano: node scripts/juntar-piezas.cjs
const fs = require('fs');
const path = require('path');

const CARPETA = path.join(__dirname, '../assets/app/piezas');
const SALIDA = path.join(__dirname, '../assets/app/js/arte/piezas.js');

const archivos = () => fs.readdirSync(CARPETA).filter((a) => a.endsWith('.svg')).sort();

/** Deja solo el dibujo: fuera los estilos y degradados que son para verla suelta. */
function limpiar(texto) {
  const dentro = /<svg\b[^>]*>([\s\S]*)<\/svg>/.exec(texto);
  if (!dentro) return null;
  return dentro[1]
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style\b[\s\S]*?<\/style>/g, '')
    .replace(/<defs\b[^>]*data-muestra[\s\S]*?<\/defs>/g, '')
    .replace(/<metadata\b[\s\S]*?<\/metadata>/g, '')
    .replace(/ id="pieza"/g, '')
    .replace(/>\s+</g, '><')
    .replace(/<(path|circle|ellipse|rect|stop|use)\b([^<>]*?)(?<!\/)><\/\1>/g, '<$1$2/>')
    .trim();
}

function juntar() {
  const piezas = {}, notas = {};
  for (const archivo of archivos()) {
    const nombre = archivo.slice(0, -4);
    const texto = fs.readFileSync(path.join(CARPETA, archivo), 'utf8');
    const dibujo = limpiar(texto);
    if (dibujo === null) throw new Error(`${archivo} no parece un SVG`);
    piezas[nombre] = dibujo;
    const nota = /<!--\s*[\w-]+:\s*([\s\S]*?)-->/.exec(texto);
    notas[nombre] = nota ? nota[1].trim() : '';
  }
  const objeto = (o) => '{\n' + Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}';
  fs.writeFileSync(SALIDA,
    '// GENERADO por scripts/juntar-piezas.cjs: no editar. Los dibujos estan en assets/app/piezas/*.svg\n' +
    `export const PIEZAS = ${objeto(piezas)};\n\nexport const NOTAS = ${objeto(notas)};\n`);
  return archivos().length;
}

/** Vuelve a juntar solo si alguna pieza se cambio, se agrego o se borro. */
function juntarSiCambio() {
  const hecho = fs.existsSync(SALIDA) ? fs.statSync(SALIDA).mtimeMs : 0;
  const rutas = [CARPETA, ...archivos().map((a) => path.join(CARPETA, a))];
  if (rutas.some((r) => fs.statSync(r).mtimeMs > hecho)) juntar();
}

module.exports = { juntar, juntarSiCambio };
if (require.main === module) console.log(`${juntar()} piezas juntadas en ${path.relative(process.cwd(), SALIDA)}`);
