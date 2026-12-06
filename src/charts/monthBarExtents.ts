import type { MonthBar } from '../domain/monthly/MonthBar';

export function monthBarExtents(bar: MonthBar | null): number[] {
  return bar === null ? [] : [bar.value, bar.value + bar.rest];
}
