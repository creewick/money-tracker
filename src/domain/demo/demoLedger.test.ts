import { describe, expect, it } from 'vitest';
import { demoLedger } from './demoLedger';
import { isDemoAccount } from './isDemoAccount';

const operationsOf = (today: string) =>
  [...(demoLedger(today).cardMonths.get('demo-card')?.values() ?? [])].flatMap(
    (month) => month.operations,
  );

describe('demoLedger', () => {
  it('ends today and has operations in the current month even on the first day', () => {
    const dates = operationsOf('2030-03-01').map((operation) => operation.date);
    expect(dates.every((date) => date <= '2030-03-01')).toBe(true);
    expect(dates.filter((date) => date === '2030-03-01').length).toBeGreaterThan(3);
  });

  it('keeps six months of history with positive balances', () => {
    const months = demoLedger('2030-03-31').cardMonths.get('demo-card');
    const balances = [...(months?.values() ?? [])].flatMap((month) => month.balances);
    expect(months?.size).toBe(6);
    expect(balances.every((balance) => balance.value > 0)).toBe(true);
  });

  it('marks only its own accounts as demo', () => {
    const { accounts } = demoLedger('2030-03-15');
    expect(accounts.every((account) => isDemoAccount(account.id))).toBe(true);
    expect(isDemoAccount('test-account')).toBe(false);
  });
});
