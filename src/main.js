import './styles/main.css';
import { Game } from './core/Game.js';
import { t } from './ui/i18n.js';

const ui = document.getElementById('ui');
try {
  new Game(document.getElementById('game-canvas'), ui);
} catch (error) {
  console.error(error);
  const message = document.createElement('p');
  message.className = 'fatal';
  message.setAttribute('role', 'alert');
  message.textContent = t('error.webgl');
  ui.replaceChildren(message);
}
