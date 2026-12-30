import { NeurohuertoGame } from './sdk/NeurohuertoGame.js';

const host = document.querySelector('#neurohuerto-game');
const params = new URLSearchParams(location.search);

try {
  const game = await NeurohuertoGame.create({
    container: host,
    initialLevel: params.get('level') || 'sprout_01',
    language: 'python',
  });
  globalThis.neurohuertoGame = game;
  document.dispatchEvent(new CustomEvent('neurohuerto:ready', { detail: { game } }));
} catch (error) {
  host.innerHTML = `<div class="startup-error"><strong>No se pudo iniciar Neurohuerto.</strong><p></p></div>`;
  host.querySelector('p').textContent = error.message;
  console.error(error);
}
