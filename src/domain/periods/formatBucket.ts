import type { DateSpan } from '../analytics/DateSpan';
import { dateParts } from '../dates/dateParts';
import { formatDayMonth } from '../format/formatDayMonth';
import { MONTHS_NOMINATIVE } from '../format/MONTHS_NOMINATIVE';
import { MONTHS_SHORT } from '../format/MONTHS_SHORT';
import { WEEKDAYS_SHORT } from '../format/WEEKDAYS_SHORT';
import type { ChartMode } from './ChartMode';

export function formatBucket({ from, to }: DateSpan, mode: ChartMode): string {
  const a = dateParts(from);
  if (from === to) return `${formatDayMonth(from)}, ${weekday(from)}`;
  if (mode === 'year') return `${MONTHS_NOMINATIVE[a.month - 1] ?? ''} ${String(a.year)}`;
  const b = dateParts(to);
  if (a.month === b.month) return `${String(a.day)}–${formatDayMonth(to)}`;
  return `${String(a.day)} ${short(a.month)} – ${String(b.day)} ${short(b.month)}`;
}

function short(month: number): string {
  return MONTHS_SHORT[month - 1] ?? '';
}

function weekday(date: string): string {
  return WEEKDAYS_SHORT[new Date(`${date}T00:00:00Z`).getUTCDay()] ?? '';
}
