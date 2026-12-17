import { describe, expect, it } from 'vitest';
import { matchesChips } from '../search/matchesChips';
import type { OperationRecord } from '../search/OperationRecord';
import { periodChip } from '../search/periodChip';
import { buildTrends } from './buildTrends';
import { LAST, categories, inEveryMonth, on, earn, spend, MONTH } from './trends.testing';

const records = inEveryMonth((m) => [
  spend(on(m, 2), m === MONTH ? 90000 : 20000, 'cafe'),
  spend(on(m, 3), 50000, 'home'),
  earn(on(m, 10), 500000),
]);

function totalTrend(list: readonly OperationRecord[]) {
  const input = { records: list, categories, last: LAST };
  const data = buildTrends({ ...input, regularKeys: new Set(), hiddenMerchants: new Set() });
  return data?.all.find((t) => t.categoryId === '*');
}

describe('countedPurchases', () => {
  it('считает во «Всех расходах» и скрытые из трендов категории', () => {
    expect(totalTrend(records)?.current).toBe(140000);
  });

  it('отдаёт поиску ровно те операции, из которых сложена сумма', () => {
    const counted = totalTrend(records)?.counted ?? [];
    const chip = { ...periodChip(on(MONTH, 1), true), records: counted };
    const sum = records.filter((r) => matchesChips(r, [chip]));
    expect(sum.reduce((s, r) => s + r.operation.amount, 0)).toBe(-140000);
  });
});
