import { render, TUNES } from './tunes.js';

/** Plays the tunes of the places around. A tune is only worked out once the player comes near one of its places. */
export class TempleMusic {
  constructor(context, output) {
    Object.assign(this, { context, output, tunes: new Map() });
  }

  /** `heard` is what musicAt() gives: a volume and a side for every tune that can be heard. */
  update(heard) {
    const now = this.context.currentTime;
    for (const name of Object.keys(heard)) if (!this.tunes.has(name)) this.#prepare(name);
    for (const [name, tune] of this.tunes) {
      const { volume = 0, side = 0 } = heard[name] ?? {};
      if (!tune.buffer) continue;
      if (volume > 0 && !tune.source) this.#start(tune);
      tune.gain.gain.setTargetAtTime(volume * TUNES[name].volume, now, 0.35);
      tune.side.pan.setTargetAtTime(side, now, 0.25);
      tune.silent = volume > 0 ? null : tune.silent ?? now;
      if (tune.source && tune.silent !== null && now - tune.silent > 3) {
        tune.source.stop();
        tune.source = null;
      }
    }
  }

  async #prepare(name) {
    const gain = this.context.createGain(), side = this.context.createStereoPanner(), tune = { gain, side, buffer: null, source: null, silent: null };
    gain.gain.value = 0;
    gain.connect(side).connect(this.output);
    this.tunes.set(name, tune);
    // Without the music the game goes on as before.
    tune.buffer = await render(name).catch(() => null);
  }

  #start(tune) {
    const source = this.context.createBufferSource();
    Object.assign(source, { buffer: tune.buffer, loop: true });
    source.connect(tune.gain);
    source.start();
    tune.source = source;
  }
}
