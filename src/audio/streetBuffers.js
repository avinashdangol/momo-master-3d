/**
 * The raw material of the street sound, calculated once as plain numbers. Every loop ends where
 * it begins, so it repeats without a click. No recordings are used.
 */
export const RATE = 22050;

const TAU = Math.PI * 2;

/** Repeats what sticks out past the end at the beginning, and evens out the volume. */
function finish(samples, loudness) {
  let sum = 0, mean = 0;
  for (const sample of samples) mean += sample;
  mean /= samples.length;
  for (let i = 0; i < samples.length; i++) sum += (samples[i] -= mean) ** 2;
  const gain = loudness / Math.sqrt(sum / samples.length);
  // Soft limit, so that a sudden peak does not crackle.
  for (let i = 0; i < samples.length; i++) samples[i] = Math.tanh(samples[i] * gain);
  return samples;
}

/** Band-pass filter with its own memory. Its tone is set again only now and then, because that is the slow part. */
function resonator() {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0, alpha = 0, turn = 0, calls = 0;
  return (x, frequency, width) => {
    if (calls++ % 24 === 0) {
      const w = (TAU * frequency) / RATE;
      alpha = (Math.sin(w) * width) / (2 * frequency);
      turn = 2 * Math.cos(w);
    }
    const y = (alpha * (x - x2) + turn * y1 - (1 - alpha) * y2) / (1 + alpha);
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

/** Wide, low noise: a city further away. */
export function rumble(random = Math.random, seconds = 7) {
  const length = Math.round(seconds * RATE), fade = RATE;
  const raw = new Float32Array(length + fade);
  let slow = 0, slower = 0;
  for (let i = 0; i < raw.length; i++) {
    slow += ((random() * 2 - 1) - slow) * 0.06;
    slower += (slow - slower) * 0.09;
    raw[i] = slower;
  }
  const samples = raw.slice(0, length);
  for (let i = 0; i < fade; i++) {
    const share = i / fade;
    samples[i] = raw[i] * Math.sqrt(share) + raw[length + i] * Math.sqrt(1 - share);
  }
  return finish(samples, 0.2);
}

/** Steady rain with single drops on the awning. */
export function rainfall(random = Math.random, seconds = 5) {
  const length = Math.round(seconds * RATE);
  const samples = Float32Array.from({ length }, () => (random() * 2 - 1) * 0.35);
  for (let drop = 0; drop < seconds * 70; drop++) {
    const start = Math.floor(random() * length), strength = random(), tone = 500 + random() * 1300;
    for (let i = 0; i < 260; i++) samples[(start + i) % length] += Math.sin((TAU * tone * i) / RATE) * Math.exp(-i / 50) * strength;
  }
  return finish(samples, 0.16);
}

/** Vowels as pairs of the two strongest mouth resonances, in hertz. */
const VOWELS = [[310, 2100], [420, 1850], [600, 1500], [720, 1180], [500, 900], [360, 820]];

/** People chatting: several voices with their own pitch, rhythm and pauses. No real words. */
export function chatter(random = Math.random, seconds = 11, voices = 7) {
  const length = Math.round(seconds * RATE);
  const samples = new Float32Array(length);
  const between = (from, to) => from + random() * (to - from);
  for (let voice = 0; voice < voices; voice++) {
    const base = voice % 2 ? between(170, 225) : between(100, 140);
    const size = voice % 2 ? 1.14 : 1;
    const level = between(0.4, 1);
    let at = Math.round(random() * length);
    const end = at + length - RATE;
    let phase = 0, low = 0, vowel = VOWELS[0];
    const mouth = [resonator(), resonator(), resonator()];
    while (at < end) {
      const syllables = 4 + Math.floor(random() * 9);
      const melody = between(-0.1, 0.14);
      for (let s = 0; s < syllables && at < end; s++) {
        const next = VOWELS[Math.floor(random() * VOWELS.length)];
        const duration = Math.round(between(0.11, 0.23) * RATE);
        const stress = between(0.55, 1), breathy = random() < 0.35;
        for (let i = 0; i < duration; i++) {
          const share = i / duration;
          const glide = Math.min(1, share * 3);
          const pitch = base * (1 + melody * (1 - s / syllables) + 0.05 * Math.sin(share * Math.PI) * stress + 0.012 * Math.sin((at + i) / 640));
          phase = (phase + pitch / RATE) % 1;
          low += ((1 - 2 * phase) - low) * 0.35;
          const noise = random() * 2 - 1;
          const source = low + noise * 0.05;
          const f1 = (vowel[0] + (next[0] - vowel[0]) * glide) * size, f2 = (vowel[1] + (next[1] - vowel[1]) * glide) * size;
          let value = mouth[0](source, f1, 90) + mouth[1](source, f2, 130) * 0.5 + mouth[2](source, 2700 * size, 260) * 0.16;
          value *= Math.sin(Math.min(1, share * 5) * Math.PI / 2) * Math.cos(Math.max(0, share - 0.6) / 0.4 * Math.PI / 2 * 0.9);
          if (breathy && share < 0.2) value += noise * 0.05 * Math.sin(share * 5 * Math.PI);
          samples[(at + i) % length] += value * stress * level;
        }
        at += duration;
        vowel = next;
      }
      at += Math.round(between(0.35, 1.9) * RATE);
    }
  }
  return finish(samples, 0.16);
}

/** `beats` are explosions per second. `body` is the tone of the exhaust, `rough` its hiss. */
const ENGINES = {
  scooter: { beats: 46, body: 165, decay: 70, rough: 0.35, uneven: 0.25 },
  car: { beats: 62, body: 92, decay: 45, rough: 0.16, uneven: 0.12 },
  bus: { beats: 38, body: 74, decay: 38, rough: 0.4, uneven: 0.2 },
};

export function engine(name, random = Math.random, seconds = 2) {
  const length = Math.round(seconds * RATE);
  const samples = new Float32Array(length);
  if (name === 'electric') {
    // A quiet whine. Whole numbers of waves fit into the loop.
    for (let i = 0; i < length; i++) {
      const t = i / RATE;
      samples[i] = Math.sin(TAU * 236 * t) + 0.5 * Math.sin(TAU * 472 * t + Math.sin(TAU * 3 * t) * 0.4) + 0.22 * Math.sin(TAU * 708 * t) + (random() - 0.5) * 0.25;
    }
    return finish(samples, 0.12);
  }
  const { beats, body, decay, rough, uneven } = ENGINES[name];
  const count = Math.round(beats * seconds);
  for (let beat = 0; beat < count; beat++) {
    const start = Math.round((beat + (random() - 0.5) * uneven * 0.5) / count * length) + length;
    const strength = 1 - random() * uneven;
    let hiss = 0;
    for (let i = 0; i < RATE * 0.09; i++) {
      const t = i / RATE, fall = Math.exp(-t * decay) * Math.min(1, i / 12);
      hiss += ((random() * 2 - 1) - hiss) * 0.3;
      samples[(start + i) % length] += strength * fall * (Math.sin(TAU * body * t) + 0.45 * Math.sin(TAU * body * 2.13 * t) + hiss * rough * 2.5);
    }
  }
  return finish(samples, 0.2);
}
