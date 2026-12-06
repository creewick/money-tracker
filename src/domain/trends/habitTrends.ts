import { checkTrend } from './checkTrend';
import { countTrend } from './countTrend';
import { habitPurchases } from './habitPurchases';
import { hasHistory } from './hasHistory';
import { isEverydayHabit } from './isEverydayHabit';
import type { Purchase } from './Purchase';
import { topHabits } from './topHabits';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';
import { viewHabits } from './viewHabits';

type Purchases = readonly Purchase[];
type Keys = ReadonlySet<string>;

export function habitTrends(purchases: Purchases, frame: TrendsFrame, regular: Keys): Trend[] {
  if (!hasHistory(frame, TRENDS.minHabitDays)) return [];
  const own = habitPurchases(purchases, regular);
  const view = viewHabits(own, frame);
  const ids = [...new Set(own.map((p) => p.categoryId))].filter((id) => isEverydayHabit(id, view));
  const counts = ids.map((id) => countTrend(id, view));
  const checks = ids.map((id) => checkTrend(id, view));
  return [...topHabits(counts), ...topHabits(checks)];
}
