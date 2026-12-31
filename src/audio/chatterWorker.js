import { chatter } from './streetBuffers.js';

// Mixing the voices takes about half a second, so it happens beside the game instead of stopping it.
const samples = chatter();
self.postMessage(samples, [samples.buffer]);
