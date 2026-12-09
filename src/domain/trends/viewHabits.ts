import type { HabitView } from './HabitView';
import { monthAmounts } from './monthAmounts';
import type { Purchase } from './Purchase';
import { purchasesUpTo } from './purchasesUpTo';
import { TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';

export function viewHabits(purchases: readonly Purchase[], frame: TrendsFrame): HabitView {
  const { month, cutDay, history } = frame;
  const upTo = (m: string, day: number) => monthAmounts(purchasesUpTo(purchases, m, day));
  const whole = history.map((m) => upTo(m, TRENDS.wholeMonth));
  const cut = history.map((m) => upTo(m, cutDay));
  return { month, cutDay, whole, cut, now: upTo(month, TRENDS.wholeMonth) };
}
