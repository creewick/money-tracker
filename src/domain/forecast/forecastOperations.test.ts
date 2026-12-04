import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import type { OperationRecord } from '../search/OperationRecord';
import type { StatementOperation } from '../statement/StatementOperation';
import { prettyMerchantName } from '../merchants/prettyMerchantName';
import { forecastOperations } from './forecastOperations';

function record(
  categoryId: string,
  accountId = 'card',
  type: StatementOperation['type'] = 'buy',
): OperationRecord {
  const operation: StatementOperation = {
    key: 'k',
    date: '2026-07-01',
    amount: -100,
    type,
    merchant: 'TEST SHOP',
    note: '',
  };
  return { operation, accountId, categoryId, merchantKey: 'TEST SHOP' };
}

describe('forecastOperations', () => {
  const input = { categories: BUILTIN_CATEGORIES, accountIds: new Set(['card']) };

  it('берёт доходы и расходы счетов бюджета', () => {
    const ops = forecastOperations({ ...input, records: [record('cafe')] });
    expect(ops).toEqual([
      {
        date: '2026-07-01',
        amount: -100,
        categoryId: 'cafe',
        merchantKey: 'TEST SHOP',
        name: prettyMerchantName('TEST SHOP'),
        kind: 'expense',
      },
    ]);
  });

  it('пропускает переводы между своими счетами и чужие счета', () => {
    const records = [record('own'), record('cafe', 'other'), record('cafe', 'card', 'own_out')];
    expect(forecastOperations({ ...input, records })).toEqual([]);
  });
});
