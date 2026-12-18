import { expensesChange } from '../year/expensesChange';
import { deviationWords } from './deviationWords';
import { MORE_LESS } from './MORE_LESS';
import type { PeriodFacts } from './PeriodFacts';

export function periodChangeSentence({ totals, previous }: PeriodFacts): string | null {
  const change = expensesChange(totals.expenses, previous.totals.expenses);
  if (change === null) return null;
  if (change === 0) return `Расходы такие же, как ${previous.label}.`;
  return `Расходы ${deviationWords(change, MORE_LESS)}, чем ${previous.label}.`;
}
