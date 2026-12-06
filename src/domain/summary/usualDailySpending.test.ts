import { describe, expect, it } from 'vitest';
import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { StatementOperation } from '../statement/StatementOperation';
import { usualDailySpending } from './usualDailySpending';

const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);

function purchase(date: string, amount: number): StatementOperation {
  return { key: date, date, amount, type: 'buy', merchant: 'TEST COFFEE', note: '' };
}

describe('usualDailySpending', () => {
  it('has no usual spending without earlier months', () => {
    expect(usualDailySpending([], categories, '2026-05')).toBeNull();
    expect(usualDailySpending([purchase('2026-05-02', -900)], categories, '2026-05')).toBeNull();
  });

  it('is the earlier months spending per day of those months', () => {
    const operations = [purchase('2026-04-10', -3000), purchase('2026-03-10', -3100)];
    expect(usualDailySpending(operations, categories, '2026-05')).toBe(6100 / 61);
  });
});
