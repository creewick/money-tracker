import { describe, expect, it } from 'vitest';
import { unsortedTipText } from './unsortedTipText';

describe('unsortedTipText', () => {
  it.each([
    [1, '1 операцию.'],
    [3, '3 операции.'],
    [12, '12 операций.'],
  ])('declines the word for %i', (count, ending) => {
    expect(unsortedTipText(count).endsWith(ending)).toBe(true);
  });
});
