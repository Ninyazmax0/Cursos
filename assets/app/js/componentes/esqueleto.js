// Esqueletos de carga: la silueta de cada pantalla mientras llega.
// Usan las mismas clases de maquetacion que la pantalla real (.pila-grande, .dos, .rejilla,
// .hoja, .portada...), asi cada hueco cae donde va a aparecer su contenido y nada salta.

const v = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

// Piezas sueltas. Los anchos y altos aceptan cualquier medida de CSS.
const h = (ancho, alto = '12px', extra = '') => `<i class="hueso" style="width:${ancho};height:${alto};${extra}"></i>`;
const redondo = (lado, extra = '') => h(lado, lado, `border-radius:50%;flex:none;${extra}`);
const pildora = (ancho, alto = '22px') => h(ancho, alto, 'border-radius:999px;flex:none;');
const boton = (ancho = '128px', alto = '42px') => h(ancho, alto, 'flex:none;');
const lineas = (anchos, alto = '11px') => `<div class="huesos">${anchos.map((a) => h(a, alto)).join('')}</div>`;
const titulo = (ancho = '190px') => `<div class="titulo-seccion">${h(ancho, '22px')}</div>`;
const encabezado = (ancho) => h(ancho, '1.2em', 'font-size:clamp(1.75rem,3.6vw,2.6rem);margin-bottom:.5em;');
const parrafo = (anchos) => `<div class="huesos esq-parrafo">${anchos.map((a) => h(a, '14px')).join('')}</div>`;
const cabecera = (ancho = '280px', anchos = ['96%', '68%']) => `<header class="cabecera">${encabezado(ancho)}${parrafo(anchos)}</header>`;
const renglones = (n) => Array.from({ length: n }, (_, i) => ['42%', '66%', '58%', '34%', '50%', '46%', '62%', '28%'][i % 8]);
const pestanas = (anchos) => `<div class="pestanas">${anchos.map((a) => h(a, '39px', 'flex:none;border-radius:12px;')).join('')}</div>`;
const hoja = (dentro, clase = '') => `<div class="hoja ${clase}">${dentro}</div>`;

const portada = (clase = '') => `<section class="portada esq-portada ${clase}"><div class="portada-texto">
  ${h('38%', '13px')}${h('82%', 'clamp(28px,3.6vw,40px)')}${h('56%', 'clamp(28px,3.6vw,40px)')}
  <div class="fila">${boton('140px', '46px')}${boton('168px', '46px')}</div></div></section>`;

const lugar = () => `<div class="lugar"><div class="lugar-vista">${h('100%', '100%', 'border-radius:0;')}</div>
  <div class="lugar-datos">${h('34%', '10px')}${h('62%', '19px')}${lineas(['94%', '70%'])}${h('100%', '10px', 'border-radius:999px;margin-top:4px;')}</div></div>`;
const lugares = (n, clase = '') => `<div class="rejilla lugares ${clase}">${v(n, lugar)}</div>`;

const filaPersona = () => `<li>${redondo('40px')}<div class="crece huesos">${h('36%', '12px')}${h('54%', '9px')}</div>${h('48px', '12px')}</li>`;
const filas = (n) => `<ol class="clasificacion">${v(n, filaPersona)}</ol>`;

const persona = () => `<div class="hoja plana persona">${redondo('68px', 'margin-bottom:10px;')}${h('66%', '13px')}${h('82%', '9px')}${boton('96px', '32px')}</div>`;
const personas = (n) => v(n, persona);

const podio = () => `<div class="podio">${[[74, 108], [96, 134], [74, 92]].map(([cara, alto]) => `<div class="peana">
  ${redondo(`${cara}px`, 'margin-bottom:8px;')}${h('70%', '13px')}${h('46%', '9px')}${h('100%', `${alto}px`, 'border-radius:10px 10px 0 0;')}</div>`).join('')}</div>`;

const codigo = (anchos) => `<div class="codigo esq-codigo">${anchos.map((a) => h(a, '11px')).join('')}</div>`;

const burbujas = () => `<div class="esq-burbujas">${[['46%', ''], ['62%', 'mia'], ['38%', ''], ['54%', 'mia'], ['30%', '']]
  .map(([a, c]) => h(a, '44px', `border-radius:16px;${c ? 'align-self:flex-end;' : ''}`)).join('')}</div>`;

