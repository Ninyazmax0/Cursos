// Visor 3D propio, sin librerias: lee los .glb modelados con Sculta y los pinta como dibujo
// animado (bandas de luz y contorno de tinta) para que convivan con los dibujos 2D.

const cache = new Map();

export function cargarModelo(url) {
  if (!cache.has(url)) {
    cache.set(url, fetch(url)
      .then((r) => { if (!r.ok) throw new Error(`No se pudo cargar ${url} (${r.status})`); return r.arrayBuffer(); })
      .then(leerGlb)
      .catch((e) => { cache.delete(url); throw e; }));
  }
  return cache.get(url);
}

/* ---------- Matrices (por columnas) ---------- */
const resta = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unidad = (a) => { const m = Math.hypot(...a) || 1; return [a[0] / m, a[1] / m, a[2] / m]; };

function multiplicar(a, b) {
  const o = new Array(16);
  for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) o[c * 4 + f] = a[f] * b[c * 4] + a[4 + f] * b[c * 4 + 1] + a[8 + f] * b[c * 4 + 2] + a[12 + f] * b[c * 4 + 3];
  return o;
}

export const mat4 = {
  identidad: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  cadena: (...ms) => ms.reduce(multiplicar),
  mover: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  escalar: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  girarX: (a) => [1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1],
  girarY: (a) => [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1],
  girarZ: (a) => [Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  perspectiva(campo, aspecto, cerca, lejos) {
    const f = 1 / Math.tan(campo / 2), d = 1 / (cerca - lejos);
    return [f / aspecto, 0, 0, 0, 0, f, 0, 0, 0, 0, (lejos + cerca) * d, -1, 0, 0, 2 * lejos * cerca * d, 0];
  },
  mirar(ojo, centro) {
    const z = unidad(resta(ojo, centro)), x = unidad(cruz([0, 1, 0], z)), y = cruz(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -punto(x, ojo), -punto(y, ojo), -punto(z, ojo), 1];
  },
  aplicar: (m, [x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]
};

/* ---------- Lectura del .glb ---------- */
const aSrgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

function matrizDeNodo(nodo) {
  if (nodo.matrix) return nodo.matrix;
  const [x, y, z, w] = nodo.rotation || [0, 0, 0, 1];
  const giro = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0, 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0,
    2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0, 0, 0, 0, 1];
  return mat4.cadena(mat4.mover(...(nodo.translation || [0, 0, 0])), giro, mat4.escalar(...(nodo.scale || [1, 1, 1])));
}

/** Normales promediadas por posicion: el contorno queda continuo aunque haya aristas vivas. */
function normalesSuaves(pos, nor) {
  const suma = new Map();
  const llave = (i) => `${Math.round(pos[i] * 400)},${Math.round(pos[i + 1] * 400)},${Math.round(pos[i + 2] * 400)}`;
  for (let i = 0; i < pos.length; i += 3) {
    const k = llave(i);
    const s = suma.get(k) || suma.set(k, [0, 0, 0]).get(k);
    s[0] += nor[i]; s[1] += nor[i + 1]; s[2] += nor[i + 2];
  }
  const out = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 3) out.set(unidad(suma.get(llave(i))), i);
  return out;
}

