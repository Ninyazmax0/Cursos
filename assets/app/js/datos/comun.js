// Reglas compartidas por los dos adaptadores.

// La contrasena nunca debe salir del adaptador ni quedarse en el navegador.
export function sinSecretos(usuario) {
  if (!usuario) return null;
  const { password, ...resto } = usuario;
  return resto;
}

export const enLinea = (usuario, minutos = 5) =>
  Boolean(usuario?.lastSeen) && Date.now() - new Date(usuario.lastSeen).getTime() < minutos * 60000;

export const idDeChat = (a, b) => [a, b].sort().join('_');

export function ordenarRanking(filas, limite = 10) {
  return filas
    .sort((a, b) => (b.totalXP || 0) - (a.totalXP || 0) || (b.perfectRuns || 0) - (a.perfectRuns || 0))
    .slice(0, limite);
}

export function nivelesPorCurso(partidas) {
  const porCurso = {};
  for (const p of partidas) {
    if (typeof p.score !== 'number' || p.score < 6) continue;
    (porCurso[p.course] ||= new Set()).add(p.level);
  }
  return Object.fromEntries(Object.entries(porCurso).map(([k, v]) => [k, [...v]]));
}

export function nivelesPorTipo(partidas) {
  const porTipo = {};
  for (const p of partidas) {
    if (typeof p.score !== 'number' || p.score < 6) continue;
    (porTipo[p.gameType || 'unknown'] ||= new Set()).add(`${p.course}:${p.level}`);
  }
  return Object.fromEntries(Object.entries(porTipo).map(([k, v]) => [k, v.size]));
}
