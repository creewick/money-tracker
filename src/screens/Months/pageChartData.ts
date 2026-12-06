import type { MonthBarChartData } from '../../charts/MonthBarChartData';
import { pageData } from '../../domain/monthly/pageData';
import { monthBarChartData } from './monthBarChartData';
import type { MonthsViewProps } from './MonthsViewProps';

export function pageChartData(view: MonthsViewProps, from: string): MonthBarChartData {
  const { data, kind, span, page } = view;
  const months = pageData(data.byMonth, from, span);
  return monthBarChartData({ months, kind, span }, from === page ? view.selected : null);
}
