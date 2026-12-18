import { expensesChange } from '../year/expensesChange';
import type { PeriodFacts } from './PeriodFacts';
import type { PeriodShift } from './PeriodShift';

const CALM = 'Всё спокойно';
const NOTICEABLE_CHANGE = 10;

export function periodHeadline(facts: PeriodFacts): string {
  return quietHeadline(facts) ?? shiftHeadline(facts.shift) ?? changeHeadline(facts) ?? CALM;
}

function quietHeadline({ totals }: PeriodFacts): string | null {
  if (totals.income <= 0 && totals.expenses <= 0) return 'Тихий период';
  return totals.expenses > totals.income ? 'Ушли в минус' : null;
}

function shiftHeadline(shift: PeriodShift | null): string | null {
  if (shift === null) return null;
  return shift.percent > 0 ? 'Категория растёт' : 'Категория падает';
}

function changeHeadline({ totals, previous }: PeriodFacts): string | null {
  const change = expensesChange(totals.expenses, previous.totals.expenses);
  if (change === null || Math.abs(change) < NOTICEABLE_CHANGE) return null;
  return change > 0 ? 'Траты выросли' : 'Траты снизились';
}
