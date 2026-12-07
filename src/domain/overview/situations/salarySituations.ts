import { daysBetween } from '../../dates/daysBetween';
import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import { lastSalaryDate } from '../../payday/lastSalaryDate';
import { PAYDAY_RULES } from '../../payday/PAYDAY_RULES';
import { expensesAhead } from '../expensesAhead';
import type { Facts } from '../Facts';
import { itemName } from '../itemName';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import { total } from '../total';
import type { Values } from '../Values';

const RULES = { recentDays: 2, soonDays: 3 };

function aheadValues(facts: Facts): Values {
  const items = expensesAhead(facts, facts.daysInMonth - facts.day);
  const first = items[0];
  if (first === undefined) return {};
  const rest = (facts.balance ?? 0) + total(items);
  const left: Values = rest > 0 ? { остаток: formatAmount(rest) } : {};
  return { ...left, платежи: formatAmount(-total(items)), платёж: itemName(first) };
}

function salaryIn(facts: Facts): Match | null {
  const operations = facts.forecast?.operations ?? [];
  const date = lastSalaryDate(operations, facts.today);
  if (date === null || daysBetween(date, facts.last) > RULES.recentDays) return null;
  const paid = operations.filter(
    (o) => o.date === date && o.categoryId === PAYDAY_RULES.salaryCategoryId,
  );
  const values = { сумма: formatAmount(total(paid)), дата: formatDayMonth(date) };
  return { values: { ...values, ...aheadValues(facts) } };
}

function salarySoon({ payday }: Facts): Match | null {
  if (payday === null || payday.days < 1 || payday.days > RULES.soonDays) return null;
  const eve = payday.eveBalance ?? 0;
  if (eve <= 0) return null;
  return { values: { дней: String(payday.days), сумма: formatAmount(eve) } };
}

export const salarySituations: readonly Situation[] = [
  { id: 'salary-in', weight: 80, needsFresh: true, find: salaryIn },
  { id: 'salary-soon', weight: 65, needsFresh: true, find: salarySoon },
];
