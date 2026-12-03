import { describe, expect, it } from 'vitest';
import type { StatementOperation } from '../statement/StatementOperation';
import { operationMonths } from './operationMonths';

const op = (date: string): StatementOperation => ({
  key: date,
  date,
  amount: -100,
  type: 'buy',
  merchant: 'TEST SHOP',
  note: '',
});

describe('operationMonths', () => {
  it('lists the months with operations, oldest first, ending with the current one', () => {
    const operations = [op('2026-10-05'), op('2026-08-01'), op('2026-10-20')];
    expect(operationMonths(operations, '2026-12-03')).toEqual(['2026-08', '2026-10', '2026-12']);
    expect(operationMonths([op('2026-12-01')], '2026-12-03')).toEqual(['2026-12']);
  });
});
