import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { OperationType } from '../statement/OperationType';
import type { StatementOperation } from '../statement/StatementOperation';

export const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
export const MONTH = '2026-10';

type Parts = { amount: number; type: OperationType; category?: string; merchant?: string };

export function op({ amount, type, category, merchant = 'TEST SHOP' }: Parts): StatementOperation {
  const key = `${String(amount)}|${type}|${merchant}`;
  const base = { key, date: `${MONTH}-05`, amount, type, merchant, note: '' };
  return category === undefined ? base : { ...base, category };
}

export const salary = op({ amount: 1000, type: 'topup', category: 'salary' });
export const groceries = op({ amount: -300, type: 'buy', category: 'groceries' });
export const games = op({ amount: -400, type: 'buy', category: 'games' });
export const toDeposit = op({ amount: -100, type: 'own_out', merchant: 'На депозит D0' });
export const fromDeposit = op({ amount: 30, type: 'own_in', merchant: 'С депозита D0' });
export const toCard = op({ amount: -999, type: 'own_out', merchant: 'На Kaspi Gold' });
