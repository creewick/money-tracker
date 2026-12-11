import type { MonthLineChartData } from '../../charts/MonthLineChartData';
import { monthMarks } from '../../domain/monthly/monthMarks';
import { pageSavings } from './pageSavings';
import type { SavingsViewProps } from './SavingsViewProps';

export function savingsChartData(view: SavingsViewProps, from: string): MonthLineChartData {
  const { months, ends, forecast } = pageSavings(view, from);
  const selected = from === view.page ? view.selected : null;
  return { fact: ends, forecast, marks: monthMarks(months, view.span), selected };
}
