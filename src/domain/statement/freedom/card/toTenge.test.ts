import { describe, expect, it } from 'vitest';
import { toTenge } from './toTenge';

const row = { date: '', amount: '-2.00 $', currency: 'USD', operation: '', details: '' };

describe('toTenge', () => {
  it('converts dollars and keeps the original amount as a note', () => {
    expect(toTenge(row, -2, 500)).toEqual({ amount: -1000, note: '-2.00 $' });
  });

  it('skips dollars without a rate and other currencies', () => {
    expect(toTenge(row, -2, null)).toBeNull();
    expect(toTenge({ ...row, currency: 'EUR' }, -2, 500)).toBeNull();
  });
});
