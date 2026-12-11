import type { MonthBar } from '../../domain/monthly/MonthBar';
import type { PageSavings } from './pageSavings';

export function savingsBars({ ends, ahead }: PageSavings): (MonthBar | null)[] {
  return ends.map((end, index) => {
    const projected = ahead[index];
    if (end !== null) return { value: Math.max(0, end), rest: 0 };
    return projected === null || projected === undefined ? null : { value: 0, rest: projected };
  });
}
