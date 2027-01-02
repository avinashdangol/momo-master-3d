/**
 * Two short pieces, written for this game and played by the computer: no recordings and no existing melody.
 * `newari` is in the manner of a Newar street band: a big drum with a deep and a bright side, thin cymbals and a flute.
 * `mani` is a slow chant of the six syllables om ma ni pad me hum, over a drone and a singing bowl.
 */
const hertz = (root, steps) => root * 2 ** (steps / 12);

const BEAT = 0.56;
/** One bar of four beats: [beat, side of the drum, strength]. */
const DRUM = [[0, 'deep', 1], [0.5, 'bright', 0.45], [1, 'bright', 0.7], [1.75, 'deep', 0.5], [2, 'deep', 0.85], [2.5, 'bright', 0.5], [3, 'bright', 0.8], [3.5, 'bright', 0.5]];
const DRUM_LAST = [[0, 'deep', 1], [0.5, 'deep', 0.6], [1, 'bright', 0.8], [1.5, 'bright', 0.6], [2, 'deep', 0.9], [2.25, 'bright', 0.5], [2.5, 'bright', 0.6], [2.75, 'bright', 0.7], [3, 'deep', 1], [3.5, 'bright', 0.8]];
/** Flute notes, one list for each bar: [steps above the root, beats]. Five notes only: 0, 2, 5, 7, 9. */
const FLUTE = [
  [[7, 1.5], [9, 0.5], [7, 1], [5, 1]], [[2, 1], [5, 1], [7, 2]], [[9, 1], [12, 1], [9, 0.5], [7, 0.5], [5, 1]], [[7, 3], [null, 1]],
  [[12, 1.5], [14, 0.5], [12, 1], [9, 1]], [[7, 1], [9, 0.5], [7, 0.5], [5, 2]], [[2, 0.5], [5, 0.5], [7, 1], [5, 1], [2, 1]], [[0, 3], [null, 1]],
  [[null, 4]], [[null, 2], [5, 1], [7, 1]], [[9, 2], [7, 1], [5, 1]], [[7, 1], [5, 1], [2, 2]],
  [[5, 1], [7, 1], [9, 1], [12, 1]], [[14, 1], [12, 1], [9, 2]], [[7, 1], [5, 0.5], [2, 0.5], [5, 1], [2, 1]], [[0, 3], [null, 1]],
];

/** Shapes of the mouth: the middle of three bands in hertz, and how open it is. */
const VOWELS = { o: [430, 820, 2500, 1], a: [720, 1180, 2550, 1], i: [300, 2150, 2900, 0.75], e: [480, 1800, 2600, 0.9], u: [330, 760, 2300, 0.9], m: [240, 1000, 2200, 0.32] };
const SYLLABLES = [['o', 'm'], ['m', 'a'], ['m', 'i'], ['m', 'a'], ['m', 'e'], ['m', 'u', 'm']];
const SLOW = 1.15;
/** One line of the chant takes eight slow beats: the steps of the six syllables, then breath. */
const CHANT = [[0, 0, 2, 3, 2, 0], [0, 3, 5, 3, 2, 0], [5, 5, 7, 5, 3, 2], [3, 2, 0, 2, -2, 0]];

/** `parts` are short pieces: [when they start, how long they sound, what writes them]. They may overlap. */
export const TUNES = {
  newari: { length: FLUTE.length * 4 * BEAT, volume: 0.42, parts: FLUTE.map((notes, bar) => [bar * 4 * BEAT, 4 * BEAT + 0.8, (context, out) => writeBar(context, out, notes, bar)]) },
  mani: { length: CHANT.length * 8 * SLOW, volume: 0.5, parts: [[0, CHANT.length * 8 * SLOW + 1.6, writeDrone], ...CHANT.map((line, i) => [i * 8 * SLOW, 8 * SLOW, (context, out) => writeLine(context, out, line)])] },
};

/**
 * Plays a tune into memory, ready to go round without a gap. Each part is played alone and then added, because
 * the browser works on every note of a piece the whole time, also on those that are not heard yet.
 */
export async function render(name, rate = 22050) {
  const { length, parts } = TUNES[name], whole = new Float32Array(Math.round(length * rate));
  for (const [at, seconds, write] of parts) {
    const context = new OfflineAudioContext(1, Math.ceil(seconds * rate), rate), start = Math.round(at * rate);
    write(context, context.destination);
    const sound = (await context.startRendering()).getChannelData(0);
    // What is still heard after the end belongs to the beginning of the next round.
    for (let i = 0; i < sound.length; i++) whole[(start + i) % whole.length] += sound[i];
  }
  let peak = 0;
  for (const value of whole) peak = Math.max(peak, Math.abs(value));
  for (let i = 0; i < whole.length; i++) whole[i] *= 0.9 / peak;
  const buffer = new AudioBuffer({ length: whole.length, numberOfChannels: 1, sampleRate: rate });
  buffer.copyToChannel(whole, 0);
  return buffer;
}

function fade(context, out, at, points) {
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, at);
  for (const [after, volume] of points) gain.gain.linearRampToValueAtTime(volume, at + after);
  gain.connect(out);
  return gain;
}

function tone(context, out, at, length, type, from, to = from) {
  const voice = context.createOscillator();
  voice.type = type;
  voice.frequency.setValueAtTime(from, at);
  if (to !== from) voice.frequency.exponentialRampToValueAtTime(to, at + Math.min(length, 0.12));
  voice.connect(out);
  voice.start(at);
  voice.stop(at + length);
  return voice;
}

