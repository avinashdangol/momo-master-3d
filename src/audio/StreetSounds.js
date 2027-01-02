import { engine, RATE, rainfall, rumble } from './streetBuffers.js';

/** How loud each engine is, when it is right behind the stall. */
const ENGINE_VOLUME = { scooter: 0.3, car: 0.22, bus: 0.34, electric: 0.12 };
const HORN = { scooter: [[620, 780], 0.13], car: [[415, 520], 0.2], bus: [[310, 392], 0.32], electric: [[540, 660], 0.16] };
/** Average seconds between birds. */
const BIRD_PAUSE = 5;
/** Average seconds between the pressure cookers and pots of the kitchens around. */
const KITCHEN_PAUSE = 16;

/** The surroundings: a distant city, kitchens nearby, birds, and every vehicle where it is on screen. */
export class StreetSounds {
  constructor(context, output) {
    this.context = context;
    this.output = output;
    // Everything is a little muffled, as if it came from behind the counter.
    this.engines = new Map(['scooter', 'car', 'bus', 'electric'].map((name) => [name, this.#buffer(engine(name))]));
    this.#loop(this.#buffer(rumble()), 0.2, 420);
    this.rain = this.#loop(this.#buffer(rainfall()), 0, 5200);
    this.running = new Map();
    this.nextBird = 2;
    this.nextKitchen = 9;
  }

  #buffer(samples) {
    const buffer = this.context.createBuffer(1, samples.length, RATE);
    buffer.copyToChannel(samples, 0);
    return buffer;
  }

  #loop(buffer, volume, cutoff, pan = 0, offset = 0, rate = 1) {
    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();
    const side = this.context.createStereoPanner();
    source.buffer = buffer;
    source.loop = true;
    source.playbackRate.value = rate;
    filter.frequency.value = cutoff;
    gain.gain.value = volume;
    side.pan.value = pan;
    source.connect(filter).connect(gain).connect(side).connect(this.output);
    source.start(0, offset);
    return { source, gain, side };
  }

  /** `night` keeps the birds quiet. `vehicles` are the items of the traffic flow, with a place, direction, speed and variant. */
  update(delta, vehicles, { night = false, raining = false } = {}) {
    const now = this.context.currentTime;
    this.rain.gain.gain.setTargetAtTime(raining ? 0.16 : 0, now, 0.8);
    const seen = new Set();
    for (const vehicle of vehicles) {
      seen.add(vehicle.id);
      // The street and the square both count their vehicles from the start, so the same number can mean another one.
      if (this.running.has(vehicle.id) && this.running.get(vehicle.id).engine !== vehicle.variant.engine) this.#silence(vehicle.id);
      if (!this.running.has(vehicle.id)) this.running.set(vehicle.id, this.#start(vehicle));
      this.#follow(this.running.get(vehicle.id), vehicle, delta, now);
    }
    for (const id of this.running.keys()) if (!seen.has(id)) this.#silence(id);
    this.nextBird -= delta;
    if (this.nextBird <= 0) {
      if (!night && !raining) this.#bird();
      this.nextBird = BIRD_PAUSE * (0.4 + Math.random() * 1.2);
    }
    this.nextKitchen -= delta;
    if (this.nextKitchen <= 0) {
      Math.random() < 0.4 ? this.#cooker() : this.#pots();
      this.nextKitchen = KITCHEN_PAUSE * (0.5 + Math.random());
    }
  }

  #silence(id) {
    const { loop } = this.running.get(id);
    loop?.source.stop();
    loop?.side.disconnect();
    this.running.delete(id);
  }

  #start({ variant, x }) {
    const loop = variant.engine && this.#loop(this.engines.get(variant.engine), 0, 1400, Math.max(-1, Math.min(1, x / 9)), Math.random());
    // Some drivers use the horn once, somewhere along the way. Cyclists ring a bell.
    return { loop, engine: variant.engine, hornAt: Math.random() < 0.3 ? (Math.random() - 0.5) * 14 : null };
  }

