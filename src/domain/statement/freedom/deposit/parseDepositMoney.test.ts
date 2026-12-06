import { describe, expect, it } from 'vitest';
import { parseDepositMoney } from './parseDepositMoney';

describe('parseDepositMoney', () => {
  it('reads both the summary and the table notation', () => {
    expect(parseDepositMoney('1 234.50')).toBe(1234.5);
    expect(parseDepositMoney('-1 234,50 ₸')).toBe(-1234.5);
  });
});
