import { browserStorage, SaveManager } from '../save/SaveManager.js';
import { LANDSCAPE } from './device.js';

/**
 * On a phone the game runs in a frame that fills the page. While the phone is held upright, the frame lies across it,
 * turned to the right. So the game is always in landscape, also on iPhones and when the phone does not turn its screen.
 * Inside, touches and sizes are as on a phone that really is held sideways.
 */
export function openTurnedFrame() {
  const frame = document.createElement('iframe'), ruler = document.createElement('div'), address = new URL(location.href);
  let always = new SaveManager(browserStorage()).loadSettings().landscape;
  address.searchParams.set('inside', '1');
  frame.className = 'turned-frame';
  frame.title = document.title;
  frame.allow = 'fullscreen; autoplay; screen-wake-lock';
  // The space that the notch and the bars of the phone need. A frame cannot measure it itself.
  ruler.className = 'edge-ruler';

  const arrange = () => {
    const { innerWidth: width, innerHeight: height } = window, across = always && height > width;
    Object.assign(frame.style, across
      ? { width: `${height}px`, height: `${width}px`, transform: `translateX(${width}px) rotate(90deg)` }
      : { width: `${width}px`, height: `${height}px`, transform: 'none' });
    const root = frame.contentDocument?.documentElement;
    if (!root) return;
    const space = getComputedStyle(ruler), [top, right, bottom, left] = [space.paddingTop, space.paddingRight, space.paddingBottom, space.paddingLeft];
    // The upper edge of the game is at the right edge of the phone.
    const edges = across ? { top: right, right: bottom, bottom: left, left: top } : { top, right, bottom, left };
    for (const [edge, size] of Object.entries(edges)) root.style.setProperty(`--safe-${edge}`, size);
  };
  window.addEventListener('resize', arrange);
  window.addEventListener(LANDSCAPE, ({ detail }) => { always = detail; arrange(); });
  frame.addEventListener('load', () => { arrange(); frame.focus(); });
  document.body.replaceChildren(ruler, frame);
  arrange();
  frame.src = address.href;
}
