import type { DateSpan } from '../../domain/analytics/DateSpan';
import { spanContains } from '../../domain/periods/spanContains';

export function currentPeriod(
  periods: readonly DateSpan[],
  chosen: string | null,
  today: string,
): DateSpan {
  const fallback = periods.find((p) => spanContains(p, today)) ?? periods.at(-1);
  return periods.find((p) => p.from === chosen) ?? fallback ?? { from: today, to: today };
}
