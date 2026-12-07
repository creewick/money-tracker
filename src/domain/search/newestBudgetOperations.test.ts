import { describe, expect, it } from 'vitest';
import type { Account } from '../accounts/Account';
import type { StatementOperation } from '../statement/StatementOperation';
import type { Ledger } from '../summary/Ledger';
import { newestBudgetOperations } from './newestBudgetOperations';

const card: Account = {
  id: 'card',
  kind: 'card',
  bank: 'kaspi',
  name: 'TEST',
  color: 'red',
  icon: 'wallet',
  identifier: null,
  inBudget: true,
  balance: null,
};

const on = (date: string, amount: number): StatementOperation => ({
  key: `${date}|${String(amount)}`,
  date,
  amount,
  type: 'buy',
  merchant: 'TEST SHOP',
  note: '',
});

const operations = [on('2030-03-02', -1), on('2030-03-02', -2), on('2030-03-01', -3)];
const month = { operations, balances: [], sources: [] };
const ledger: Ledger = {
  accounts: [card],
  cardMonths: new Map([['card', new Map([['2030-03', month]])]]),
  deposits: new Map(),
};

describe('newestBudgetOperations', () => {
  it('goes from new days to old and flips the stored order within a day', () => {
    expect(newestBudgetOperations(ledger, []).map((o) => o.amount)).toEqual([-2, -1, -3]);
  });
});
