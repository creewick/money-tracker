import { addDays } from '../../dates/addDays';
import { yearOf } from '../../dates/yearOf';
import { formatAmount } from '../../format/formatAmount';
import { depositTotalOn } from '../../savings/depositTotalOn';
import { between } from '../between';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { runwayValues } from '../runwayValues';
import type { Situation } from '../Situation';
import { SAVINGS_MARKS } from '../SAVINGS_MARKS';

const RULES = { recentDays: 3, markDays: 7 };

function savingsMark(facts: Facts): Match | null {
  const { ledger, today, savings } = facts;
  const dates = [...ledger.deposits.values()].flatMap((d) => d.balances.map((b) => b.date));
  const earlier = dates.filter((date) => date <= addDays(today, -RULES.markDays));
  const peak = Math.max(0, ...earlier.map((date) => depositTotalOn(ledger, date) ?? 0));
  const mark = SAVINGS_MARKS.filter((m) => m > peak && m <= (savings ?? 0)).at(-1);
  if (mark === undefined || peak === 0) return null;
  return { values: { порог: formatAmount(mark), ...runwayValues(facts).all } };
}

function interestsOf({ ledger }: Facts) {
  return ledger.accounts.flatMap((account) =>
    (ledger.deposits.get(account.id)?.interest ?? []).map((i) => ({ ...i, name: account.name })),
  );
}

function interest(facts: Facts): Match | null {
  const { today } = facts;
  const all = interestsOf(facts).sort((a, b) => a.date.localeCompare(b.date));
  const latest = between(all, addDays(today, -RULES.recentDays), today).at(-1);
  if (latest === undefined) return null;
  const year = between(all, `${yearOf(today)}-01-01`, today);
  const sum = year.reduce((total, i) => total + i.value, 0);
  const values = { счёт: latest.name, сумма: formatAmount(latest.value) };
  return { values: { ...values, за_год: formatAmount(sum) } };
}

export const depositSituations: readonly Situation[] = [
  { id: 'savings-mark', weight: 78, find: savingsMark },
  { id: 'interest', weight: 56, find: interest },
];
