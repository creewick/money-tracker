import { yearOf } from '../../../domain/dates/yearOf';
import type { Period } from '../../../domain/period/Period';
import { periodKey } from '../../../domain/period/periodKey';
import { periodLabel } from '../../../domain/period/periodLabel';
import type { PillItem } from '../../../ui/PeriodPill/PillItem';

export function periodItems(periods: readonly Period[]): PillItem[] {
  const latest = periods.findLast((period) => period.kind === 'month');
  const currentYear = latest === undefined ? '' : yearOf(latest.id);
  return periods.map((period) => ({
    key: periodKey(period),
    label: periodLabel(period, currentYear),
    strong: period.kind === 'year',
  }));
}
