import { describe, expect, it } from 'vitest';
import { depositBounds } from './depositBounds';

describe('depositBounds', () => {
  it('refuses a summary without balances', () => {
    expect(() => depositBounds('')).toThrow('Не нашёл остаток депозита');
  });
});
