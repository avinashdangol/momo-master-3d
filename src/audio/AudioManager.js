import { StreetSounds } from './StreetSounds.js';

const ROOT = 293.66;
const note = (semitones) => ROOT * 2 ** (semitones / 12);

/** Every sound is generated here with the Web Audio API, so there are no audio files to license. */
export class AudioManager {
  constructor(settings) {
    this.settings = settings;
    this.context = null;
    this.playing = false;
  }

  /** Browsers only allow sound after a click or key press, so this is called from one. */
  unlock() {
    if (!this.context) {
      const Context = window.AudioContext ?? window.webkitAudioContext;
      if (!Context) return;
      this.context = new Context();
      this.street = this.context.createGain();
      this.effects = this.context.createGain();
      this.street.connect(this.context.destination);
      this.effects.connect(this.context.destination);
      this.noise = this.#createNoise();
      this.apply(this.settings);
      this.surroundings = new StreetSounds(this.context, this.street);
    }
    if (this.playing && this.context.state === 'suspended') this.context.resume().catch(() => {});
  }

  apply(settings) {
    this.settings = settings;
    if (!this.context) return;
    const on = settings.muted ? 0 : 1;
    this.street.gain.setTargetAtTime(settings.street * 1.5 * on, this.context.currentTime, 0.03);
    this.effects.gain.setTargetAtTime(settings.effects * on, this.context.currentTime, 0.03);
  }

  /** Sound stops completely while the game is paused. */
  setPlaying(playing) {
    this.playing = playing;
    if (!this.context) return;
    (playing ? this.context.resume() : this.context.suspend()).catch(() => {});
  }

  /** `vehicles` is the traffic on the road, so that every engine is heard where it is seen. */
  update(delta, vehicles, { hour, raining }) {
    if (this.playing && this.context?.state === 'running') this.surroundings.update(delta, vehicles, { night: hour > 18.5, raining });
  }

  /** `step` raises the pitch, for successes in a row. */
  play(name, step = 0) {
    if (this.context?.state !== 'running') return;
    const tone = (options) => this.#tone(options);
    const hiss = (options) => this.#hiss(options);
    switch (name) {
      case 'click': tone({ frequency: 520, length: 0.06, volume: 0.12 }); break;
      case 'ingredient': tone({ frequency: 330, slideTo: 560, length: 0.12, volume: 0.25 }); break;
      case 'wrong': tone({ frequency: 200, slideTo: 150, length: 0.22, volume: 0.25, type: 'triangle' }); break;
      case 'mix': hiss({ length: 0.16, volume: 0.13, frequency: 500 }); break;
      case 'fold': tone({ frequency: 480 * 2 ** (step / 6), slideTo: 740 * 2 ** (step / 6), length: 0.09, volume: 0.22 });
        if (step) tone({ frequency: note([12, 14, 16, 19, 24][Math.min(4, step - 1)]), length: 0.22, volume: 0.13, delay: 0.05 }); hiss({ length: 0.06, volume: 0.06, frequency: 2600 }); break;
      case 'steam': hiss({ length: 1.1, volume: 0.22, frequency: 4200 }); break;
      case 'fry': hiss({ length: 0.6, volume: 0.09, frequency: 3400 }); break;
      case 'rush': [0, 0.16, 0.32].forEach((delay) => { tone({ frequency: 1560, length: 0.4, volume: 0.1, delay }); tone({ frequency: 2340, length: 0.3, volume: 0.05, delay }); }); break;
      case 'ready': [12, 16].forEach((n, i) => tone({ frequency: note(n), length: 0.4, volume: 0.17, delay: i * 0.12 })); break;
      case 'perfect': [12, 16, 19, 24].forEach((n, i) => tone({ frequency: note(n), length: 0.35, volume: 0.13, delay: i * 0.055 })); break;
      case 'goal': [7, 12, 16, 19, 24].forEach((n, i) => tone({ frequency: note(n), length: 0.45, volume: 0.14, delay: i * 0.1, type: 'triangle' })); break;
      case 'plate': tone({ frequency: 1480, length: 0.18, volume: 0.1 }); tone({ frequency: 2210, length: 0.12, volume: 0.06, delay: 0.02 }); break;
      case 'achar': tone({ frequency: 260, slideTo: 420, length: 0.18, volume: 0.2 }); hiss({ length: 0.16, volume: 0.06, frequency: 900 }); break;
      case 'bell': [0, 0.09, 0.3, 0.39].forEach((delay) => [2430, 3890].forEach((frequency) => tone({ frequency, length: 0.2, volume: 0.05, delay }))); break;
      case 'arrive': [7, 12].forEach((n, i) => tone({ frequency: note(n), length: 0.3, volume: 0.15, delay: i * 0.13 })); break;
      case 'coins': [24, 28, 31, 36].forEach((n, i) => tone({ frequency: note(n), length: 0.16, volume: 0.09, delay: i * 0.06, type: 'triangle' })); break;
      case 'happy': [0, 4, 7, 12].forEach((n, i) => tone({ frequency: note(n), length: 0.3, volume: 0.16, delay: i * 0.09 })); break;
      case 'sad': [4, 2, -3].forEach((n, i) => tone({ frequency: note(n), length: 0.32, volume: 0.16, delay: i * 0.17, type: 'triangle' })); break;
    }
  }

  #tone({ frequency, slideTo, length, volume, type = 'sine', delay = 0, attack = 0.008 }) {
    const start = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    this.#shape(gain, start, attack, length, volume);
    oscillator.connect(gain).connect(this.effects);
    oscillator.start(start);
    oscillator.stop(start + length + 0.02);
  }

  #hiss({ length, volume, frequency }) {
    const start = this.context.currentTime;
    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();
    source.buffer = this.noise;
    source.loop = true;
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    filter.Q.value = 0.7;
    this.#shape(gain, start, 0.03, length, volume);
    source.connect(filter).connect(gain).connect(this.effects);
    source.start(start);
    source.stop(start + length + 0.02);
  }

  #shape(gain, start, attack, length, volume) {
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  }

  #createNoise() {
    const buffer = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    return buffer;
  }
}
