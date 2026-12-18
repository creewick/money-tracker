import { formatAmount } from '../format/formatAmount';
import { NBSP } from '../format/NBSP';
import type { MonthTotals } from '../summary/MonthTotals';

const PERCENT = 100;
const NO_OPERATIONS = 'Операций за этот период нет.';

export function periodBalanceSentence({ income, expenses }: MonthTotals): string {
  const money = (value: number): string => `${formatAmount(value)}${NBSP}₸`;
  if (income <= 0 && expenses <= 0) return NO_OPERATIONS;
  if (income <= 0) return `Потрачено ${money(expenses)}.`;
  if (expenses > income) return `Расходы превысили доходы на ${money(expenses - income)}.`;
  const kept = Math.round(((income - expenses) / income) * PERCENT);
  return `Из ${money(income)} дохода отложено ${String(kept)}%.`;
}
