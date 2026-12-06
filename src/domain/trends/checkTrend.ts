import type { HabitView } from './HabitView';
import { makeTrend } from './makeTrend';
import { mean } from './mean';
import { relativeChange } from './relativeChange';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendHead } from './TrendHead';

type Sizes = { now: number; all: number; current: number; usual: number };

export function checkTrend(id: string, view: HabitView): Trend | null {
  const now = view.now.get(id) ?? [];
  const all = view.whole.flatMap((amounts) => amounts.get(id) ?? []);
  const [current, usual] = [mean(now), mean(all)];
  if (!isCheckShift({ now: now.length, all: all.length, current, usual })) return null;
  const head: TrendHead = { kind: 'check', categoryId: id, month: view.month };
  const values = [...view.whole.map((amounts) => mean(amounts.get(id) ?? [])), current];
  return makeTrend(head, { values, current, usual });
}

function isCheckShift({ now, all, current, usual }: Sizes): boolean {
  if (now < TRENDS.minChecks || all < TRENDS.minCheckPurchases) return false;
  const big = Math.abs(relativeChange(current, usual)) >= TRENDS.minCheckChange;
  return big && Math.abs(current - usual) >= TRENDS.minCheckGap;
}
