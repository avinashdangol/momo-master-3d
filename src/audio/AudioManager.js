/** Original melody in a five-note scale. Numbers are semitones above D4; null is a rest. One step is an eighth note. */
const MELODY = [
  0, null, 4, 7, 9, null, 7, null, 4, 7, 4, 2, 0, null, null, null,
  2, null, 4, 2, 7, null, 9, 12, 9, null, 7, 4, 2, null, null, null,
  12, null, 9, 7, 9, null, 4, null, 7, 9, 7, 4, 2, null, 4, null,
  7, null, 4, 2, 0, 2, 4, null, 2, null, -3, null, 0, null, null, null,
];
const STEP_SECONDS = 0.27;
const ROOT = 293.66;
const note = (semitones) => ROOT * 2 ** (semitones / 12);

/** Every sound is generated here with the Web Audio API, so there are no audio files to license. */
export class AudioManager {
  constructor(settings) {
    this.settings = settings;
    this.context = null;
    this.step = 0;
    this.nextStep = 0;
    this.playing = false;
  }

  /** Browsers only allow sound after a click or key press, so this is called from one. */
  unlock() {
    if (!this.context) {
      const Context = window.AudioContext ?? window.webkitAudioContext;
      if (!Context) return;
      this.context = new Context();
      this.music = this.context.createGain();
      this.effects = this.context.createGain();
      this.music.connect(this.context.destination);
      this.effects.connect(this.context.destination);
      this.noise = this.#createNoise();
      this.apply(this.settings);
    }
    if (this.playing && this.context.state === 'suspended') this.context.resume().catch(() => {});
  }

  apply(settings) {
    this.settings = settings;
    if (!this.context) return;
    const on = settings.muted ? 0 : 1;
    this.music.gain.setTargetAtTime(settings.music * 0.5 * on, this.context.currentTime, 0.03);
    this.effects.gain.setTargetAtTime(settings.effects * on, this.context.currentTime, 0.03);
  }

  /** Sound stops completely while the game is paused. */
  setPlaying(playing) {
    this.playing = playing;
    if (!this.context) return;
    (playing ? this.context.resume() : this.context.suspend()).catch(() => {});
  }

  /** Plans music slightly ahead, so a slow frame does not make it stumble. */
  update() {
    if (!this.playing || this.context?.state !== 'running') return;
    const now = this.context.currentTime;
    if (this.nextStep < now) this.nextStep = now + 0.05;
    while (this.nextStep < now + 0.25) {
      const pitch = MELODY[this.step % MELODY.length];
      if (pitch !== null) this.#tone({ frequency: note(pitch), length: 0.55, volume: 0.2, type: 'triangle', at: this.nextStep, output: this.music });
      if (this.step % 16 === 0) this.#tone({ frequency: note(-24), length: 3.8, volume: 0.13, at: this.nextStep, output: this.music, attack: 0.4 });
      // Soft hand-drum pulse.
      if ([0, 6, 8, 14].includes(this.step % 16)) this.#tone({ frequency: 120, slideTo: 62, length: 0.16, volume: 0.3, at: this.nextStep, output: this.music });
      this.step += 1;
      this.nextStep += STEP_SECONDS;
    }
  }

  play(name) {
    if (this.context?.state !== 'running') return;
    const tone = (options) => this.#tone(options);
    const hiss = (options) => this.#hiss(options);
    switch (name) {
      case 'click': tone({ frequency: 520, length: 0.06, volume: 0.12 }); break;
      case 'ingredient': tone({ frequency: 330, slideTo: 560, length: 0.12, volume: 0.25 }); break;
      case 'wrong': tone({ frequency: 200, slideTo: 150, length: 0.22, volume: 0.25, type: 'triangle' }); break;
      case 'mix': hiss({ length: 0.16, volume: 0.13, frequency: 500 }); break;
      case 'fold': tone({ frequency: 480, slideTo: 740, length: 0.09, volume: 0.22 }); hiss({ length: 0.06, volume: 0.06, frequency: 2600 }); break;
      case 'steam': hiss({ length: 1.1, volume: 0.22, frequency: 4200 }); break;
      case 'ready': [12, 16].forEach((n, i) => tone({ frequency: note(n), length: 0.4, volume: 0.17, delay: i * 0.12 })); break;
      case 'plate': tone({ frequency: 1480, length: 0.18, volume: 0.1 }); tone({ frequency: 2210, length: 0.12, volume: 0.06, delay: 0.02 }); break;
      case 'achar': tone({ frequency: 260, slideTo: 420, length: 0.18, volume: 0.2 }); hiss({ length: 0.16, volume: 0.06, frequency: 900 }); break;
      case 'arrive': [7, 12].forEach((n, i) => tone({ frequency: note(n), length: 0.3, volume: 0.15, delay: i * 0.13 })); break;
      case 'coins': [24, 28, 31, 36].forEach((n, i) => tone({ frequency: note(n), length: 0.16, volume: 0.09, delay: i * 0.06, type: 'triangle' })); break;
      case 'happy': [0, 4, 7, 12].forEach((n, i) => tone({ frequency: note(n), length: 0.3, volume: 0.16, delay: i * 0.09 })); break;
      case 'sad': [4, 2, -3].forEach((n, i) => tone({ frequency: note(n), length: 0.32, volume: 0.16, delay: i * 0.17, type: 'triangle' })); break;
    }
  }

  #tone({ frequency, slideTo, length, volume, type = 'sine', delay = 0, at, attack = 0.008, output = this.effects }) {
    const start = at ?? this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    this.#shape(gain, start, attack, length, volume);
    oscillator.connect(gain).connect(output);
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
