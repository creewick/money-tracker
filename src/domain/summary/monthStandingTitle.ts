import type { MonthTotals } from './MonthTotals';

type Wording = { nothing: string; noIncome: string; plus: string };

const CURRENT: Wording = {
  nothing: 'Операций пока нет',
  noIncome: 'Доходов пока не было',
  plus: 'Пока в плюсе',
};
const PAST: Wording = {
  nothing: 'Операций не было',
  noIncome: 'Доходов не было',
  plus: 'В плюсе',
};

export function monthStandingTitle({ income, expenses }: MonthTotals, current: boolean): string {
  const words = current ? CURRENT : PAST;
  if (income === 0 && expenses === 0) return words.nothing;
  if (income === 0) return words.noIncome;
  return income >= expenses ? words.plus : 'Расходы выше доходов';
}