export function leerGlb(buffer) {
  const v = new DataView(buffer);
  if (v.getUint32(0, true) !== 0x46546c67) throw new Error('El modelo no es un archivo .glb');
  const largo = v.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, largo)));
  const bin = 20 + largo + 8;
  const COMPONENTES = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
  const TIPOS = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
  const leer = (i) => {
    const a = json.accessors[i], vista = json.bufferViews[a.bufferView];
    const T = TIPOS[a.componentType], cada = COMPONENTES[a.type], bytes = cada * T.BYTES_PER_ELEMENT;
    const inicio = bin + (vista.byteOffset || 0) + (a.byteOffset || 0);
    const paso = vista.byteStride || bytes;
    if (paso === bytes) return new T(buffer.slice(inicio, inicio + a.count * bytes));
    const out = new T(a.count * cada);
    for (let k = 0; k < a.count; k++) out.set(new T(buffer.slice(inicio + k * paso, inicio + k * paso + bytes)), k * cada);
    return out;
  };

  const piezas = [];
  const recorre = (i, padre) => {
    const nodo = json.nodes[i];
    const m = mat4.cadena(padre, matrizDeNodo(nodo));
    const primitivas = nodo.mesh == null ? [] : json.meshes[nodo.mesh].primitives;
    for (const p of primitivas) {
      const pos = leer(p.attributes.POSITION), nor = leer(p.attributes.NORMAL);
      const fin = new Float32Array(pos.length), norm = new Float32Array(nor.length);
      for (let k = 0; k < pos.length; k += 3) {
        fin.set(mat4.aplicar(m, [pos[k], pos[k + 1], pos[k + 2]]), k);
        norm.set(unidad([
          m[0] * nor[k] + m[4] * nor[k + 1] + m[8] * nor[k + 2],
          m[1] * nor[k] + m[5] * nor[k + 1] + m[9] * nor[k + 2],
          m[2] * nor[k] + m[6] * nor[k + 1] + m[10] * nor[k + 2]]), k);
      }
      const material = json.materials?.[p.material] || {};
      const pbr = material.pbrMetallicRoughness || {};
      piezas.push({
        nombre: nodo.name || '', material: material.name || '',
        pos: fin, nor: norm, suave: normalesSuaves(fin, norm), idx: Uint32Array.from(leer(p.indices)),
        color: (pbr.baseColorFactor || [0.8, 0.8, 0.8]).slice(0, 3).map(aSrgb),
        metal: pbr.metallicFactor ?? 0, rugoso: pbr.roughnessFactor ?? 0.6
      });
    }
    (nodo.children || []).forEach((h) => recorre(h, m));
  };
  json.scenes[json.scene || 0].nodes.forEach((i) => recorre(i, mat4.identidad()));
  return { piezas, triangulos: piezas.reduce((s, p) => s + p.idx.length / 3, 0) };
}

/** Un petalo de cerezo, un poco combado, para que caiga girando en tres dimensiones. */
export function petalo() {
  const borde = [[0, -0.5], [0.3, -0.24], [0.42, 0.12], [0.3, 0.46], [0.12, 0.54], [0, 0.4], [-0.12, 0.54], [-0.3, 0.46], [-0.42, 0.12], [-0.3, -0.24]];
  const pts = [[0, 0], ...borde];
  const pos = new Float32Array(pts.flatMap(([x, y]) => [x, y, x * x * 0.7 + y * y * 0.2]));
  const nor = new Float32Array(pts.flatMap(([x, y]) => unidad([-1.4 * x, -0.4 * y, 1])));
  const idx = new Uint32Array(borde.flatMap((_, i) => [0, i + 1, ((i + 1) % borde.length) + 1]));
  return { nombre: 'petalo', material: 'petalo', pos, nor, suave: nor, idx, color: [1, 0.68, 0.8], metal: 0, rugoso: 0.9 };
}

/* ---------- Sombreadores ---------- */
const VERTICES = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNor;
layout(location=2) in vec3 aSuave;
uniform mat4 uVista, uModelo;
uniform float uGrosor;
out vec3 vLocal, vN, vMundo;
void main() {
  vLocal = aPos;
  vec4 m = uModelo * vec4(aPos + aSuave * uGrosor, 1.0);
  vMundo = m.xyz;
  vN = mat3(uModelo) * aNor;
  gl_Position = uVista * m;
}`;

const FRAGMENTOS = `#version 300 es
precision highp float;
in vec3 vLocal, vN, vMundo;
uniform vec3 uColor, uOjo;
uniform float uMetal, uRugoso, uParpadeo;
uniform vec2 uMirada;
uniform int uPintura, uHumor;
uniform bool uContorno;
out vec4 salida;

