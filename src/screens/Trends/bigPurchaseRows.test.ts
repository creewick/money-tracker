import { describe, expect, it } from 'vitest';
import type { BigPurchase } from '../../domain/trends/BigPurchase';
import { on, spend } from '../../domain/trends/trends.testing';
import { bigPurchaseRows } from './bigPurchaseRows';

const record = spend(on('2026-12', 5), 30000, 'shopping');
const BIG: BigPurchase = {
  purchase: { record, month: '2026-12', day: 5, categoryId: 'shopping', amount: 30000 },
  share: 0.25,
};

describe('bigPurchaseRows', () => {
  it('shows the purchase and the whole month', () => {
    const [purchase, month] = bigPurchaseRows(BIG);
    expect(purchase).toMatchObject({ label: 'Покупка', share: 0.25, current: true });
    expect(month).toMatchObject({ label: 'Декабрь', share: 1, current: false });
  });

  it('derives the month total from the share', () => {
    const month = bigPurchaseRows(BIG)[1];
    expect(month?.value.replace(/\s/g, '')).toBe('120000');
  });
});
