import { addMonths } from '../../dates/addMonths';
import { dateParts } from '../../dates/dateParts';
import { monthOf } from '../../dates/monthOf';
import { formatAmount } from '../../format/formatAmount';
import { budgetAccounts } from '../../summary/budgetAccounts';
import { totalBalanceOn } from '../../summary/totalBalanceOn';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';

const RULES = { change: 25, minMonths: 2 };

function usualBalance({ ledger, usualMonths, last }: Facts): number | null {
  const accounts = budgetAccounts(ledger);
  const day = String(dateParts(last).day).padStart(2, '0');
  const known = usualMonths.flatMap((_, index) => {
    const month = addMonths(monthOf(last), -(index + 1));
    return totalBalanceOn(ledger, accounts, `${month}-${day}`) ?? [];
  });
  if (known.length < RULES.minMonths) return null;
  return known.reduce((sum, value) => sum + value, 0) / known.length;
}

function balanceChange(facts: Facts, direction: number): Match | null {
  const usual = usualBalance(facts);
  const { balance } = facts;
  if (balance === null || usual === null || usual <= 0) return null;
  if (percentOf(balance - usual, usual) * direction < RULES.change) return null;
  const values = { сумма: formatAmount(balance), обычно: formatAmount(usual) };
  return { values: { ...values, разница: formatAmount(Math.abs(balance - usual)) } };
}

export const balanceSituations: readonly Situation[] = [
  { id: 'balance-high', weight: 40, needsFresh: true, find: (f) => balanceChange(f, 1) },
  { id: 'balance-low', weight: 59, needsFresh: true, find: (f) => balanceChange(f, -1) },
];
