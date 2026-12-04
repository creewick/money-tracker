import { describe, expect, it } from 'vitest';
import { deleteCategory } from '../categories/deleteCategory';
import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { StatementOperation } from '../statement/StatementOperation';
import { sumCategoryExpenses } from './sumCategoryExpenses';

function op(
  amount: number,
  merchant: string,
  extra: Partial<StatementOperation> = {},
): StatementOperation {
  return {
    key: `${merchant}${String(amount)}`,
    date: '2026-06-15',
    amount,
    type: 'buy',
    merchant,
    note: '',
    ...extra,
  };
}

const operations = [
  op(-300, 'TEST COFFEE'),
  op(-100, 'TEST COFFEE'),
  op(-500, 'WOLT.COM'),
  op(-50, 'ИП ТЕСТОВ'),
  op(-1000, 'На депозит', { type: 'own_out' }),
  op(5000, 'Зарплата TEST', { type: 'topup' }),
  op(-700, 'WOLT.COM', { date: '2026-05-31' }),
];

describe('sumCategoryExpenses', () => {
  it('adds up the month spending by category, biggest first, without own transfers and income', () => {
    const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
    expect(sumCategoryExpenses({ operations, categories, month: '2026-06' })).toEqual([
      { categoryId: 'delivery', amount: 500 },
      { categoryId: 'cafe', amount: 400 },
      { categoryId: 'none', amount: 50 },
    ]);
  });

  it('puts the spending of a deleted category into «Без категории»', () => {
    const categories = effectiveCategories(deleteCategory(EMPTY_CATEGORY_SETTINGS, 'cafe'));
    expect(sumCategoryExpenses({ operations, categories, month: '2026-06' })).toEqual([
      { categoryId: 'delivery', amount: 500 },
      { categoryId: 'none', amount: 450 },
    ]);
  });

  it('takes refunds off their category and drops a category the refunds cover', () => {
    const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
    const refunds = [op(150, 'TEST COFFEE'), op(600, 'WOLT.COM')];
    expect(
      sumCategoryExpenses({
        operations: [...operations, ...refunds],
        categories,
        month: '2026-06',
      }),
    ).toEqual([
      { categoryId: 'cafe', amount: 250 },
      { categoryId: 'none', amount: 50 },
    ]);
  });
});
