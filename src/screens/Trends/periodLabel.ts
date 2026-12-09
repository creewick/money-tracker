import { dateParts } from '../../domain/dates/dateParts';
import { MONTHS_GENITIVE } from '../../domain/format/MONTHS_GENITIVE';
import { MONTHS_NOMINATIVE } from '../../domain/format/MONTHS_NOMINATIVE';
import { NBSP } from '../../domain/format/NBSP';
import type { Trend } from '../../domain/trends/Trend';
import { rangeLabel } from './rangeLabel';
import { weekdayLabel } from './weekdayLabel';

const WHOLE_MONTH_KINDS = new Set(['check', 'income', 'savings']);

export function periodLabel(trend: Trend): string {
  const index = dateParts(`${trend.month}-01`).month - 1;
  if (WHOLE_MONTH_KINDS.has(trend.kind)) return MONTHS_NOMINATIVE[index] ?? '';
  const genitive = `${NBSP}${MONTHS_GENITIVE[index] ?? ''}`;
  if (trend.kind === 'weekday') return weekdayLabel(trend, genitive);
  return rangeLabel(trend.cutDay, genitive);
}
