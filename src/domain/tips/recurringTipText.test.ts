import { describe, expect, it } from 'vitest';
import { NBSP } from '../format/NBSP';
import { recurringTipText } from './recurringTipText';

describe('recurringTipText', () => {
  it.each([
    [21, '21 повторяющуюся операцию'],
    [3, '3 повторяющиеся операции'],
    [11, '11 повторяющихся операций'],
  ])('declines the words for %i', (count, words) => {
    expect(recurringTipText(count).replaceAll(NBSP, ' ')).toContain(words);
  });
});
