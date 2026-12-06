import type { MonthBarChartData } from '../../charts/MonthBarChartData';
import { monthMarks } from '../../domain/monthly/monthMarks';
import { pageSavings } from './pageSavings';
import { SAVINGS_COLOR } from './SAVINGS_COLOR';
import type { SavingsViewProps } from './SavingsViewProps';

export function savingsChartData(view: SavingsViewProps, from: string): MonthBarChartData {
  const { months, ends } = pageSavings(view, from);
  const bars = ends.map((end) => (end === null ? null : { value: Math.max(0, end), rest: 0 }));
  const selected = from === view.page ? view.selected : null;
  return { bars, marks: monthMarks(months, view.span), color: SAVINGS_COLOR, selected };
}
