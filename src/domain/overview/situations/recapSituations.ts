import { addMonths } from '../../dates/addMonths';
import { lastDayOfMonth } from '../../dates/lastDayOfMonth';
import { formatAmount } from '../../format/formatAmount';
import { formatMonthName } from '../../format/formatMonthName';
import { budgetCardOperations } from '../../summary/budgetCardOperations';
import { sumMonthTotals } from '../../summary/sumMonthTotals';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import { deviationWords } from '../deviationWords';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import type { Values } from '../Values';

const RULES = { untilDay: 5 };

function totalsValues({ ledger, categories }: Facts, month: string): Values {
  const totals = sumMonthTotals(budgetCardOperations(ledger), categories, month);
  const values = { месяц: formatMonthName(month), доходы: formatAmount(totals.income) };
  const left = totals.income - totals.expenses;
  const rest: Values = left > 0 ? { остаток: formatAmount(left) } : {};
  return { ...values, ...rest, расходы: formatAmount(totals.expenses) };
}

function comparison({ spends, usualMonth }: Facts, month: string): Values {
  if (usualMonth === null || usualMonth <= 0) return {};
  const spent = spends.filter((s) => s.date.startsWith(month)).reduce((a, s) => a + s.amount, 0);
  const percent = percentOf(spent - usualMonth, usualMonth);
  return { отличие: deviationWords(percent) };
}

function monthRecap(facts: Facts): Match | null {
  const month = addMonths(facts.month, -1);
  if (facts.day > RULES.untilDay || facts.last < lastDayOfMonth(month)) return null;
  const spends = facts.spends.filter((s) => s.date.startsWith(month));
  const top = groupSpends(spends, (s) => s.category)[0];
  if (top === undefined) return null;
  const values = { ...totalsValues(facts, month), ...comparison(facts, month) };
  return { values: { ...values, категория: top.name } };
}

export const recapSituations: readonly Situation[] = [
  { id: 'month-recap', weight: 88, find: monthRecap },
];
