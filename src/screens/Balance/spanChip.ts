import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { ChartMode } from '../../domain/periods/ChartMode';
import { formatPeriod } from '../../domain/periods/formatPeriod';
import type { SearchChip } from '../../domain/search/SearchChip';

export function spanChip(span: DateSpan, mode: ChartMode): SearchChip {
  const id = `${span.from}|${span.to}`;
  return { kind: 'period', id, label: formatPeriod(span, mode), from: span.from, to: span.to };
}