const hiss = new WeakMap();
function noise(context, out, at, length, type, frequency, q = 0.8) {
  if (!hiss.has(context)) {
    const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    hiss.set(context, buffer);
  }
  const source = context.createBufferSource(), filter = context.createBiquadFilter();
  source.buffer = hiss.get(context);
  source.loop = true;
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = q;
  source.connect(filter).connect(out);
  source.start(at, Math.random() * 0.5);
  source.stop(at + length);
}

function writeBar(context, room, notes, bar) {
  const root = 440;
  for (const [beat, side, strength] of bar % 4 === 3 ? DRUM_LAST : DRUM) {
    const when = beat * BEAT;
    if (side === 'deep') {
      tone(context, fade(context, room, when, [[0.004, 0.75 * strength], [0.12, 0.3 * strength], [0.42, 0]]), when, 0.45, 'sine', 128, 74);
      noise(context, fade(context, room, when, [[0.002, 0.2 * strength], [0.05, 0]]), when, 0.06, 'lowpass', 500);
    } else {
      tone(context, fade(context, room, when, [[0.003, 0.26 * strength], [0.13, 0]]), when, 0.15, 'triangle', 330, 262);
      noise(context, fade(context, room, when, [[0.002, 0.24 * strength], [0.07, 0]]), when, 0.08, 'bandpass', 1500);
    }
  }
  // The cymbals: closed on every beat, open on the first one of every second bar.
  for (let beat = 0; beat < 4; beat++) {
    const open = beat === 0 && bar % 2 === 0, when = beat * BEAT, length = open ? 0.75 : 0.13;
    noise(context, fade(context, room, when, [[0.003, open ? 0.1 : 0.07], [length, 0]]), when, length + 0.02, 'highpass', 5200);
  }
  let beat = 0;
  for (const [steps, beats] of notes) {
    const when = beat * BEAT, length = beats * BEAT;
    beat += beats;
    if (steps === null) continue;
    const pitch = hertz(root, steps), envelope = fade(context, room, when, [[0.07, 0.2], [Math.max(0.08, length - 0.09), 0.16], [length + 0.03, 0]]);
    const flute = tone(context, envelope, when, length + 0.05, 'sine', pitch * 0.965, pitch), second = context.createGain();
    second.gain.value = 0.16;
    second.connect(envelope);
    tone(context, second, when, length + 0.05, 'triangle', pitch * 2);
    // Long notes tremble a little, as from a breath.
    const shake = context.createOscillator(), depth = context.createGain();
    shake.frequency.value = 5.2;
    depth.gain.setValueAtTime(0, when);
    depth.gain.linearRampToValueAtTime(pitch * 0.009, when + Math.min(length, 0.6));
    shake.connect(depth).connect(flute.frequency);
    shake.start(when);
    shake.stop(when + length + 0.05);
    noise(context, fade(context, room, when, [[0.03, 0.018], [length, 0]]), when, length, 'bandpass', pitch * 2, 2);
  }
}

const LOW = 130.8;
function writeDrone(context, out) {
  const whole = CHANT.length * 8 * SLOW;
  for (const [pitch, volume] of [[LOW / 2, 0.11], [LOW * 0.75, 0.05], [LOW, 0.045]]) tone(context, fade(context, out, 0, [[1.5, volume], [whole - 0.2, volume], [whole + 1.4, 0]]), 0, whole + 1.5, 'triangle', pitch);
}

function writeLine(context, out, line) {
  // The bowl, with its own slow beating.
  for (const [part, volume, length] of [[1, 0.11, 6.5], [1.006, 0.09, 6.5], [2.72, 0.05, 3.6], [5.15, 0.02, 1.6]]) tone(context, fade(context, out, 0, [[0.008, volume], [length * 0.3, volume * 0.4], [length, 0]]), 0, length + 0.02, 'sine', LOW * 2 * part);
  // Three people, never quite together.
  for (const [octave, late, off, volume] of [[1, 0, 1, 0.34], [1, 0.035, 1.006, 0.24], [0.5, 0.02, 0.997, 0.3]]) sing(context, out, late, line, LOW * octave * off, volume);
}

/** Sings one line: a buzzing tone through three bands that move from one mouth shape to the next. */
function sing(context, out, at, line, root, volume) {
  const length = line.length * SLOW + 0.7, voice = context.createOscillator(), breath = fade(context, out, at, [[0.15, volume], [length - 0.6, volume], [length, 0]]);
  voice.type = 'sawtooth';
  const bands = [[1, 7], [0.5, 9], [0.16, 11]].map(([loud, q]) => {
    const filter = context.createBiquadFilter(), gain = context.createGain();
    filter.type = 'bandpass';
    filter.Q.value = q;
    gain.gain.value = loud;
    voice.connect(filter).connect(gain).connect(breath);
    return [filter.frequency, gain.gain, loud];
  });
  const shape = (name, when, quick) => bands.forEach(([frequency, gain, loud], i) => {
    frequency.setTargetAtTime(VOWELS[name][i], when, quick);
    gain.setTargetAtTime(loud * VOWELS[name][3], when, quick);
  });
  line.forEach((steps, i) => {
    const when = at + i * SLOW, sounds = SYLLABLES[i], long = i === line.length - 1 ? SLOW + 0.5 : SLOW;
    voice.frequency.setTargetAtTime(hertz(root, steps), when, i ? 0.05 : 0.001);
    if (sounds[0] === 'm') { shape('m', when, 0.02); shape(sounds[1], when + 0.16, 0.05); } else shape(sounds[0], when, 0.02);
    if (sounds.at(-1) === 'm') shape('m', when + long * 0.62, 0.07);
  });
  const shake = context.createOscillator(), depth = context.createGain();
  shake.frequency.value = 4.6;
  depth.gain.value = root * 0.006;
  shake.connect(depth).connect(voice.frequency);
  for (const each of [voice, shake]) { each.start(at); each.stop(at + length + 0.05); }
}
