import type { MonthBarChartData } from '../../charts/MonthBarChartData';
import { monthMarks } from '../../domain/monthly/monthMarks';
import { hasMonthData } from '../../domain/year/hasMonthData';
import { yearMonths } from '../../domain/year/yearMonths';
import type { YearFlow } from '../../domain/year/YearFlow';
import type { YearFigures } from '../Year/YearFigures';
import { YEAR_FLOW_LOOKS } from './YEAR_FLOW_LOOKS';
import { flowAmount } from './flowAmount';

type Source = { figures: YearFigures; flow: YearFlow; selected: number | null };

export function yearFlowChartData({ figures, flow, selected }: Source): MonthBarChartData {
  const bars = figures.months.map((month) =>
    hasMonthData(month) ? { value: flowAmount(month, flow), rest: 0 } : null,
  );
  const marks = monthMarks(yearMonths(figures.year), 'year');
  return { bars, marks, color: YEAR_FLOW_LOOKS[flow].color, selected };
}
