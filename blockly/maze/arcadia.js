/**
 * Inyector de la skin Arcadia para Blockly Maze.
 * El juego inserta sus propios CSS en runtime DESPUÉS de nosotros, así que
 * este script vuelve a poner maze/arcadia.css al final del <head> cuando el
 * documento ya está listo. Así nuestra skin gana siempre en cascada.
 */
(function () {
  function injectSkin() {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'maze/arcadia.css?academia=' + Date.now();
    document.head.appendChild(link);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSkin);
  } else {
    injectSkin();
  }
  // Refuerzo por si los CSS de Blockly llegan aún más tarde.
  window.addEventListener('load', injectSkin);
})();