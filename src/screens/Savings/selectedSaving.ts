import { daysBetween } from '../../domain/dates/daysBetween';
import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { savingsPagePeriod } from '../../domain/savings/savingsPagePeriod';
import { savingsPointOn } from '../../domain/savings/savingsPointOn';
import type { SavingPick } from './SavingPick';
import type { SavingsViewProps } from './SavingsViewProps';

export function selectedSaving(view: SavingsViewProps): SavingPick | null {
  const point = view.selected === null ? null : savingsPointOn(view.basis, view.selected);
  if (point === null) return null;
  const { from, to } = savingsPagePeriod(view.page, view.span);
  const share = daysBetween(from, point.date) / Math.max(1, daysBetween(from, to));
  const date = formatDayMonth(point.date);
  return { label: point.forecast ? `Прогноз, ${date}` : date, amount: point.value, share };
}
