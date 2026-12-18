import { deviationWords } from './deviationWords';
import { MORE_LESS } from './MORE_LESS';
import type { PeriodFacts } from './PeriodFacts';

export function periodShiftSentence({ shift, previous }: PeriodFacts): string | null {
  if (shift === null) return null;
  return `${shift.name} ${deviationWords(shift.percent, MORE_LESS)}, чем ${previous.label}.`;
}
