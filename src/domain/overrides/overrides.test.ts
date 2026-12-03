import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import { categoryOf } from '../categories/categoryOf';
import type { CardMonth } from '../ledger/CardMonth';
import type { StatementOperation } from '../statement/StatementOperation';
import { EMPTY_OVERRIDES } from './EMPTY_OVERRIDES';
import { noteOf } from './noteOf';
import { operationRef } from './operationRef';
import { setOperationCategory } from './setOperationCategory';
import { setOperationNote } from './setOperationNote';
import { withOverrides } from './withOverrides';

const op = (key: string, merchant: string): StatementOperation => ({
  key,
  date: '2026-12-02',
  amount: -500,
  type: 'buy',
  merchant,
  note: '',
});
const month: CardMonth = {
  operations: [op('a', 'TEST SHOP'), op('b', 'TEST SHOP'), op('c', 'WOLT.COM')],
  balances: [],
  sources: [],
};
const data = {
  cardMonths: new Map([['gold', new Map([['2026-12', month]])]]),
  deposits: new Map(),
};
const categoriesOf = (overrides: typeof EMPTY_OVERRIDES): string[] => {
  const operations =
    withOverrides(data, overrides).cardMonths.get('gold')?.get('2026-12')?.operations ?? [];
  return operations.map((o) => categoryOf(o, BUILTIN_CATEGORIES));
};
const choice = (key: string, categoryId: string, forMerchant: boolean) => ({
  ref: operationRef('gold', key),
  merchantKey: 'buy:test shop',
  categoryId,
  forMerchant,
});

describe('operation overrides', () => {
  it('moves one operation to another category', () => {
    expect(
      categoriesOf(setOperationCategory(EMPTY_OVERRIDES, choice('a', 'gifts', false))),
    ).toEqual(['gifts', 'none', 'delivery']);
  });

  it('moves every operation of a merchant, and the merchant rule replaces the one-off choice', () => {
    const once = setOperationCategory(EMPTY_OVERRIDES, choice('a', 'gifts', false));
    expect(categoriesOf(setOperationCategory(once, choice('a', 'groceries', true)))).toEqual([
      'groceries',
      'groceries',
      'delivery',
    ]);
  });

  it('keeps a note that differs from the statement and drops one typed back to it', () => {
    const ref = operationRef('gold', 'a');
    const noted = setOperationNote(EMPTY_OVERRIDES, {
      ref,
      note: 'на день рождения',
      statementNote: '',
    });
    const operation = withOverrides(data, noted).cardMonths.get('gold')?.get('2026-12')
      ?.operations[0];
    expect(operation && noteOf(operation)).toBe('на день рождения');
    expect(setOperationNote(noted, { ref, note: ' ', statementNote: '' }).notes).toEqual({});
  });
});
