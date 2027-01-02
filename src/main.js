import './styles/main.css';
import { isPhone } from './core/device.js';

const params = new URLSearchParams(location.search);
// A phone plays inside a frame that can lie across the screen. Tests look straight into the game, unless they ask for the frame.
const framed = window.parent === window && isPhone() && (!params.has('debug') || params.has('frame'));
if (framed) (await import('./core/turnedFrame.js')).openTurnedFrame();
else await import('./play.js');
