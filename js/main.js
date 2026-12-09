import { Game } from './game.js';
import { UI } from './ui.js';
import { AudioEngine } from './audio.js';

const canvas = document.querySelector('#game-canvas');
const audio = new AudioEngine();
const ui = new UI();
const game = new Game(canvas, {
  onUpdate: state => ui.update(state),
  onState: state => { if (state === 'running') { ui.show(null); ui.setStatus('SYSTEM ONLINE'); } else if (state === 'paused') { ui.show('pause-overlay'); ui.setStatus('PAUSED'); } else if (state === 'menu') { ui.show('start-overlay'); ui.setStatus('SYSTEM READY'); } },
  onGameOver: result => { audio.stopMusic(); audio.effect('over'); ui.gameOver(result); },
  onCollect: () => audio.effect('collect'),
  onHit: () => audio.effect('hit'),
  onNearMiss: () => audio.effect('near')
});

ui.bind({
  start: () => { audio.unlock(); audio.startMusic(); game.start(); },
  retry: () => { audio.unlock(); audio.startMusic(); game.start(); },
  pause: () => game.togglePause(),
  sound: enabled => audio.setEnabled(enabled)
});

const held = new Set();
function setKey(key, down) {
  if (down) held.add(key); else held.delete(key);
  game.setInput(held.has('ArrowLeft') || held.has('a') || held.has('A') || held.has('left'),
    held.has('ArrowRight') || held.has('d') || held.has('D') || held.has('right'));
}
window.addEventListener('keydown', event => {
  if (['ArrowLeft','ArrowRight',' ','Spacebar'].includes(event.key)) event.preventDefault();
  if (event.repeat && event.code === 'Space') return;
  if (event.code === 'Space') { if (game.state === 'running' || game.state === 'paused') game.togglePause(); return; }
  if (event.key === 'Escape') { if (game.state === 'running' || game.state === 'paused') game.toMenu(); return; }
  setKey(event.key, true);
});
window.addEventListener('keyup', event => setKey(event.key, false));
window.addEventListener('blur', () => { held.clear(); game.setInput(false, false); if (game.state === 'running') game.pause(); });

function bindHold(id, key) {
  const button = document.getElementById(id);
  const down = e => { e.preventDefault(); button.setPointerCapture?.(e.pointerId); setKey(key, true); };
  const up = e => { e.preventDefault(); setKey(key, false); };
  button.addEventListener('pointerdown', down);
  ['pointerup','pointercancel','lostpointercapture'].forEach(name => button.addEventListener(name, up));
}
bindHold('left-control','left');
bindHold('right-control','right');
document.querySelector('#pause-control').addEventListener('click', () => game.togglePause());
document.querySelector('#sound-toggle').addEventListener('click', () => ui.toggleSound());
window.addEventListener('resize', () => game.resize());
game.resize();
ui.update(game.snapshot());
