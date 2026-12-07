import { describe, expect, it } from 'vitest';
import { effectiveCategories } from './effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from './EMPTY_CATEGORY_SETTINGS';
import { orderForPicker } from './orderForPicker';

const ids = (currentId: string, amount: number) =>
  orderForPicker(effectiveCategories(EMPTY_CATEGORY_SETTINGS), { currentId, amount }).map(
    (c) => c.id,
  );

describe('orderForPicker', () => {
  it('puts uncategorized and own transfers at the end', () => {
    const order = ids('cafe', -100);
    expect(order[0]).toBe('groceries');
    expect(order.slice(-2)).toEqual(['none', 'own']);
  });

  it('starts with the kind of the current category or of the amount', () => {
    expect(ids('salary', 100)[0]).toBe('transfer_in');
    expect(ids('none', 100)[0]).toBe('transfer_in');
    expect(ids('cafe', 100)[0]).toBe('groceries');
  });
});
