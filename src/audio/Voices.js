/** Names of common free voices that sound like a woman or a man. Others are told apart by pitch alone. */
const WOMEN = /hemkala|swara|female|zira|jenny|aria|sonia|libby|neerja|samantha|karen|moira|lekha|kalpana|heera|susan|hazel|ava|emma|michelle/i;
const MEN = /sagar|madhur|\bmale|david|mark|guy|ryan|christopher|eric|roger|steffan|daniel|alex\b|rishi|hemant|ravi|george|prabhat|andrew|brian/i;
/** Hindi uses the same letters, so a Hindi voice can read Nepali where there is no Nepali one. */
const LANGUAGES = { ne: ['ne', 'hi'], en: ['en'] };

/** The best voice for a language, or null. `woman` is true, false, or undefined when it does not matter. */
export function chooseVoice(voices, language, woman) {
  const wanted = woman ? WOMEN : MEN, other = woman ? MEN : WOMEN;
  for (const code of LANGUAGES[language]) {
    const able = voices.filter(({ lang }) => lang.toLowerCase().replace('_', '-').split('-')[0] === code);
    const score = ({ name, lang }) => (woman === undefined ? 0 : (wanted.test(name) && !(woman === false && /female/i.test(name)) ? 8 : other.test(name) ? -8 : 0))
      + (/natural|online|neural/i.test(name) ? 4 : 0) + (/google/i.test(name) ? 2 : 0) + (/en.(us|gb)/i.test(lang) ? 1 : 0);
    if (able.length) return able.reduce((best, voice) => (score(voice) > score(best) ? voice : best));
  }
  return null;
}

/** Says lines aloud with the voices that come with the browser. They are free, and no files are needed. */
export class Voices {
  constructor(settings, speech) {
    this.settings = settings;
    this.speech = speech;
    // Some browsers load their list only when somebody asks for it.
    speech?.getVoices();
  }

  /** iPhones speak only after something was said during a tap. */
  unlock() {
    if (this.unlocked || !this.speech) return;
    this.unlocked = true;
    const silence = new SpeechSynthesisUtterance(' ');
    silence.volume = 0;
    this.speech.speak(silence);
  }

  apply(settings) {
    this.settings = settings;
    if (settings.muted || !settings.voices) this.stop();
  }

  /** False when this browser cannot speak the language. */
  can(language) {
    return Boolean(this.speech && chooseVoice(this.speech.getVoices(), language));
  }

  /** `who` is { woman, age }, so that everybody sounds a little different. */
  say(text, language, { woman, age, next = false } = {}) {
    const { speech, settings } = this;
    if (!speech || settings.muted || !settings.voices) return false;
    const voice = chooseVoice(speech.getVoices(), language, woman);
    if (!voice) return false;
    if (!next) speech.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.voice = voice;
    line.lang = voice.lang;
    line.volume = settings.voices;
    line.pitch = { teen: 1.18, elder: 0.88 }[age] ?? 1;
    line.rate = { teen: 1.08, elder: 0.9 }[age] ?? 1;
    // Chrome forgets a line, and never finishes it, when nothing holds on to it.
    this.lines = [line, ...(next ? this.lines ?? [] : [])].slice(0, 3);
    speech.speak(line);
    return true;
  }

  stop() {
    this.speech?.cancel();
  }
}
