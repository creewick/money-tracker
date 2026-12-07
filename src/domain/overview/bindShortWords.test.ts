import { describe, expect, it } from 'vitest';
import { NBSP } from '../format/NBSP';
import { bindShortWords } from './bindShortWords';

describe('bindShortWords', () => {
  it('ties prepositions and conjunctions to the next word', () => {
    const text = bindShortWords('На счетах и в копилке, а дома');
    expect(text).toBe(`На${NBSP}счетах и${NBSP}в${NBSP}копилке, а${NBSP}дома`);
  });

  it('leaves word endings alone', () => {
    expect(bindShortWords('Запас меньше')).toBe('Запас меньше');
  });
});
