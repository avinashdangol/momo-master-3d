import { NEPALI } from '../data/nepali.js';
import { t } from './i18n.js';

/** What somebody says: `text` for the screen, `spoken` in Nepali letters, its `language`, and the `meaning` in English when it is Nepali. */
export function line(key, language, fill = () => ({})) {
  const [text, spoken] = (language === 'ne' && NEPALI[key]) || [];
  if (!text) return { text: t(key, fill(t)), spoken: t(key, fill(t)), language: 'en', meaning: null };
  const put = (words, letters) => words.replace(/\{(\w+)\}/g, (_, name) => fill((other, values = {}) => NEPALI[other][letters].replace(/\{(\w+)\}/g, (match, part) => values[part] ?? match))[name]);
  return { text: put(text, 0), spoken: put(spoken, 1), language, meaning: t(key, fill(t)) };
}

/** The dish of a customer, in the words of `say`. */
export const orderOf = ({ recipeId, extra }) => (say) => {
  const momo = say(`dish.${recipeId}`);
  return { dish: extra ? say('order.with', { dish: momo, extra: say(`with.${extra}`) }) : momo };
};
