// Chai en 3D: la escena viva (tetera, farolillos, petalos y vaho) sobre un <canvas>.
import { cargarModelo, crearVisor, mat4, petalo } from './visor.js';
import { quieto as sinMovimiento } from '../movimiento.js';

const RUTA = new URL('../../modelos/', import.meta.url).href;
export const HUMORES_3D = { feliz: 0, contento: 1, sorpresa: 2, guino: 3, pelea: 4, mareado: 5, triste: 5, pensando: 0, dormido: 1 };
const CAMPO = 0.44, CABECEO = 0.21, CENTRO = [0, 0.98, 0];
const azar = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const suave = (p) => p * p * (3 - 2 * p);

/**
 * Monta la escena en `lienzo`. Devuelve null si no hay WebGL2.
 * `ancho` y `alto` son lo que debe caber, en unidades del modelo.
 */
export async function tetera3d(lienzo, { faroles = true, petalos = 14, ancho = 3.75, alto = 2.75, alTocar } = {}) {
  const visor = crearVisor(lienzo);
  if (!visor) return null;
  const [tetera, farol] = await Promise.all([cargarModelo(`${RUTA}tetera.glb`), faroles ? cargarModelo(`${RUTA}farol.glb`) : null]);
  const mallas = tetera.piezas.map(visor.subir);
  const mallasFarol = farol ? farol.piezas.map(visor.subir) : [];
  const hoja = visor.subir(petalo());

  const quieto = sinMovimiento();
  let humor = 0, humorFijo = null, humorHasta = 0;
  let giro = 0, impulso = 0, ultimoToque = -10;
  let salto = null, vuelta = null;
  let mirada = [0, 0], destino = [0, 0];
  let visible = true, vivo = true, cuadro = 0, antes = null, t = 0;

  const escena = () => {
    const w = Math.max(1, lienzo.clientWidth), h = Math.max(1, lienzo.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (lienzo.width !== Math.round(w * dpr) || lienzo.height !== Math.round(h * dpr)) { lienzo.width = Math.round(w * dpr); lienzo.height = Math.round(h * dpr); }
    const aspecto = w / h, medio = Math.tan(CAMPO / 2);
    const lejos = Math.max(alto / 2 / medio, ancho / 2 / (medio * aspecto));
    const ojo = [CENTRO[0], CENTRO[1] + lejos * Math.sin(CABECEO), CENTRO[2] + lejos * Math.cos(CABECEO)];
    const vista = mat4.cadena(mat4.perspectiva(CAMPO, aspecto, 0.1, 60), mat4.mirar(ojo, CENTRO));
    const semialto = lejos * medio;
    return { vista, ojo, semialto, semiancho: semialto * aspecto, escalaPunto: lienzo.height / (2 * medio) };
  };

  function pintar() {
    const { vista, ojo, semialto, semiancho, escalaPunto } = escena();
    const objetos = [];

    // Salto de ataque o vuelta completa
    let y = 0, extra = 0, aplasta = 1, soplido = 0;
    if (salto != null) {
      const p = (t - salto) / 1.0;
      if (p >= 1) salto = null;
      else {
        y = Math.sin(Math.min(1, p / 0.8) * Math.PI) * 0.42;
        extra = suave(Math.min(1, p / 0.8)) * Math.PI * 2;
        aplasta = p > 0.8 ? 1 - Math.sin(((p - 0.8) / 0.2) * Math.PI) * 0.14 : 1 + y * 0.12;
        soplido = Math.sin(p * Math.PI);
      }
    }
    if (vuelta != null) {
      const p = (t - vuelta) / 3.2;
      if (p >= 1) vuelta = null; else extra += suave(p) * Math.PI * 2;
    }

    const respira = quieto ? 0 : Math.sin(t * 1.9) * 0.012;
    const yaw = giro + extra + (quieto ? -0.12 : Math.sin(t * 0.55) * 0.34 - 0.06);
    const cuerpo = mat4.cadena(mat4.mover(0, y, 0), mat4.girarY(yaw), mat4.escalar(1 / Math.sqrt(aplasta), aplasta + respira, 1 / Math.sqrt(aplasta)));
    const reposo = mat4.girarY(yaw);
    for (const m of mallas) {
      const nombre = m.pieza.nombre;
      const plato = nombre.startsWith('plato');
      objetos.push({ malla: m, modelo: plato ? reposo : cuerpo, contorno: nombre === 'petalos' || nombre === 'centro' ? 0.012 : 0.020, pintura: nombre === 'cuerpo' ? 1 : 0 });
    }

    // Farolillos que se mecen en las esquinas
    if (mallasFarol.length) {
      for (const [x, z, s, fase] of [[semiancho - 0.34, -0.55, 0.46, 0], [-(semiancho - 1.45), -1.60, 0.34, 2.1]]) {
        const modelo = mat4.cadena(mat4.mover(x, CENTRO[1] + semialto + 0.04, z), mat4.girarZ(quieto ? 0 : Math.sin(t * 1.5 + fase) * 0.13), mat4.girarY(t * 0.25), mat4.escalar(s));
        for (const m of mallasFarol) objetos.push({ malla: m, modelo, contorno: 0.035, pintura: m.pieza.nombre === 'papel' ? 3 : 0 });
      }
    }

    // Petalos cayendo delante y detras
    const tramo = semialto * 2 + 0.8;
    for (let i = 0; i < petalos; i++) {
      const caida = (t * (0.16 + azar(i, 1) * 0.22) + azar(i, 2) * tramo) % tramo;
      const x = (azar(i, 3) - 0.5) * semiancho * 2.1 + Math.sin(t * 0.8 + i) * 0.18;
      const z = -1.8 + azar(i, 4) * 3.0;
      const s = 0.11 + azar(i, 5) * 0.08;
      objetos.push({
        malla: hoja, doble: true,
        modelo: mat4.cadena(mat4.mover(x, CENTRO[1] + semialto + 0.4 - caida, z), mat4.girarZ(t * (azar(i, 6) - 0.5) * 2.4 + i), mat4.girarX(t * (0.6 + azar(i, 7)) + i * 2), mat4.escalar(s))
      });
    }

    // Vaho saliendo del pico
    const boca = mat4.aplicar(cuerpo, [1.74, 1.60, 0]);
    const cuantas = 11;
    const nube = new Float32Array(cuantas * 5);
    for (let i = 0; i < cuantas; i++) {
      const edad = (t * (0.42 + soplido * 0.5) + i / cuantas) % 1;
      nube.set([
        boca[0] + Math.sin(edad * 5.5 + i) * 0.10 * edad,
        boca[1] + edad * (0.80 + soplido * 0.5),
        boca[2] + Math.cos(edad * 4 + i * 2) * 0.07,
        0.10 + edad * (0.26 + soplido * 0.3),
        Math.sin(edad * Math.PI) * (0.34 + soplido * 0.4)
      ], i * 5);
    }

    const cerrando = !quieto && (t % 3.7) < 0.16;
    visor.pintar({
      vista, ojo, objetos, nube, escalaPunto,
      humor: t < humorHasta ? humorFijo : humor,
      parpadeo: cerrando ? Math.abs(Math.cos(((t % 3.7) / 0.16) * Math.PI)) : 1,
      mirada
    });
  }

  function bucle(ahora) {
    cuadro = 0;
    if (!vivo || !visible) return;
    const dt = antes == null ? 0.016 : Math.min(0.05, (ahora - antes) / 1000);
    antes = ahora;
    t += dt;
    if (!arrastre) {
      giro += impulso * dt;
      impulso *= Math.pow(0.04, dt);
      if (t - ultimoToque > 2.2) giro += (Math.round(giro / (Math.PI * 2)) * Math.PI * 2 - giro) * Math.min(1, dt * 2.2);
    }
    mirada = [mirada[0] + (destino[0] - mirada[0]) * dt * 6, mirada[1] + (destino[1] - mirada[1]) * dt * 6];
    pintar();
    if (!lienzo.isConnected) { api.parar(); return; }
    if (!quieto) cuadro = requestAnimationFrame(bucle);
  }
  const seguir = () => { if (vivo && visible && !cuadro) { antes = null; cuadro = requestAnimationFrame(bucle); } };

  // Arrastrar para girar; un toque sin moverse cuenta como golpe.
  let arrastre = null;
  lienzo.addEventListener('pointerdown', (e) => { arrastre = { x: e.clientX, desde: e.clientX, antes: performance.now() }; lienzo.setPointerCapture(e.pointerId); impulso = 0; });
  lienzo.addEventListener('pointermove', (e) => {
    if (!arrastre) return;
    const ahora = performance.now(), dx = e.clientX - arrastre.x;
    giro += dx * 0.012;
    impulso = (dx * 0.012) / Math.max(0.008, (ahora - arrastre.antes) / 1000);
    arrastre.x = e.clientX; arrastre.antes = ahora; ultimoToque = t;
    if (quieto) pintar();
  });
  const soltar = (e) => {
    if (!arrastre) return;
    if (e.type === 'pointerup' && Math.abs(e.clientX - arrastre.desde) < 6) alTocar?.();
    impulso = Math.max(-9, Math.min(9, impulso)); arrastre = null; ultimoToque = t; seguir();
  };
  lienzo.addEventListener('pointerup', soltar);
  lienzo.addEventListener('pointercancel', soltar);

  const seguirRaton = (e) => {
    const r = lienzo.getBoundingClientRect();
    if (!r.width) return;
    destino = [Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 300)), Math.max(-1, Math.min(1, -(e.clientY - r.top - r.height / 2) / 300))];
  };
  window.addEventListener('pointermove', seguirRaton, { passive: true });

  const enPantalla = new IntersectionObserver(([x]) => { visible = x.isIntersecting; seguir(); });
  enPantalla.observe(lienzo);
  const alCambiar = new ResizeObserver(() => { if (quieto) pintar(); else seguir(); });
  alCambiar.observe(lienzo);

  const api = {
    triangulos: tetera.triangulos,
    humor(nombre, segundos) {
      const n = HUMORES_3D[nombre] ?? 0;
      if (segundos) { humorFijo = n; humorHasta = t + segundos; } else humor = n;
      if (quieto) pintar(); else seguir();
    },
    atacar() { salto = t; seguir(); },
    girar() { vuelta = t; seguir(); },
    parar() {
      if (!vivo) return;
      vivo = false;
      cancelAnimationFrame(cuadro);
      enPantalla.disconnect();
      alCambiar.disconnect();
      window.removeEventListener('pointermove', seguirRaton);
      visor.destruir();
    }
  };
  pintar();
  seguir();
  return api;
}