const vec3 TINTA = vec3(0.090, 0.067, 0.169);
const vec3 ORO = vec3(0.960, 0.745, 0.310);

float elipse(vec2 p, vec2 c, vec2 r) { float d = length((p - c) / r); float a = fwidth(d); return 1.0 - smoothstep(1.0 - a, 1.0 + a, d); }
float segmento(vec2 p, vec2 a, vec2 b, float g) {
  vec2 pa = p - a, ba = b - a;
  float d = length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
  float w = fwidth(d);
  return 1.0 - smoothstep(g - w, g + w, d);
}
float arco(vec2 p, vec2 c, float r, float g, float lado) {
  float d = abs(length(p - c) - r);
  float w = fwidth(d);
  return (1.0 - smoothstep(g - w, g + w, d)) * step(0.0, (p.y - c.y) * lado);
}

// Olas japonesas (seigaiha): filas de semicirculos que se tapan entre si.
float olas(vec2 p) {
  const float R = 0.13, H = 0.065, W = 0.26;
  float base = floor(p.y / H) - 2.0;
  for (int i = 0; i < 3; i++) {
    float k = base + float(i);
    float corre = mod(k, 2.0) * W * 0.5;
    vec2 d = vec2(p.x - (floor((p.x - corre) / W + 0.5) * W + corre), p.y - k * H);
    float r = length(d);
    if (r < R && d.y >= 0.0) { float f = fract(r / R * 3.0 + 0.001); return 1.0 - smoothstep(0.13, 0.23, min(f, 1.0 - f)); }
  }
  return 0.0;
}

vec3 flor(vec3 base, vec2 p, vec2 c, float r) {
  vec2 d = p - c;
  float a = atan(d.y, d.x), l = length(d);
  float petalos = r * (0.62 + 0.38 * abs(cos(a * 2.5 + 0.6)));
  float w = fwidth(l);
  base = mix(base, vec3(0.66, 0.21, 0.42), 1.0 - smoothstep(petalos + 0.012 - w, petalos + 0.012 + w, l));
  base = mix(base, vec3(1.0, 0.66, 0.79), 1.0 - smoothstep(petalos - w, petalos + w, l));
  return mix(base, vec3(1.0, 0.82, 0.38), elipse(p, c, vec2(r * 0.26)));
}

// El sello "418" que lleva a la espalda, para quien la gire.
vec3 sello418(vec3 col, vec2 p) {
  vec2 c = vec2(0.0, 1.03);
  col = mix(col, ORO, elipse(p, c, vec2(0.345)));
  col = mix(col, vec3(0.76, 0.14, 0.27), elipse(p, c, vec2(0.305)));
  float n = 0.0, g = 0.021;
  vec2 q = p - c - vec2(-0.165, 0.0);
  n = max(n, segmento(q, vec2(0.030, 0.100), vec2(0.030, -0.105), g));
  n = max(n, segmento(q, vec2(0.030, 0.100), vec2(-0.060, -0.030), g));
  n = max(n, segmento(q, vec2(-0.060, -0.030), vec2(0.065, -0.030), g));
  q = p - c - vec2(0.005, 0.0);
  n = max(n, segmento(q, vec2(0.010, 0.100), vec2(0.010, -0.105), g));
  n = max(n, segmento(q, vec2(-0.030, 0.062), vec2(0.010, 0.100), g));
  q = p - c - vec2(0.160, 0.0);
  float arriba = abs(length(q - vec2(0.0, 0.052)) - 0.045), abajo = abs(length(q - vec2(0.0, -0.054)) - 0.056);
  float d = min(arriba, abajo), w = fwidth(d);
  n = max(n, 1.0 - smoothstep(g - w, g + w, d));
  return mix(col, vec3(1.0, 0.96, 0.93), n);
}

