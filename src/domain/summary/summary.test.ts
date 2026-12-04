import { describe, expect, it } from 'vitest';
import type { Account } from '../accounts/Account';
import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { CardMonth } from '../ledger/CardMonth';
import type { StatementOperation } from '../statement/StatementOperation';
import { balanceHistory } from '../balance/balanceHistory';
import { budgetCardOperations } from './budgetCardOperations';
import { depositMonthEnds } from './depositMonthEnds';
import { lastStatementDate } from './lastStatementDate';
import type { Ledger } from './Ledger';
import { spendingOn } from './spendingOn';
import { sumMonthTotals } from './sumMonthTotals';
import { totalBalance } from './totalBalance';

function account(id: string, kind: Account['kind'], balance: number): Account {
  return {
    id,
    kind,
    bank: 'kaspi',
    name: id,
    identifier: null,
    inBudget: true,
    color: 'red',
    icon: 'wallet',
    balance: { date: '2026-11-03', value: balance },
  };
}

function op(
  date: string,
  amount: number,
  type: StatementOperation['type'] = 'buy',
): StatementOperation {
  return { key: `${date}|${String(amount)}`, date, amount, type, merchant: 'TEST', note: '' };
}

const october: CardMonth = {
  operations: [op('2026-10-31', -100)],
  balances: [{ date: '2026-10-31', value: 900 }],
  sources: [{ from: '2026-10-31', to: '2026-10-31', opening: null, closing: 900 }],
};
const november: CardMonth = {
  operations: [
    op('2026-11-03', 5000, 'topup'),
    op('2026-11-02', -300),
    op('2026-11-02', -1000, 'own_out'),
    op('2026-11-01', 1000, 'own_in'),
  ],
  balances: [
    { date: '2026-11-01', value: 1900 },
    { date: '2026-11-02', value: 600 },
    { date: '2026-11-03', value: 5600 },
  ],
  sources: [{ from: '2026-11-01', to: '2026-11-03', opening: 900, closing: 5600 }],
};

const ledger: Ledger = {
  accounts: [
    account('card', 'card', 5600),
    account('dep', 'deposit', 2000),
    { ...account('off', 'card', 999), inBudget: false },
  ],
  cardMonths: new Map([
    [
      'card',
      new Map([
        ['2026-10', october],
        ['2026-11', november],
      ]),
    ],
  ]),
  deposits: new Map([
    [
      'dep',
      {
        balances: [
          { date: '2026-09-30', value: 500 },
          { date: '2026-11-02', value: 2000 },
        ],
        interest: [],
      },
    ],
  ]),
};

const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
const refund = op('2026-11-02', 120);

describe('summary', () => {
  const operations = budgetCardOperations(ledger);

  it('counts income and expenses without transfers between own accounts', () => {
    expect(sumMonthTotals(operations, categories, '2026-11')).toEqual({
      income: 5000,
      expenses: 300,
    });
  });

  it('takes a refund off the expenses instead of counting it as income', () => {
    expect(sumMonthTotals([...operations, refund], categories, '2026-11')).toEqual({
      income: 5000,
      expenses: 180,
    });
  });

  it('adds up what was spent on a day', () => {
    expect(spendingOn(operations, categories, '2026-11-02')).toBe(300);
    expect(spendingOn(operations, categories, '2026-11-03')).toBe(0);
  });

  it('takes refunds off the day spending, but not below zero', () => {
    expect(spendingOn([...operations, refund], categories, '2026-11-02')).toBe(180);
    expect(spendingOn([op('2026-11-04', 50)], categories, '2026-11-04')).toBe(0);
  });

  it('finds the last day the statements cover', () => {
    expect(lastStatementDate(ledger)).toBe('2026-11-03');
  });

  it('sums the balances of the accounts counted in the budget', () => {
    expect(totalBalance(ledger)).toEqual({ date: '2026-11-03', value: 7600 });
  });

  it('draws the month balance day by day, carrying a balance over days without one', () => {
    const history = balanceHistory(ledger, '2026-11-03');
    const november = ['2026-11-01', '2026-11-02', '2026-11-03'].map((date) => history.get(date));
    expect(november).toEqual([2400, 2600, 7600]);
  });

  it('gives the deposits at the end of each month, nothing before the first known balance', () => {
    expect(depositMonthEnds(ledger, '2026-11', 4)).toEqual([null, 500, 500, 2000]);
  });
});
