import { describe, expect, it } from 'vitest';
import { NBSP } from '../format/NBSP';
import { declineWords } from './declineWords';
import { PHRASES } from './PHRASES';

const decline = (count: number): string =>
  declineWords(`${String(count)} [операция|операции|операций]`);

describe('declineWords', () => {
  it('agrees the word with the number before it', () => {
    expect(decline(21)).toBe(`21${NBSP}операция`);
    expect(decline(23)).toBe(`23${NBSP}операции`);
    expect(decline(11)).toBe(`11${NBSP}операций`);
  });

  it('finds a number before every bracket in the phrases', () => {
    const texts = Object.values(PHRASES).flatMap((list) => list.map(([, text]) => text));
    const filled = texts.map((text) => declineWords(text.replace(/\{(число|дней)\}/g, '5')));
    expect(filled.filter((text) => text.includes('['))).toEqual([]);
  });
});
