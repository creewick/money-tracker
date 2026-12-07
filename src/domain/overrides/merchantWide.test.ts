import { describe, expect, it } from 'vitest';
import { dropMerchantCategory } from './dropMerchantCategory';
import { EMPTY_OVERRIDES } from './EMPTY_OVERRIDES';
import { isMerchantWide } from './isMerchantWide';
import { setOperationCategory } from './setOperationCategory';

const change = { ref: 'a|k', merchantKey: 'test shop', categoryId: 'cafe' };
const wide = setOperationCategory(EMPTY_OVERRIDES, { ...change, forMerchant: true });

describe('merchant wide category', () => {
  it('is on after the category is set for the merchant', () => {
    expect(isMerchantWide(EMPTY_OVERRIDES, change)).toBe(false);
    expect(isMerchantWide(wide, change)).toBe(true);
  });

  it('keeps the category on the operation when switched off', () => {
    const dropped = dropMerchantCategory(wide, change);
    expect(dropped.categories).toEqual({ 'a|k': 'cafe' });
    expect(dropped.merchants).toEqual({});
  });
});