vec3 cara(vec3 col, vec2 p) {
  vec2 m = uMirada * vec2(0.030, 0.020);
  vec2 izq = vec2(-0.34, 1.02) + m, der = vec2(0.34, 1.02) + m;
  float tinta = 0.0, luz = 0.0, boca = 0.0, lengua = 0.0;
  float rubor = max(elipse(p, vec2(-0.58, 0.85), vec2(0.150, 0.085)), elipse(p, vec2(0.58, 0.85), vec2(0.150, 0.085)));
  col = mix(col, vec3(1.0, 0.47, 0.62), rubor * 0.6);

  bool cerradoIzq = uHumor == 1 || uHumor == 3;
  bool cerradoDer = uHumor == 1;
  vec2 ojo = vec2(0.100, 0.140) * (uHumor == 2 ? 1.18 : 1.0) * vec2(1.0, max(uParpadeo, 0.10));
  if (uHumor == 5) {
    tinta = max(tinta, segmento(p, izq + vec2(-0.09, 0.08), izq + vec2(0.05, 0.0), 0.024));
    tinta = max(tinta, segmento(p, izq + vec2(-0.09, -0.08), izq + vec2(0.05, 0.0), 0.024));
    tinta = max(tinta, segmento(p, der + vec2(0.09, 0.08), der + vec2(-0.05, 0.0), 0.024));
    tinta = max(tinta, segmento(p, der + vec2(0.09, -0.08), der + vec2(-0.05, 0.0), 0.024));
  } else {
    if (cerradoIzq) tinta = max(tinta, arco(p, izq - vec2(0.0, 0.05), 0.11, 0.024, 1.0));
    else { tinta = max(tinta, elipse(p, izq, ojo)); luz = max(luz, max(elipse(p, izq + vec2(0.035, 0.060), vec2(0.036)), elipse(p, izq + vec2(-0.035, -0.065), vec2(0.017)))); }
    if (cerradoDer) tinta = max(tinta, arco(p, der - vec2(0.0, 0.05), 0.11, 0.024, 1.0));
    else { tinta = max(tinta, elipse(p, der, ojo)); luz = max(luz, max(elipse(p, der + vec2(0.035, 0.060), vec2(0.036)), elipse(p, der + vec2(-0.035, -0.065), vec2(0.017)))); }
  }
  if (uHumor == 4) {
    tinta = max(tinta, segmento(p, vec2(-0.50, 1.27), vec2(-0.21, 1.17), 0.030));
    tinta = max(tinta, segmento(p, vec2(0.50, 1.27), vec2(0.21, 1.17), 0.030));
  }

  if (uHumor == 1 || uHumor == 4) {
    boca = elipse(p, vec2(0.0, 0.875), vec2(0.130, 0.130)) * step(p.y, 0.875);
    lengua = boca * elipse(p, vec2(0.0, 0.765), vec2(0.085, 0.050));
    tinta = max(tinta, segmento(p, vec2(-0.130, 0.875), vec2(0.130, 0.875), 0.016));
  } else if (uHumor == 2) {
    boca = elipse(p, vec2(0.0, 0.82), vec2(0.062, 0.082));
  } else if (uHumor == 5) {
    tinta = max(tinta, arco(p, vec2(0.0, 0.76), 0.085, 0.022, 1.0));
  } else {
    tinta = max(tinta, arco(p, vec2(0.0, 0.885), 0.085, 0.022, -1.0));
  }

  col = mix(col, TINTA, tinta);
  col = mix(col, vec3(0.50, 0.09, 0.22), boca);
  col = mix(col, vec3(1.0, 0.55, 0.66), lengua);
  return mix(col, vec3(1.0), luz);
}

