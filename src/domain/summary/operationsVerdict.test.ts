import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import type { StatementOperation } from '../statement/StatementOperation';
import { findOperationsState } from './findOperationsState';
import { operationsVerdict } from './operationsVerdict';

const op = (merchant: string, amount = -100): StatementOperation => ({
  key: merchant,
  date: '2026-12-02',
  amount,
  type: 'buy',
  merchant,
  note: '',
});
const base = { categories: BUILTIN_CATEGORIES, today: '2026-12-03' };

describe('operationsVerdict', () => {
  it('asks for a fresh statement when the last one is a few days old', () => {
    expect(
      operationsVerdict(
        findOperationsState({ ...base, operations: [], lastStatement: '2026-11-28' }),
      ),
    ).toBe('Загрузите выписку с\u00A029\u00A0ноября');
    expect(
      operationsVerdict(findOperationsState({ ...base, operations: [], lastStatement: null })),
    ).toBe('Загрузите выписку по карте');
  });

  it('counts this week’s operations still to sort out, or says all are sorted', () => {
    const fresh = { ...base, lastStatement: '2026-12-02' };
    expect(
      operationsVerdict(
        findOperationsState({ ...fresh, operations: [op('TEST SHOP'), op('UNKNOWN PLACE')] }),
      ),
    ).toBe('Разобрать 2 операции');
    expect(
      operationsVerdict(findOperationsState({ ...fresh, operations: [op('UNKNOWN PLACE')] })),
    ).toBe('Разобрать 1 операцию');
    expect(operationsVerdict(findOperationsState({ ...fresh, operations: [op('WOLT.COM')] }))).toBe(
      'Все операции разобраны',
    );
  });

  it('counts from Monday, even when the week started last month', () => {
    const operations = [
      { ...op('TEST SHOP'), date: '2026-11-29' },
      { ...op('UNKNOWN PLACE'), date: '2026-11-30' },
    ];
    const state = findOperationsState({ ...base, operations, lastStatement: '2026-12-02' });
    expect(operationsVerdict(state)).toBe('Разобрать 1 операцию');
  });
});
