import type { MonthBarChartData } from '../../charts/MonthBarChartData';
import { monthMarks } from '../../domain/monthly/monthMarks';
import { pageSavings } from './pageSavings';
import { savingsBars } from './savingsBars';
import { SAVINGS_COLOR } from './SAVINGS_COLOR';
import type { SavingsViewProps } from './SavingsViewProps';

export function savingsChartData(view: SavingsViewProps, from: string): MonthBarChartData {
  const page = pageSavings(view, from);
  const { months } = page;
  const bars = savingsBars(page);
  const selected = from === view.page ? view.selected : null;
  return { bars, marks: monthMarks(months, view.span), color: SAVINGS_COLOR, selected };
}
