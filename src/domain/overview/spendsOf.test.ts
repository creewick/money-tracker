import { describe, expect, it } from 'vitest';
import { input, spend } from './overview.testing';
import { spendsOf } from './spendsOf';

describe('spendsOf', () => {
  const operations = [spend('2026-11-05', 1000, 'groceries'), spend('2026-11-06', 500, 'cafe')];

  it('lists every spend by default', () => {
    expect(spendsOf(input(operations))).toHaveLength(2);
  });

  it('skips categories hidden from trends', () => {
    const base = input(operations);
    const categories = base.categories.map((c) =>
      c.id === 'cafe' ? { ...c, showInTrends: false } : c,
    );
    expect(spendsOf({ ...base, categories }).map((s) => s.categoryId)).toEqual(['groceries']);
  });

  it('skips merchants hidden from trends', () => {
    const base = input(operations);
    expect(spendsOf({ ...base, hiddenMerchants: new Set(['buy:test shop']) })).toEqual([]);
  });
});
