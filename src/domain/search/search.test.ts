import { describe, expect, it } from 'vitest';
import type { StatementOperation } from '../statement/StatementOperation';
import { addSearchChip } from './addSearchChip';
import type { OperationRecord } from './OperationRecord';
import { periodHints } from './periodHints';
import type { SearchChip } from './SearchChip';
import { searchRecords } from './searchRecords';

function record(
  date: string,
  merchant: string,
  extra: Partial<OperationRecord> = {},
): OperationRecord {
  const operation: StatementOperation = {
    key: date + merchant,
    date,
    amount: -1500,
    type: 'buy',
    merchant,
    note: '',
  };
  return {
    operation,
    accountId: 'a1',
    categoryId: 'cafe',
    merchantKey: `buy:${merchant.toLowerCase()}`,
    ...extra,
  };
}

const records = [
  record('2026-12-02', 'TEST COFFEE'),
  record('2026-11-20', 'WOLT.COM', { categoryId: 'delivery' }),
  record('2026-11-02', 'TEST COFFEE', { accountId: 'a2' }),
  record('2025-11-05', 'TEST SHOP', { categoryId: 'groceries' }),
];
const names = (id: string): string =>
  ({ cafe: 'Кафе', delivery: 'Доставка', groceries: 'Продукты' })[id] ?? id;
const dates = records.map((r) => r.operation.date);
const cafe: SearchChip = { kind: 'category', id: 'cafe', label: 'Кафе' };
const delivery: SearchChip = { kind: 'category', id: 'delivery', label: 'Доставка' };

describe('search', () => {
  it('adds categories up and lets a later merchant or period replace the earlier one', () => {
    const merchantA: SearchChip = { kind: 'merchant', id: 'a', label: 'A' };
    const merchantB: SearchChip = { kind: 'merchant', id: 'b', label: 'B' };
    const chips = [cafe, delivery, merchantA].reduce<SearchChip[]>(addSearchChip, []);
    expect(addSearchChip(addSearchChip(chips, cafe), merchantB).map((c) => c.id)).toEqual([
      'delivery',
      'cafe',
      'b',
    ]);
  });

  it('finds operations in any chosen category within the chosen period', () => {
    const november = periodHints('ноябрь 2026', dates)[0];
    if (november === undefined) throw new Error('no hint');
    const found = searchRecords(records, { text: '', chips: [cafe, delivery, november] }, names);
    expect(found.map((r) => r.operation.date)).toEqual(['2026-11-20', '2026-11-02']);
  });

  it('matches typed text against the merchant, the category name and the amount', () => {
    expect(searchRecords(records, { text: 'coffee', chips: [] }, names)).toHaveLength(2);
    expect(searchRecords(records, { text: 'продукт', chips: [] }, names)).toHaveLength(1);
    expect(searchRecords(records, { text: '1500', chips: [] }, names)).toHaveLength(4);
  });

  it('turns a month or a day typed in words or digits into periods with operations, newest first', () => {
    expect(periodHints('в ноябре', dates).map((c) => c.label)).toEqual([
      'Ноябрь 2026',
      'Ноябрь 2025',
    ]);
    expect(periodHints('ноя 25', dates).map((c) => c.id)).toEqual(['2025-11']);
    expect(periodHints('2 ноября', dates)).toMatchObject([
      { id: '2026-11-02', from: '2026-11-02', to: '2026-11-02' },
    ]);
    expect(periodHints('02.12', dates).map((c) => c.id)).toEqual(['2026-12-02']);
    expect(periodHints('кофе', dates)).toEqual([]);
  });

  it('ends a month period on its last day', () => {
    expect(periodHints('февраль', ['2026-02-10'])).toMatchObject([
      { from: '2026-02-01', to: '2026-02-28' },
    ]);
  });
});
