import { describe, expect, it } from 'vitest';
import type { OperationRecord } from '../search/OperationRecord';
import type { StatementOperation } from '../statement/StatementOperation';
import { merchantKey } from './merchantKey';
import { prettyMerchantName } from './prettyMerchantName';
import { summarizeMerchants } from './summarizeMerchants';

function record(
  merchant: string,
  categoryId: string,
  type: StatementOperation['type'] = 'buy',
): OperationRecord {
  const operation: StatementOperation = {
    key: merchant,
    date: '2026-06-15',
    amount: -1,
    type,
    merchant,
    note: '',
  };
  return { operation, accountId: 'a1', categoryId, merchantKey: merchantKey(operation) };
}

describe('merchants', () => {
  it('groups spelling variants under one key and keeps transfer directions apart', () => {
    expect(merchantKey(record('WOLT.COM', 'x').operation)).toBe(
      merchantKey(record('Wolt', 'x').operation),
    );
    expect(merchantKey(record('ТОО "TEST SHOP"', 'x').operation)).toBe('buy:test shop');
    expect(merchantKey(record('Test Person', 'x', 'transfer').operation)).not.toBe(
      merchantKey(record('Test Person', 'x', 'topup').operation),
    );
  });

  it('makes shouting names readable', () => {
    expect(prettyMerchantName('ТОО "TEST SHOP"')).toBe('Test Shop');
    expect(prettyMerchantName('WOLT.COM')).toBe('Wolt');
    expect(prettyMerchantName('Coffee Boom')).toBe('Coffee Boom');
  });

  it('lists each merchant once, most frequent first, whatever categories its operations have, without own transfers', () => {
    const records = [
      record('Wolt', 'delivery'),
      record('WOLT.COM', 'cafe'),
      record('TEST SHOP', 'groceries'),
      record('С депозита', 'own', 'own_in'),
    ];
    expect(summarizeMerchants(records)).toEqual([
      { key: 'buy:wolt', name: 'Wolt', count: 2, categoryId: 'delivery' },
      { key: 'buy:test shop', name: 'Test Shop', count: 1, categoryId: 'groceries' },
    ]);
  });
});
