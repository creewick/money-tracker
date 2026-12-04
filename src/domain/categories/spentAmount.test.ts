import { describe, expect, it } from 'vitest';
import type { StatementOperation } from '../statement/StatementOperation';
import { effectiveCategories } from './effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from './EMPTY_CATEGORY_SETTINGS';
import { operationKind } from './operationKind';
import { receivedAmount } from './receivedAmount';
import { spentAmount } from './spentAmount';
import { spentByCategory } from './spentByCategory';

const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);

function op(amount: number, extra: Partial<StatementOperation> = {}): StatementOperation {
  return {
    key: 'k',
    date: '2026-06-15',
    amount,
    type: 'buy',
    merchant: 'WOLT.COM',
    note: '',
    ...extra,
  };
}

describe('spending and income of an operation', () => {
  it('tells the kind of the operation by its category', () => {
    expect(operationKind(op(-100), categories)).toBe('expense');
    expect(operationKind(op(100, { type: 'topup' }), categories)).toBe('income');
    expect(operationKind(op(-100, { type: 'own_out' }), categories)).toBe('internal');
  });

  it('counts a purchase as spent and a refund as spent back', () => {
    expect(spentAmount(op(-100), categories)).toBe(100);
    expect(spentAmount(op(40), categories)).toBe(-40);
    expect(receivedAmount(op(40), categories)).toBe(0);
  });

  it('counts income as received and leaves own transfers out', () => {
    const salary = op(5000, { type: 'topup', merchant: 'Зарплата TEST' });
    expect(receivedAmount(salary, categories)).toBe(5000);
    expect(spentAmount(salary, categories)).toBe(0);
    expect(spentAmount(op(-100, { type: 'own_out' }), categories)).toBe(0);
  });

  it('follows the category the user picked for a refund', () => {
    const refund = op(300, { type: 'topup', merchant: 'TEST SHOP', category: 'cafe' });
    expect(spentAmount(refund, categories)).toBe(-300);
  });
});

describe('spentByCategory', () => {
  it('nets refunds against their category and drops categories with nothing spent', () => {
    const operations = [
      op(-500),
      op(200),
      op(-100, { merchant: 'TEST COFFEE' }),
      op(100, { merchant: 'TEST COFFEE' }),
      op(5000, { type: 'topup' }),
    ];
    expect(spentByCategory(operations, categories)).toEqual(new Map([['delivery', 300]]));
  });
});
