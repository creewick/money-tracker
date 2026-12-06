import type { Account } from '../accounts/Account';
import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { CardMonth } from '../ledger/CardMonth';
import type { DepositHistory } from '../ledger/DepositHistory';
import type { StatementOperation } from '../statement/StatementOperation';
import type { Ledger } from '../summary/Ledger';

export const TODAY = '2026-11-20';
export const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);

function deposit(id: string, name: string): Account {
  return {
    id,
    name,
    kind: 'deposit',
    bank: 'kaspi',
    identifier: null,
    inBudget: false,
    color: 'red',
    icon: 'wallet',
    balance: null,
  };
}

export function spend(date: string, amount: number, category: string): StatementOperation {
  const key = `${date}|${String(amount)}|${category}`;
  return { key, date, amount: -amount, type: 'buy', merchant: 'TEST SHOP', note: '', category };
}

function cardMonth(operations: StatementOperation[]): CardMonth {
  return { operations, balances: [], sources: [] };
}

export const operations = [
  spend('2026-08-05', 1000, 'cafe'),
  spend('2026-09-05', 1000, 'groceries'),
  spend('2026-09-06', 1000, 'cafe'),
  spend('2026-10-05', 3000, 'home'),
  spend('2026-10-06', 3000, 'games'),
  spend('2026-11-05', 500, 'groceries'),
];

export const ledger: Ledger = {
  accounts: [deposit('dep-a', 'Копилка'), deposit('dep-b', 'Подушка')],
  cardMonths: new Map([['card', new Map([['2026-10', cardMonth(operations)]])]]),
  deposits: new Map([
    [
      'dep-a',
      history([
        ['2026-08-15', 1000],
        ['2026-10-10', 4000],
      ]),
    ],
    ['dep-b', history([['2026-09-20', 500]])],
  ]),
};

function history(points: [string, number][]): DepositHistory {
  return { balances: points.map(([date, value]) => ({ date, value })), interest: [] };
}
