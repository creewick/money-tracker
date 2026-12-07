import { formatAmount } from '../../format/formatAmount';
import { formatMonthName } from '../../format/formatMonthName';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';

const RULES = { plusPercent: 15, plusFromDay: 10 };

function monthMinus({ projected, month }: Facts): Match | null {
  if (projected === null || projected.income <= 0) return null;
  const { income, expenses } = projected;
  if (expenses <= income) return null;
  const values = { расходы: formatAmount(expenses), доходы: formatAmount(income) };
  const gap = { сумма: formatAmount(expenses - income), месяц: formatMonthName(month) };
  return { values: { ...values, ...gap } };
}

function monthPlus({ projected, day, month }: Facts): Match | null {
  if (projected === null || day < RULES.plusFromDay) return null;
  const left = projected.income - projected.expenses;
  const percent = percentOf(left, projected.income);
  if (left <= 0 || percent < RULES.plusPercent) return null;
  const values = { сумма: formatAmount(left), доходы: formatAmount(projected.income) };
  const extra = { процент: String(percent), месяц: formatMonthName(month) };
  return { values: { ...values, ...extra }, strength: strengthOf(percent, RULES.plusPercent) };
}

export const outlookSituations: readonly Situation[] = [
  { id: 'month-minus', weight: 85, needsFresh: true, find: monthMinus },
  { id: 'month-plus', weight: 55, needsFresh: true, find: monthPlus },
];
