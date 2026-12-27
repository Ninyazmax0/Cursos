// Anade marcas de traza a un programa JavaScript usando el arbol de acorn.
// __t(linea, [[nombre, lector]]) antes de cada sentencia; __e/__s al entrar y salir de funciones.

export function instrumentar(codigo, acorn) {
  const arbol = acorn.parse(codigo, { ecmaVersion: 'latest', locations: true, sourceType: 'script' });
  const texto = (n) => codigo.slice(n.start, n.end);

  function empalmar(nodo, cambios) {
    cambios.sort((a, b) => a[0] - b[0]);
    let salida = '', pos = nodo.start;
    for (const [ini, fin, nuevo] of cambios) {
      if (ini < pos) continue;
      salida += codigo.slice(pos, ini) + nuevo;
      pos = fin;
    }
    return salida + codigo.slice(pos, nodo.end);
  }

  function nombresDe(patron, acc) {
    if (!patron) return acc;
    if (patron.type === 'Identifier') acc.push(patron.name);
    else if (patron.type === 'ObjectPattern') patron.properties.forEach((p) => nombresDe(p.value || p.argument, acc));
    else if (patron.type === 'ArrayPattern') patron.elements.forEach((e) => nombresDe(e, acc));
    else if (patron.type === 'AssignmentPattern') nombresDe(patron.left, acc);
    else if (patron.type === 'RestElement') nombresDe(patron.argument, acc);
    return acc;
  }

  function declarados(lista) {
    const acc = [];
    for (const s of lista) {
      if (s.type === 'VariableDeclaration') s.declarations.forEach((d) => nombresDe(d.id, acc));
    }
    return acc;
  }

  const unir = (a, b) => [...new Set([...a, ...b])];
  const marca = (linea, alcance) => `__t(${linea},[${alcance.map((n) => `[${JSON.stringify(n)},()=>${n}]`).join(',')}]);`;

  function bloque(lista, alcance) {
    const local = unir(alcance, declarados(lista));
    return lista.map((s) => [s.start, s.end, (s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration' ? '' : marca(s.loc.start.line, local)) + emitir(s, local)]);
  }

  function cuerpo(nodo, alcance) {
    if (nodo.type === 'BlockStatement' || nodo.type === 'EmptyStatement') return emitir(nodo, alcance);
    return `{${marca(nodo.loc.start.line, alcance)}${emitir(nodo, alcance)}}`;
  }

  function emitir(n, alcance) {
    switch (n.type) {
      case 'Program':
      case 'BlockStatement':
      case 'StaticBlock':
        return empalmar(n, bloque(n.body, alcance));
      case 'FunctionDeclaration':
      case 'FunctionExpression':
      case 'ArrowFunctionExpression': {
        if (n.body.type !== 'BlockStatement') return generico(n, alcance);
        const params = [];
        n.params.forEach((p) => nombresDe(p, params));
        const dentro = unir(alcance, params);
        const nombre = n.id?.name ? `${n.id.name}()` : 'función()';
        const nuevo = `{__e(${JSON.stringify(nombre)});try ${emitir(n.body, dentro)}finally{__s()}}`;
        return empalmar(n, [[n.body.start, n.body.end, nuevo]]);
      }
      case 'ForStatement':
      case 'ForInStatement':
      case 'ForOfStatement': {
        const decl = n.type === 'ForStatement' ? n.init : n.left;
        const extra = decl?.type === 'VariableDeclaration' ? declarados([decl]) : [];
        return empalmar(n, [[n.body.start, n.body.end, cuerpo(n.body, unir(alcance, extra))]]);
      }
      case 'WhileStatement':
      case 'DoWhileStatement':
        return empalmar(n, [[n.body.start, n.body.end, cuerpo(n.body, alcance)]]);
      case 'IfStatement': {
        const cambios = [[n.consequent.start, n.consequent.end, cuerpo(n.consequent, alcance)]];
        if (n.alternate) cambios.push([n.alternate.start, n.alternate.end, cuerpo(n.alternate, alcance)]);
        return empalmar(n, cambios);
      }
      case 'SwitchStatement':
        return empalmar(n, n.cases.flatMap((c) => bloque(c.consequent, alcance)));
      default:
        return generico(n, alcance);
    }
  }

  function generico(n, alcance) {
    const hijos = [];
    for (const clave of Object.keys(n)) {
      const v = n[clave];
      for (const h of Array.isArray(v) ? v : [v]) if (h && typeof h.type === 'string') hijos.push(h);
    }
    const vistos = new Set();
    const cambios = [];
    for (const h of hijos) {
      if (vistos.has(h.start)) continue;
      vistos.add(h.start);
      const nuevo = emitir(h, alcance);
      if (nuevo !== texto(h)) cambios.push([h.start, h.end, nuevo]);
    }
    return cambios.length ? empalmar(n, cambios) : texto(n);
  }

  const globales = declarados(arbol.body);
  const funciones = arbol.body.filter((s) => s.type === 'FunctionDeclaration').map((s) => s.id.name);
  const programa = codigo.slice(0, arbol.start) + emitir(arbol, unir([], funciones)) + codigo.slice(arbol.end);
  return `${programa}\n;__f([${globales.map((n) => `[${JSON.stringify(n)},()=>${n}]`).join(',')}]);`;
}
