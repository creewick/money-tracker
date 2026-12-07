import { NBSP } from '../format/NBSP';
import { bindShortWords } from './bindShortWords';
import { declineWords } from './declineWords';
import { insertValues } from './insertValues';
import type { Values } from './Values';

const PLACEHOLDER = /\{([^}]+)\}/g;
const BEFORE_UNIT = / (?=[₸%])/g;

export function fillPhrase(phrase: string, values: Values): string | null {
  const names = [...phrase.matchAll(PLACEHOLDER)].map((match) => match[1] ?? '');
  if (names.some((name) => values[name] === undefined)) return null;
  const filled = insertValues(phrase, values);
  return bindShortWords(declineWords(filled).replace(BEFORE_UNIT, NBSP));
}
