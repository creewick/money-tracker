import { describe, expect, it } from 'vitest';
import type { Account } from '../accounts/Account';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import type { Category } from '../categories/Category';
import type { HintSources } from './HintSources';
import { searchHints } from './searchHints';

const card: Account = {
  id: 'gold',
  kind: 'card',
  bank: 'kaspi',
  name: 'Test Card',
  identifier: null,
  inBudget: true,
  color: 'red',
  icon: 'wallet',
  balance: null,
};
const deposit: Account = { ...card, id: 'dep', kind: 'deposit', name: 'Test Deposit' };
function categoryOf(id: string): Category {
  const category = BUILTIN_CATEGORIES.find((c) => c.id === id);
  if (category === undefined) throw new Error(`no category ${id}`);
  return category;
}
const sources: HintSources = {
  dates: ['2026-11-20', '2026-10-02'],
  accounts: [card, deposit],
  categories: BUILTIN_CATEGORIES,
  merchants: [
    { key: 'buy:test shop', name: 'Test Shop', count: 3, categoryId: 'groceries' },
    { key: 'buy:coffee', name: 'Coffee', count: 1, categoryId: 'cafe' },
  ],
  categoryOf,
};

describe('searchHints', () => {
  it('offers card accounts and merchants whose names contain the text, in groups', () => {
    const groups = searchHints('test', sources);
    expect(groups.map((g) => g.title)).toEqual(['Счета', 'Продавцы']);
    expect(groups[1]?.hints[0]).toMatchObject({
      chip: { kind: 'merchant', id: 'buy:test shop' },
      color: sources.categoryOf('groceries').color,
    });
  });

  it('offers a period first when the text reads as a date', () => {
    const groups = searchHints('ноябрь', sources);
    expect(groups[0]).toMatchObject({ title: 'Период', hints: [{ chip: { id: '2026-11' } }] });
  });
});

describe('searchTotal', () => {
  it('adds up the found operations, leaving transfers between own accounts out', async () => {
    const { searchTotal } = await import('./searchTotal');
    const op = (amount: number, categoryId: string) => ({
      operation: {
        key: String(amount),
        date: '2026-11-01',
        amount,
        type: 'buy' as const,
        merchant: 'X',
        note: '',
      },
      accountId: 'gold',
      categoryId,
      merchantKey: 'buy:x',
    });
    expect(
      searchTotal([op(-500, 'cafe'), op(2000, 'salary'), op(-9000, 'own')], (id) => id === 'own'),
    ).toBe(1500);
  });
});
