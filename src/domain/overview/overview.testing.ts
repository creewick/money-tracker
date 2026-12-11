import { DEFAULT_FOOD_SETTINGS } from '../food/DEFAULT_FOOD_SETTINGS';
import type { Account } from '../accounts/Account';
import { effectiveCategories } from '../categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../categories/EMPTY_CATEGORY_SETTINGS';
import type { StatementOperation } from '../statement/StatementOperation';
import type { Candidate } from './Candidate';
import type { OverviewInput } from './OverviewInput';

export const TODAY = '2026-11-20';

function account(id: string, kind: Account['kind'], value: number): Account {
  const balance = { date: TODAY, value };
  const base = { bank: 'kaspi', identifier: null, color: 'red', icon: 'wallet' } as const;
  return { ...base, id, kind, name: 'TEST', inBudget: kind === 'card', balance };
}

export function spend(date: string, amount: number, category = 'groceries'): StatementOperation {
  const key = `${date}|${String(amount)}|${category}`;
  return { key, date, amount: -amount, type: 'buy', merchant: 'TEST SHOP', note: '', category };
}

export function input(operations: StatementOperation[], last = TODAY): OverviewInput {
  const month = {
    operations,
    balances: [],
    sources: [{ from: '2026-08-01', to: last, opening: null, closing: null }],
  };
  const ledger = {
    accounts: [account('card', 'card', 5000), account('dep', 'deposit', 100000)],
    cardMonths: new Map([['card', new Map([['2026-11', month]])]]),
    deposits: new Map([
      ['dep', { balances: [{ date: '2026-10-01', value: 100000 }], interest: [] }],
    ]),
  };
  const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
  const base = {
    ledger,
    categories,
    forecast: null,
    hiddenMerchants: new Set<string>(),
    today: TODAY,
  };
  return { ...base, foodSettings: DEFAULT_FOOD_SETTINGS };
}

export function history(current: number): StatementOperation[] {
  return [spend('2026-09-05', 10000), spend('2026-10-05', 10000), spend('2026-11-05', current)];
}

export function candidate(id: string, weight: number): Candidate {
  const variants = [
    { title: `${id} 1`, text: 'a' },
    { title: `${id} 2`, text: 'b' },
  ];
  return { id, weight, strength: 1, variants };
}
