import type { DatedValue } from '../dates/DatedValue';
import { monthDatesUpTo } from '../dates/monthDatesUpTo';
import { monthOf } from '../dates/monthOf';
import { budgetAccounts } from './budgetAccounts';
import type { Ledger } from './Ledger';
import { totalBalanceOn } from './totalBalanceOn';

export function balanceLine(ledger: Ledger, lastDate: string): DatedValue[] {
  const accounts = budgetAccounts(ledger);
  return monthDatesUpTo(monthOf(lastDate), lastDate).flatMap((date) => {
    const value = totalBalanceOn(ledger, accounts, date);
    return value === null ? [] : [{ date, value }];
  });
}
