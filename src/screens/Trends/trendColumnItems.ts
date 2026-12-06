import { dateParts } from '../../domain/dates/dateParts';
import { MONTHS_NOMINATIVE } from '../../domain/format/MONTHS_NOMINATIVE';
import type { Trend } from '../../domain/trends/Trend';
import type { ColumnItem } from '../../ui/Columns/ColumnItem';
import { formatTrendValue } from './formatTrendValue';
import { USUAL_LABEL } from './TREND_TEXTS';

export function trendColumnItems({ kind, month, current, usual }: Trend): ColumnItem[] {
  const name = MONTHS_NOMINATIVE[dateParts(`${month}-01`).month - 1] ?? '';
  return [
    { key: 'now', label: name, value: formatTrendValue(kind, current) },
    { key: 'usual', label: USUAL_LABEL, value: formatTrendValue(kind, usual) },
  ];
}
