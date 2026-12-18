import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { StatementOperation } from '../statement/StatementOperation';

export const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);

export function op(date: string, amount: number, merchant = 'TEST SHOP'): StatementOperation {
  const key = `${date}|${merchant}|${String(amount)}`;
  const type = amount > 0 ? 'topup' : 'buy';
  return { key, date, amount, type, merchant, note: '' };
}

export const operations = [
  op('2025-12-10', -1000),
  op('2026-01-05', 50000, 'TEST EMPLOYER'),
  op('2026-01-10', -3000, 'TEST COFFEE'),
  op('2026-03-12', -9000, 'WOLT.COM'),
  op('2026-03-20', -1000, 'TEST COFFEE'),
  op('2026-12-01', 50000, 'TEST EMPLOYER'),
];
