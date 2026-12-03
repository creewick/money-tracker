import type { DateSpan } from '../analytics/DateSpan';
import { dateParts } from '../dates/dateParts';
import { MONTHS_GENITIVE } from '../format/MONTHS_GENITIVE';
import { MONTHS_NOMINATIVE } from '../format/MONTHS_NOMINATIVE';
import type { ChartMode } from './ChartMode';

export function formatPeriod(period: DateSpan, mode: ChartMode): string {
  const { year, month } = dateParts(period.from);
  if (mode === 'year') return String(year);
  if (mode === 'month') return `${monthName(month)} ${String(year)}`;
  if (mode === 'week') return `${dayRange(period)} ${String(dateParts(period.to).year)}`;
  return monthRange(period);
}

function monthName(month: number): string {
  return MONTHS_NOMINATIVE[month - 1] ?? '';
}

function monthRange({ from, to }: DateSpan): string {
  const end = dateParts(to);
  return `${monthName(dateParts(from).month)} – ${monthName(end.month).toLowerCase()} ${String(end.year)}`;
}

function dayRange({ from, to }: DateSpan): string {
  const a = dateParts(from);
  const b = dateParts(to);
  const endMonth = MONTHS_GENITIVE[b.month - 1] ?? '';
  if (a.month === b.month) return `${String(a.day)}–${String(b.day)} ${endMonth}`;
  const startYear = a.year === b.year ? '' : ` ${String(a.year)}`;
  return `${String(a.day)} ${MONTHS_GENITIVE[a.month - 1] ?? ''}${startYear} – ${String(b.day)} ${endMonth}`;
}
