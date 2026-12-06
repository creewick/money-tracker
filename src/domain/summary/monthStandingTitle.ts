import type { MonthTotals } from './MonthTotals';

export function monthStandingTitle({ income, expenses }: MonthTotals): string {
  if (income === 0 && expenses === 0) return 'Операций пока нет';
  if (income === 0) return 'Доходов пока не было';
  return income >= expenses ? 'Пока в плюсе' : 'Расходы выше доходов';
}
