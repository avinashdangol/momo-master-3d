import en from '../data/locales/en.json';

const locales = { en };
let current = 'en';

/** Add a language by importing its JSON file and listing it in `locales`. */
export function setLocale(code) {
  if (!(code in locales)) throw new Error(`Unknown locale: ${code}`);
  current = code;
  document.documentElement.lang = code;
}

/** Looks up text and fills in {placeholders}. Falls back to English, then to the key itself. */
export function t(key, values = {}) {
  const text = locales[current][key] ?? en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}
