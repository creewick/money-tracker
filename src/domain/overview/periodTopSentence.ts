import type { PeriodFacts } from './PeriodFacts';

export function periodTopSentence({ top }: PeriodFacts): string | null {
  if (top === null) return null;
  return `Больше всего ушло на ${top.name.toLowerCase()} — ${String(top.percent)}% расходов.`;
}