// Una silueta por ruta. Cada una repite la forma de js/vistas/<ruta>.js.
const PANTALLAS = {
  inicio: () => `<div class="pila-grande">
    ${portada()}
    <div>${titulo('230px')}<i class="hueso esq-duelo"></i></div>
    <section class="dos">
      ${hoja(`${titulo('150px')}${h('58%', '18px')}${lineas(['94%', '76%'])}${lineas(['40%'])}${boton('170px')}`, 'pila')}
      ${hoja(`${redondo('104px')}<div class="crece huesos">${h('44%', '18px')}${h('96%')}${h('70%')}</div>`, 'consejo')}
    </section>
    <section>${titulo('170px')}${lugares(3)}</section>
  </div>`,

  cursos: () => `<div class="pila-grande">${cabecera('min(440px,90%)')}${lugares(4, 'dobles')}</div>`,

  curso: () => `<div class="pila-grande">
    ${portada('curso')}
    <section class="tramo">${titulo('250px')}<div class="esq-camino">
      ${v(4, (i) => `<div class="esq-nodo" style="--x:${[50, 74, 58, 30][i]}%">${h('46px', '58px', 'border-radius:16px;flex:none;')}<div class="huesos">${h('72px', '9px')}${h('140px', '13px')}</div></div>`)}
    </div></section>
  </div>`,

  leccion: () => `<div class="leccion">
    <header class="leccion-cabeza">${boton('104px', '32px')}${h('150px', '10px', 'margin:18px 0 18px;')}${h('min(380px,80%)', '30px')}</header>
    ${pestanas(['108px', '108px', '108px', '108px'])}
    ${v(2, (i) => hoja(`<div class="fila sin-salto">${redondo('30px')}${h('46%', '18px')}</div>${lineas(['98%', '91%', '64%'])}${i ? '' : codigo(['38%', '62%', '54%', '30%'])}`, 'huesos holgados'))}
    <nav class="leccion-pie">${boton('120px')}${boton('150px')}</nav>
  </div>`,

  rayos: () => `<div class="pila-grande">${cabecera('180px')}
    ${hoja(`<div class="fila">${pestanas(['82px', '72px', '62px', '58px'])}<span class="crece"></span>${h('200px', '44px')}</div>
      ${codigo(renglones(10))}<div class="fila">${boton('200px', '46px')}</div>`, 'pila')}
    ${hoja(`<div class="vacio">${redondo('140px', 'margin-bottom:8px;')}${h('min(420px,90%)')}${h('min(220px,50%)')}</div>`)}
  </div>`,

  lupa: () => `<div class="pila-grande">${cabecera('160px')}
    ${hoja(`<div class="fila">${h('190px', '44px')}${boton('150px', '32px')}</div>${codigo(renglones(10))}<div>${boton('210px', '46px')}</div>`, 'pila')}
    <div class="vacio">${redondo('140px', 'margin-bottom:12px;')}${lineas(['min(380px,86vw)', 'min(380px,80vw)', 'min(240px,60vw)'])}</div>
  </div>`,

  taller: () => `<div class="pila-grande taller">${cabecera('190px')}
    <div class="fila">${pestanas(['82px', '72px', '62px', '58px'])}<span class="crece"></span>${boton('130px', '32px')}${h('120px', '36px')}</div>
    <div class="banco">
      <div class="pila">${codigo(renglones(16))}<div class="fila">${boton('170px')}${boton('110px')}${boton('110px')}</div></div>
      ${hoja(`<div class="vacio">${redondo('110px')}${h('70%')}</div>`, 'plana salida')}
    </div>
  </div>`,

  arcade: () => `<div class="pila-grande">${cabecera('290px')}
    <section>${titulo('150px')}${pestanas(['92px', '76px', '96px', '80px', '130px'])}
      <div class="rejilla casetas">${v(20, () => `<div class="caseta">${h('26px', '24px')}${h('62%', '9px')}${h('90%', '13px')}${h('56%', '13px')}</div>`)}</div></section>
    <section>${titulo('170px')}<div class="rejilla juegos">${v(4, lugar)}</div></section>
  </div>`,

  desafio: () => `<div class="pila-grande desafio">
    <header>${boton('100px', '32px')}${h('200px', '11px', 'margin:16px 0 10px;')}${h('min(400px,85%)', '40px', 'margin-bottom:12px;')}${parrafo(['70%'])}</header>
    ${hoja(`${codigo(['40%', '64%', '52%', '30%', '58%'])}<div class="huesos holgados">${v(4, () => h('100%', '48px'))}</div><div>${boton('160px', '46px')}</div>`, 'pila')}
  </div>`,

  gente: () => `<div class="pila-grande">${cabecera('290px', ['70%'])}
    <div class="fila">${h('min(420px,100%)', '44px')}${boton('160px')}${boton('140px')}</div>
    <div class="rejilla personas">${personas(10)}</div>
  </div>`,

  farol: () => `<div class="pila-grande">${portada('baja')}${pestanas(['110px', '90px'])}${podio()}${filas(4)}</div>`,

  // Con conversacion abierta o sin ella: en el celular se ve una cosa o la otra.
  chat: (args) => `<div class="buzon ${args.length ? 'abierto' : ''}">
    <aside class="hoja plana sin-relleno buzon-lista"><div class="esq-relleno">${h('110px', '20px')}${v(5, () => `<div class="fila sin-salto">${redondo('44px')}<div class="crece huesos">${h('60%')}${h('86%', '9px')}</div></div>`)}</div></aside>
    <section class="hoja plana sin-relleno buzon-hilo">${args.length ? `<div class="esq-relleno">${burbujas()}</div>` : `<div class="vacio">${redondo('140px', 'margin-bottom:10px;')}${h('min(340px,70%)')}</div>`}</section>
  </div>`,

  perfil: () => `<div class="pila-grande perfil">
    <section class="hoja sin-relleno carnet">
      <div class="carnet-fondo">${h('100%', '100%', 'border-radius:0;')}</div>
      <div class="carnet-cuerpo">
        <div class="carnet-retrato">${redondo('148px', 'border:5px solid var(--indigo);')}</div>
        <div class="carnet-datos">${h('220px', '32px')}<div class="fila">${pildora('110px')}${pildora('130px')}</div>${h('min(360px,90%)', '14px')}${h('min(260px,70%)', '14px')}<div class="fila">${pildora('70px')}${pildora('70px')}${pildora('96px')}</div></div>
        <div class="carnet-acciones">${boton('112px')}${boton('112px')}</div>
      </div>
      <dl class="cifras">${v(4, () => `<div>${h('52px', '9px', 'margin:0 auto;')}${h('44px', '26px', 'margin:0 auto 6px;')}</div>`)}</dl>
    </section>
    <section class="dos">
      ${hoja(`${titulo('240px')}<div class="constelacion">${v(8, () => `<div class="astro">${redondo('86px')}${h('60px', '10px')}</div>`)}</div>`)}
      ${hoja(`${titulo('120px')}${v(4, () => `<div class="fila sin-salto">${h('26px', '32px', 'flex:none;')}${h('100%', '11px')}${h('36px', '11px', 'flex:none;')}</div>`)}`, 'pila')}
    </section>
  </div>`,

  sellos: () => `<div class="pila-grande">
    <header class="cabecera">${encabezado('220px')}${parrafo(['70%'])}${h('100%', '10px', 'border-radius:999px;margin-top:14px;')}</header>
    ${pestanas(['76px', '116px', '132px'])}
    <section>${titulo('140px')}<div class="rejilla album">${v(8, () => `<div class="estampa">${redondo('64px')}<div class="crece huesos">${h('58%', '13px')}${h('96%', '9px')}${h('72%', '9px')}</div></div>`)}</div></section>
  </div>`,

  bazar: () => `<div class="pila-grande">${cabecera('200px')}
    <div class="hoja probador">${redondo('150px')}<div class="crece huesos holgados">${h('180px', '20px')}${h('min(300px,100%)')}${pildora('130px')}</div></div>
    ${pestanas(['64px', '116px', '90px', '90px'])}
    <div class="rejilla puestos">${v(10, () => `<div class="puesto">${redondo('78px', 'margin:8px 0;')}${h('70%', '13px')}${h('92%', '9px')}${h('60%', '9px')}${boton('88px', '32px')}</div>`)}</div>
  </div>`,

  historia: () => `<div class="relato">
    <section class="relato-portada esq-portada"><div class="relato-titulo">
      ${h('84px', '104px', 'border-radius:28px;')}${h('min(520px,86%)', 'clamp(38px,7vw,72px)', 'margin:14px 0;')}${h('min(360px,70%)', '13px', 'margin-bottom:22px;')}
      <div class="fila" style="justify-content:center">${boton('150px')}${boton('190px')}</div></div></section>
  </div>`,

  maestro: () => hoja(`${redondo('120px', 'margin:0 auto;')}${h('64%', '30px', 'margin:0 auto;')}${h('84%', '14px', 'margin:0 auto;')}${h('100%', '84px')}${v(2, () => `${h('90px', '11px', 'margin-top:8px;')}${h('100%', '44px')}`)}${boton('110px')}`, 'puerta-maestro pila'),

  perdido: () => `<div class="vacio">${redondo('140px')}${h('min(340px,80%)', '32px', 'margin:8px 0;')}${lineas(['min(420px,90vw)', 'min(360px,80vw)', 'min(220px,56vw)'])}${boton('160px')}</div>`
};

// Silueta completa de una ruta, lista para meter en <main>.
export function esqueleto(nombre, args = []) {
  const forma = PANTALLAS[nombre] || PANTALLAS.perdido;
  return `<div class="esq" data-esqueleto="${nombre}" role="status"><span class="solo-lector">Cargando la pantalla…</span><div aria-hidden="true">${forma(args)}</div></div>`;
}

// Para las salas que ya pintaron su encabezado y esperan los datos.
export function huecos(cual) {
  const forma = {
    personas: () => personas(10),
    farol: () => `${podio()}${filas(4)}`,
    burbujas,
    clase: () => `<div class="pila-grande">${cabecera('300px')}${hoja(h('100%', '64px'))}${hoja(`${titulo('170px')}${filas(4)}`)}${hoja(`${titulo('110px')}${filas(5)}`)}</div>`
  }[cual];
  return `<div class="esq ${cual === 'personas' ? 'suelto' : ''}" data-esqueleto="${cual}" role="status"><span class="solo-lector">Cargando…</span>${cual === 'personas' ? forma() : `<div aria-hidden="true">${forma()}</div>`}</div>`;
}

export const rutasConEsqueleto = Object.keys(PANTALLAS);
