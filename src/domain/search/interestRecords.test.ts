import { describe, expect, it } from 'vitest';
import type { Account } from '../accounts/Account';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import { budgetOperations } from '../balance/budgetOperations';
import type { Ledger } from '../summary/Ledger';
import { interestRecords } from './interestRecords';
import { isInterestRecord } from './isInterestRecord';
import { operationRecords } from './operationRecords';

const deposit: Account = {
  id: 'dep',
  kind: 'deposit',
  bank: 'kaspi',
  name: 'TEST DEPOSIT',
  identifier: 'D00000000-001',
  inBudget: false,
  color: 'green',
  icon: 'wallet',
  balance: null,
};
const history = { balances: [], interest: [{ date: '2026-07-01', value: 15_000 }] };
const ledger: Ledger = {
  accounts: [deposit],
  cardMonths: new Map(),
  deposits: new Map([['dep', history]]),
};

describe('interestRecords', () => {
  it('проценты любого депозита — операции дохода в общем списке', () => {
    const [record] = operationRecords(ledger, BUILTIN_CATEGORIES);
    expect(record).toMatchObject({
      accountId: 'dep',
      categoryId: 'interest',
      merchantKey: 'interest:dep',
    });
    expect(record?.operation).toMatchObject({
      date: '2026-07-01',
      amount: 15_000,
      merchant: 'Проценты · TEST DEPOSIT',
    });
    expect(record !== undefined && isInterestRecord(record)).toBe(true);
  });

  it('в прогноз бюджета — только проценты депозитов в бюджете', () => {
    const records = interestRecords(ledger);
    expect(budgetOperations({ ledger, records, categories: BUILTIN_CATEGORIES })).toEqual([]);
    const counted = { ...ledger, accounts: [{ ...deposit, inBudget: true }] };
    expect(budgetOperations({ ledger: counted, records, categories: BUILTIN_CATEGORIES })).toEqual([
      {
        date: '2026-07-01',
        amount: 15_000,
        categoryId: 'interest',
        merchantKey: 'interest:dep',
        name: 'Проценты · TEST DEPOSIT',
        kind: 'income',
      },
    ]);
  });
});
