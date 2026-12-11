import { describe, expect, it } from 'vitest';
import { monthsAfter } from './monthsAfter';
import { ledger, TODAY } from './savings.testing';
import { savingsLine } from './savingsLine';

describe('monthsAfter', () => {
  it('считает месяцы через границу года', () => {
    expect(monthsAfter('2026-11', '2027-01')).toBe(2);
  });
});

describe('savingsLine', () => {
  const line = savingsLine(ledger, ['2026-10', '2026-11', '2026-12', '2027-01'], TODAY);

  it('факт идёт до текущего месяца', () => {
    expect(line.fact).toEqual([4500, 4500, null, null]);
  });

  it('прогноз начинается с последнего факта и уходит в будущее', () => {
    expect(line.forecast[0]).toBeNull();
    expect(line.forecast[1]).toBe(4500);
    expect(line.forecast[2]).toBeGreaterThan(4500);
    expect(line.forecast[3]).toBeGreaterThan(line.forecast[2] ?? 0);
  });
});
