import { describe, expect, it } from 'vitest';
import { fillPhrase } from './fillPhrase';
import { PHRASES } from './PHRASES';
import { SITUATIONS } from './SITUATIONS';

const TITLE_LIMIT = 17;

describe('PHRASES', () => {
  it('has wording for every situation and nothing else', () => {
    const ids = SITUATIONS.map((s) => s.id).sort();
    expect(Object.keys(PHRASES).sort()).toEqual(ids);
  });

  it('keeps titles short', () => {
    const titles = Object.values(PHRASES).flatMap((list) => list.map(([title]) => title));
    expect(titles.filter((title) => title.length > TITLE_LIMIT)).toEqual([]);
  });

  it('has no quotes', () => {
    expect(JSON.stringify(PHRASES)).not.toMatch(/[«»]/);
  });

  it('is skipped when a value is missing', () => {
    expect(fillPhrase('{сумма} ₸', {})).toBeNull();
    expect(fillPhrase('{сумма} ₸', { сумма: '5' })).toBe('5 ₸');
  });
});
