import { describe, expect, it } from 'vitest';
import { EMPTY_MERCHANT_SETTINGS } from './EMPTY_MERCHANT_SETTINGS';
import { applyMerchantNames } from './applyMerchantNames';
import { editMerchant } from './editMerchant';
import { hiddenMerchantKeys } from './hiddenMerchantKeys';
import { isMerchantShownInTrends } from './isMerchantShownInTrends';
import { merchantDisplayName } from './merchantDisplayName';
import { merchantNameIn } from './merchantNameIn';
import { normalizeMerchantEdit } from './normalizeMerchantEdit';
import type { OperationRecord } from '../search/OperationRecord';

describe('normalizeMerchantEdit', () => {
  it('drops an empty name and a default flag', () => {
    expect(normalizeMerchantEdit({ name: '', showInTrends: true })).toEqual({});
  });

  it('keeps a name and a disabled flag', () => {
    expect(normalizeMerchantEdit({ name: 'Test', showInTrends: false })).toEqual({
      name: 'Test',
      showInTrends: false,
    });
  });
});

describe('editMerchant', () => {
  it('stores the new name without mutating the source', () => {
    const next = editMerchant(EMPTY_MERCHANT_SETTINGS, 'a', { name: 'Test' });
    expect(next.edits).toEqual({ a: { name: 'Test' } });
    expect(EMPTY_MERCHANT_SETTINGS.edits).toEqual({});
  });

  it('removes the entry when nothing is left', () => {
    const named = editMerchant(EMPTY_MERCHANT_SETTINGS, 'a', { name: 'Test' });
    expect(editMerchant(named, 'a', { name: '' }).edits).toEqual({});
  });

  it('keeps other merchants', () => {
    const first = editMerchant(EMPTY_MERCHANT_SETTINGS, 'a', { name: 'One' });
    expect(editMerchant(first, 'b', { showInTrends: false }).edits).toEqual({
      a: { name: 'One' },
      b: { showInTrends: false },
    });
  });
});

describe('merchant lookups', () => {
  const settings = editMerchant(EMPTY_MERCHANT_SETTINGS, 'a', { name: 'One', showInTrends: false });

  it('uses the custom name or the fallback', () => {
    expect(merchantDisplayName(settings, 'a', 'Raw')).toBe('One');
    expect(merchantDisplayName(settings, 'b', 'Raw')).toBe('Raw');
  });

  it('knows which merchants are shown in trends', () => {
    expect(isMerchantShownInTrends(settings, 'a')).toBe(false);
    expect(isMerchantShownInTrends(settings, 'b')).toBe(true);
  });

  it('lists hidden merchants', () => {
    expect([...hiddenMerchantKeys(settings)]).toEqual(['a']);
  });
});

describe('merchantNameIn', () => {
  const operation = {
    key: 'k',
    date: '2026-10-01',
    amount: -1,
    type: 'buy',
    merchant: 'TEST SHOP',
    note: '',
  } as const;
  const record: OperationRecord = {
    operation,
    accountId: 'TEST',
    categoryId: 'none',
    merchantKey: 'buy:TEST SHOP',
  };

  it('prefers the name from the merchant list', () => {
    const merchants = [{ key: 'buy:TEST SHOP', name: 'Custom', count: 1, categoryId: 'none' }];
    expect(merchantNameIn(merchants, record)).toBe('Custom');
  });

  it('falls back to the prettified statement name', () => {
    expect(merchantNameIn([], record)).toBe('Test Shop');
  });
});

describe('applyMerchantNames', () => {
  it('renames only merchants with a custom name', () => {
    const settings = editMerchant(EMPTY_MERCHANT_SETTINGS, 'a', { name: 'One' });
    const list = [
      { key: 'a', name: 'Raw', count: 1, categoryId: 'none' },
      { key: 'b', name: 'Other', count: 1, categoryId: 'none' },
    ];
    expect(applyMerchantNames(list, settings).map((m) => m.name)).toEqual(['One', 'Other']);
  });
});
