import './styles/main.css';
import { Game } from './core/Game.js';
import { loadBodyShapes } from './scenes/people/bodyShapes.js';
import { t } from './ui/i18n.js';

const ui = document.getElementById('ui');
const loading = document.createElement('p');
loading.className = 'loading';
loading.setAttribute('role', 'status');
loading.textContent = t('loading');
ui.append(loading);

let problem = 'error.load';
try {
  await loadBodyShapes();
  loading.remove();
  problem = 'error.webgl';
  new Game(document.getElementById('game-canvas'), ui);
} catch (error) {
  console.error(error);
  const message = document.createElement('p');
  message.className = 'fatal';
  message.setAttribute('role', 'alert');
  message.textContent = t(problem);
  ui.replaceChildren(message);
}
