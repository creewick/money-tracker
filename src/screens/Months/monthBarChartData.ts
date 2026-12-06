import type { MonthBarChartData } from '../../charts/MonthBarChartData';
import type { MonthData } from '../../domain/monthly/MonthData';
import type { MonthKind } from '../../domain/monthly/MonthKind';
import { monthBarOf } from '../../domain/monthly/monthBarOf';
import { monthMarks } from '../../domain/monthly/monthMarks';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import { MONTH_LOOKS } from './MONTH_LOOKS';

type Source = { months: readonly MonthData[]; kind: MonthKind; span: MonthSpan };

export function monthBarChartData(source: Source, selected: number | null): MonthBarChartData {
  const { months, kind, span } = source;
  const bars = months.map((data) => (data.has ? monthBarOf(data, kind) : null));
  const marks = monthMarks(
    months.map((data) => data.month),
    span,
  );
  return { bars, marks, color: MONTH_LOOKS[kind].color, selected };
}
