import { describe, expect, it } from 'vitest';
import type { Account } from '../accounts/Account';
import type { Ledger } from '../summary/Ledger';
import { depositInterestOperations } from './depositInterestOperations';

const deposit: Account = {
  id: 'dep',
  kind: 'deposit',
  bank: 'kaspi',
  name: 'TEST DEPOSIT',
  identifier: 'D00000000-001',
  inBudget: true,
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

describe('depositInterestOperations', () => {
  it('проценты депозита — доход для поиска регулярных', () => {
    expect(depositInterestOperations(ledger)).toEqual([
      {
        date: '2026-07-01',
        amount: 15_000,
        categoryId: 'interest',
        merchantKey: 'interest_dep',
        name: 'Проценты · TEST DEPOSIT',
        kind: 'income',
      },
    ]);
  });

  it('депозит вне бюджета не учитывается', () => {
    const outside = { ...ledger, accounts: [{ ...deposit, inBudget: false }] };
    expect(depositInterestOperations(outside)).toEqual([]);
  });
});
