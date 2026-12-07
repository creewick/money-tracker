import { NBSP } from '../format/NBSP';
import { bindPrepositions } from './bindPrepositions';
import { declineWords } from './declineWords';
import type { Values } from './Values';

const PLACEHOLDER = /\{([^}]+)\}/g;
const BEFORE_UNIT = / (?=[₸%])/g;

export function fillPhrase(phrase: string, values: Values): string | null {
  const names = [...phrase.matchAll(PLACEHOLDER)].map((match) => match[1] ?? '');
  if (names.some((name) => values[name] === undefined)) return null;
  const filled = phrase.replace(PLACEHOLDER, (_, name: string) => values[name] ?? '');
  return bindPrepositions(declineWords(filled).replace(BEFORE_UNIT, NBSP));
}