void main() {
  if (uContorno) { salida = vec4(TINTA, 1.0); return; }
  vec3 N = normalize(vN), V = normalize(uOjo - vMundo);
  if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(vec3(-0.52, 0.70, 0.62));
  vec3 base = uColor;
  float metal = uMetal;
  float angulo = atan(vLocal.x, vLocal.z);
  vec2 p = vec2(angulo * 1.05, vLocal.y);

  if (uPintura == 1 || uPintura == 2) {
    float borde = 0.610 + 0.045 * sin(angulo * 3.0 + 1.2);
    if (vLocal.y < borde) {
      vec3 azul = mix(vec3(0.125, 0.150, 0.455), vec3(0.345, 0.475, 0.875), clamp((vLocal.y - 0.15) / 0.48, 0.0, 1.0));
      base = mix(azul, vec3(0.87, 0.90, 1.0), olas(p));
    }
    float cinta = 1.0 - smoothstep(0.020, 0.028, abs(vLocal.y - borde));
    base = mix(base, ORO, cinta);
    metal = max(metal, cinta);
    if (uPintura == 1) {
      base = flor(base, p, vec2(0.93, 1.21), 0.140);
      base = flor(base, p, vec2(1.17, 0.98), 0.085);
      base = flor(base, p, vec2(-0.98, 0.72), 0.095);
    }
  }

  float d = dot(N, L);
  float luz = smoothstep(-0.16, -0.08, d) * 0.55 + smoothstep(0.36, 0.45, d) * 0.45;
  vec3 sombra = base * vec3(0.64, 0.58, 0.86) + vec3(0.015, 0.008, 0.055);
  vec3 col = mix(sombra, base, luz);

  if (metal > 0.5) {
    vec3 R = reflect(-V, N);
    float f = smoothstep(-0.34, 0.02, R.y) * 0.55 + smoothstep(0.46, 0.55, R.y) * 0.45;
    col = mix(base * vec3(0.52, 0.34, 0.20), base * 1.08, f) + smoothstep(0.84, 0.90, dot(R, L)) * 0.65;
  }
  if (uRugoso < 0.5) col += smoothstep(0.9915, 0.9945, dot(N, normalize(L + V))) * (metal > 0.5 ? 0.35 : 0.75);
  if (uRugoso < 0.3 && metal < 0.5) col += smoothstep(0.9965, 0.9980, dot(N, normalize(vec3(-0.80, 0.30, 0.52) + V))) * 0.6;

  float canto = smoothstep(0.60, 0.72, 1.0 - max(dot(N, V), 0.0));
  col = mix(col, N.x > 0.0 ? vec3(0.53, 0.70, 1.0) : vec3(1.0, 0.64, 0.46), canto * 0.48);

  if (uPintura == 3) {
    float frente = pow(max(dot(N, V), 0.0), 1.5);
    float costilla = 1.0 - smoothstep(0.05, 0.28, abs(sin((vLocal.y + 1.10) * 20.0)));
    col = mix(vec3(0.66, 0.12, 0.22), vec3(1.0, 0.76, 0.34), frente * 0.90);
    col = mix(col, vec3(0.46, 0.07, 0.15), costilla * 0.55);
    col += smoothstep(0.955, 0.985, dot(N, normalize(L + V))) * 0.35;
  }
  if (uPintura == 1) {
    if (vLocal.z > 0.0) col = cara(col, p);
    else col = sello418(col, vec2(atan(-vLocal.x, -vLocal.z) * 1.05, vLocal.y));
  }
  salida = vec4(col, 1.0);
}`;

const VERTICES_VAHO = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aDato;
uniform mat4 uVista;
uniform float uEscala;
out float vAlfa;
void main() {
  gl_Position = uVista * vec4(aPos, 1.0);
  gl_PointSize = aDato.x * uEscala / gl_Position.w;
  vAlfa = aDato.y;
}`;

const FRAGMENTOS_VAHO = `#version 300 es
precision mediump float;
in float vAlfa;
out vec4 salida;
void main() {
  float a = (1.0 - smoothstep(0.20, 0.50, length(gl_PointCoord - 0.5))) * vAlfa;
  salida = vec4(vec3(0.90, 0.92, 1.0) * a, a);
}`;

