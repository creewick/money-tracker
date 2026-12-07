import type { Values } from './Values';

const PLACEHOLDER = /\{([^}]+)\}/g;
const SENTENCE_START = /(^|[.!?] )$/;
const CATEGORY_NAMES = new Set(['категория', 'вторая']);
const ABBREVIATION = /^\p{Lu}{2}/u;

export function insertValues(phrase: string, values: Values): string {
  return phrase.replace(PLACEHOLDER, (_, name: string, offset: number) => {
    const value = values[name] ?? '';
    const opens = SENTENCE_START.test(phrase.slice(0, offset));
    return opens || !CATEGORY_NAMES.has(name) ? value : lowerFirst(value);
  });
}

function lowerFirst(value: string): string {
  return ABBREVIATION.test(value) ? value : value.charAt(0).toLowerCase() + value.slice(1);
}
