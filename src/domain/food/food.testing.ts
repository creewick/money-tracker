import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { StatementOperation } from '../statement/StatementOperation';

export const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
export const MONTH = '2026-10';

export function spend(amount: number, category: string, month = MONTH): StatementOperation {
  const key = `${month}|${category}|${String(amount)}`;
  return {
    key,
    date: `${month}-05`,
    amount: -amount,
    type: 'buy',
    merchant: 'TEST SHOP',
    note: '',
    category,
  };
}

export const monthOperations = [
  spend(600, 'groceries'),
  spend(300, 'delivery'),
  spend(100, 'cafe'),
  spend(500, 'games'),
];