function programa(gl, vertices, fragmentos) {
  const p = gl.createProgram();
  for (const [tipo, codigo] of [[gl.VERTEX_SHADER, vertices], [gl.FRAGMENT_SHADER, fragmentos]]) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, codigo);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return p;
}

/** Devuelve null si el navegador no tiene WebGL2. */
export function crearVisor(lienzo) {
  const gl = lienzo.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const tinta = programa(gl, VERTICES, FRAGMENTOS);
  const vaho = programa(gl, VERTICES_VAHO, FRAGMENTOS_VAHO);
  const u = (p, nombres) => Object.fromEntries(nombres.map((n) => [n, gl.getUniformLocation(p, n)]));
  const U = u(tinta, ['uVista', 'uModelo', 'uGrosor', 'uColor', 'uOjo', 'uMetal', 'uRugoso', 'uParpadeo', 'uMirada', 'uPintura', 'uHumor', 'uContorno']);
  const UV = u(vaho, ['uVista', 'uEscala']);
  const nubes = { vao: gl.createVertexArray(), datos: gl.createBuffer() };
  gl.bindVertexArray(nubes.vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, nubes.datos);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
  gl.bindVertexArray(null);

  function subir(pieza) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    [pieza.pos, pieza.nor, pieza.suave].forEach((datos, i) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, pieza.idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, cuantos: pieza.idx.length, pieza };
  }

  function dibujar(o) {
    const p = o.malla.pieza;
    gl.uniformMatrix4fv(U.uModelo, false, o.modelo);
    gl.uniform3fv(U.uColor, o.color || p.color);
    gl.uniform1f(U.uMetal, p.metal);
    gl.uniform1f(U.uRugoso, p.rugoso);
    gl.uniform1i(U.uPintura, o.pintura || 0);
    gl.bindVertexArray(o.malla.vao);
    gl.drawElements(gl.TRIANGLES, o.malla.cuantos, gl.UNSIGNED_INT, 0);
  }

  function pintar({ vista, ojo, objetos, humor = 0, parpadeo = 1, mirada = [0, 0], nube = null, escalaPunto = 1 }) {
    gl.viewport(0, 0, lienzo.width, lienzo.height);
    gl.clearColor(0, 0, 0, 0);
    // El vaho del cuadro anterior deja la profundidad sin escritura, y asi gl.clear no la borra.
    // Sin esta linea, pintar dos veces seguidas (clic o arrastre sin movimiento) deja rayas y huecos.
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.useProgram(tinta);
    gl.uniformMatrix4fv(U.uVista, false, vista);
    gl.uniform3fv(U.uOjo, ojo);
    gl.uniform1i(U.uHumor, humor);
    gl.uniform1f(U.uParpadeo, parpadeo);
    gl.uniform2fv(U.uMirada, mirada);

    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.FRONT);
    gl.uniform1i(U.uContorno, 1);
    for (const o of objetos) {
      if (!o.contorno) continue;
      gl.uniform1f(U.uGrosor, o.contorno);
      dibujar(o);
    }
    gl.cullFace(gl.BACK);
    gl.uniform1i(U.uContorno, 0);
    gl.uniform1f(U.uGrosor, 0);
    for (const o of objetos) {
      if (o.doble) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE);
      dibujar(o);
    }

    if (nube) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.useProgram(vaho);
      gl.uniformMatrix4fv(UV.uVista, false, vista);
      gl.uniform1f(UV.uEscala, escalaPunto);
      gl.bindVertexArray(nubes.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, nubes.datos);
      gl.bufferData(gl.ARRAY_BUFFER, nube, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, nube.length / 5);
    }
    gl.bindVertexArray(null);
  }

  return { subir, pintar, destruir: () => gl.getExtension('WEBGL_lose_context')?.loseContext() };
}
