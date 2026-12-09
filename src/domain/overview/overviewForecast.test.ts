import { describe, expect, it } from 'vitest';
import { buildBalanceForecast } from '../balance/buildBalanceForecast';
import { categoryOf } from '../categories/categoryOf';
import { merchantKey } from '../merchants/merchantKey';
import type { StatementOperation } from '../statement/StatementOperation';
import { overviewCandidates } from './overviewCandidates';
import { input, spend, TODAY } from './overview.testing';

const MONTHS = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];

const salary = (month: string): StatementOperation => ({
  ...spend(`${month}-19`, -300000, 'salary'),
  type: 'topup',
  merchant: 'TEST EMPLOYER',
});

function withForecast(operations: StatementOperation[]) {
  const base = input(operations);
  const records = operations.map((operation) => ({
    operation,
    accountId: 'card',
    categoryId: categoryOf(operation, base.categories),
    merchantKey: merchantKey(operation),
  }));
  const forecast = buildBalanceForecast({ ...base, records, plans: [], today: TODAY });
  return { ...base, forecast };
}

describe('overviewCandidates with a forecast', () => {
  it('notices the salary and the month going well', () => {
    const operations = MONTHS.flatMap((m) => [spend(`${m}-03`, 50000, 'shopping'), salary(m)]);
    const ids = overviewCandidates(withForecast(operations)).map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(['salary-in', 'month-plus', 'fallback']));
  });
});
