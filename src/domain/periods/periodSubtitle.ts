import type { DateSpan } from '../analytics/DateSpan';
import { daysBetween } from '../dates/daysBetween';
import { formatMoney } from '../format/formatMoney';
import type { ChartMode } from './ChartMode';
import { formatPeriod } from './formatPeriod';

type Subtitle = { period: DateSpan; mode: ChartMode; total: number; today: string };

export function periodSubtitle({ period, mode, total, today }: Subtitle): string {
  const name = formatPeriod(period, mode);
  const end = today < period.to ? today : period.to;
  const days = end < period.from ? 0 : daysBetween(period.from, end) + 1;
  if (days === 0 || (mode !== 'week' && mode !== 'month')) return name;
  return `${name} · ${formatMoney(Math.round(total / days))} в день`;
}
