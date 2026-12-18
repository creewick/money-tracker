import type { Period } from '../../../domain/period/Period';
import { periodKey } from '../../../domain/period/periodKey';
import { periodLabel } from '../../../domain/period/periodLabel';
import type { PillItem } from '../../../ui/PeriodPill/PillItem';

export function periodItems(periods: readonly Period[]): PillItem[] {
  return periods.map((period) => ({
    key: periodKey(period),
    label: periodLabel(period),
    strong: period.kind === 'year',
  }));
}
