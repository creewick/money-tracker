import type { DatedValue } from '../dates/DatedValue';
import { roundMoney } from '../money/roundMoney';
import { budgetAccounts } from './budgetAccounts';
import type { Ledger } from './Ledger';

export function totalBalance(ledger: Ledger): DatedValue | null {
  const balances = budgetAccounts(ledger).flatMap((a) => (a.balance === null ? [] : [a.balance]));
  const latest = balances
    .map((b) => b.date)
    .sort()
    .at(-1);
  if (latest === undefined) return null;
  return { date: latest, value: roundMoney(balances.reduce((sum, b) => sum + b.value, 0)) };
}
