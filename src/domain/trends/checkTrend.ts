import { checkImpact } from './checkImpact';
import { habitHead } from './habitHead';
import type { HabitView } from './HabitView';
import { makeTrend } from './makeTrend';
import { mean } from './mean';
import { relativeChange } from './relativeChange';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

type Sizes = { now: number; all: number; current: number; usual: number };

export function checkTrend(id: string, view: HabitView): Trend | null {
  const now = view.now.get(id) ?? [];
  const all = view.whole.flatMap((amounts) => amounts.get(id) ?? []);
  const [current, usual] = [mean(now), mean(all)];
  if (!isCheckShift({ now: now.length, all: all.length, current, usual })) return null;
  const values = [...view.whole.map((amounts) => mean(amounts.get(id) ?? [])), current];
  const impact = checkImpact(id, view, usual - current);
  return makeTrend(habitHead('check', id, view), { values, current, usual, impact });
}

function isCheckShift({ now, all, current, usual }: Sizes): boolean {
  if (now < TRENDS.minChecks || all < TRENDS.minCheckPurchases) return false;
  const big = Math.abs(relativeChange(current, usual)) >= TRENDS.minCheckChange;
  return big && Math.abs(current - usual) >= TRENDS.minCheckGap;
}