  #follow(sound, { variant, x, z, direction, speed }, delta, now) {
    const pan = Math.max(-0.9, Math.min(0.9, x / 9));
    const near = 1 / (1 + (x / 4.5) ** 2) * (z > -6 ? 1 : 0.75);
    if (sound.loop) {
      const { source, gain, side } = sound.loop;
      gain.gain.setTargetAtTime(ENGINE_VOLUME[variant.engine] * near * (variant.quiet ?? 1), now, 0.08);
      side.pan.setTargetAtTime(pan, now, 0.08);
      // Slower means lower. Going away also sounds slightly lower than coming closer.
      const away = Math.max(-1, Math.min(1, (x * direction) / 3));
      source.playbackRate.setTargetAtTime(0.72 + 0.28 * (speed / variant.speed) - away * 0.035, now, 0.15);
    }
    if (sound.hornAt !== null && (x - sound.hornAt) * direction > 0) {
      if (Math.abs(x - sound.hornAt) < 1) variant.engine ? this.#horn(variant.engine, near, pan) : this.#bell(near, pan);
      sound.hornAt = null;
    }
  }

  #output(volume, pan, cutoff = 2600) {
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();
    const side = this.context.createStereoPanner();
    filter.frequency.value = cutoff;
    gain.gain.value = volume;
    side.pan.value = pan;
    filter.connect(gain).connect(side).connect(this.output);
    return filter;
  }

  #note(output, { type, from, to = from, start, length, volume, attack = 0.012 }) {
    const at = this.context.currentTime + start;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, at);
    oscillator.frequency.exponentialRampToValueAtTime(to, at + length);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + attack);
    gain.gain.setValueAtTime(volume, at + Math.max(attack, length - 0.05));
    gain.gain.linearRampToValueAtTime(0, at + length);
    oscillator.connect(gain).connect(output);
    oscillator.start(at);
    oscillator.stop(at + length + 0.02);
  }

  #horn(name, near, pan) {
    const [tones, length] = HORN[name];
    const output = this.#output(0.035 + 0.06 * near, pan, 1900);
    const beeps = 1 + Math.floor(Math.random() * 2.6);
    for (let i = 0; i < beeps; i++) for (const from of tones) this.#note(output, { type: 'sawtooth', from, start: i * (length + 0.08), length, volume: 0.5 });
  }

  #bell(near, pan) {
    const output = this.#output(0.03 + 0.04 * near, pan, 9000);
    for (let i = 0; i < 6; i++) for (const from of [2430, 3890]) this.#note(output, { type: 'sine', from, start: (i % 3) * 0.07 + Math.floor(i / 3) * 0.36, length: 0.16, volume: 0.35, attack: 0.002 });
  }

  /** The whistle of a pressure cooker behind some window. */
  #cooker() {
    const output = this.#output(0.016, Math.random() * 1.6 - 0.8, 3200);
    for (const [from, volume] of [[1480, 0.6], [1517, 0.5], [2960, 0.2]]) this.#note(output, { type: 'triangle', from: from * 0.9, to: from, start: 0, length: 1.5, volume, attack: 0.25 });
  }

  /** Pots and ladles. */
  #pots() {
    const output = this.#output(0.02, Math.random() * 1.6 - 0.8, 4200), tone = 700 + Math.random() * 500;
    for (let i = 0; i < 2 + Math.random() * 3; i++) for (const part of [1, 1.83, 2.71]) this.#note(output, { type: 'sine', from: tone * part, start: i * 0.19 + Math.random() * 0.04, length: 0.13, volume: 0.5 / part, attack: 0.002 });
  }

  /** Sparrows on the eaves: a few quick chirps, never quite the same. */
  #bird() {
    const output = this.#output(0.02 + Math.random() * 0.025, Math.random() * 1.6 - 0.8, 9000);
    const pitch = 3300 + Math.random() * 1100, chirps = 2 + Math.floor(Math.random() * 4);
    let start = 0;
    for (let i = 0; i < chirps; i++) {
      const top = pitch * (0.92 + Math.random() * 0.2);
      this.#note(output, { type: 'sine', from: top, to: top * 1.28, start, length: 0.045, volume: 0.6, attack: 0.008 });
      this.#note(output, { type: 'sine', from: top * 1.28, to: top * 0.8, start: start + 0.042, length: 0.065, volume: 0.6, attack: 0.004 });
      start += 0.13 + Math.random() * 0.14;
    }
  }
}
