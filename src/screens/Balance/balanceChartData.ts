import type { BalanceChartData } from '../../charts/BalanceChartData';
import { balanceMarks } from '../../domain/balance/balanceMarks';
import { balancePagePoints } from '../../domain/balance/balancePagePoints';
import type { BalanceViewProps } from './BalanceViewProps';

type Data = BalanceChartData | null;

export function balanceChartData({ forecast, chart }: BalanceViewProps, index: number): Data {
  const period = chart.periods[index];
  if (period === undefined) return null;
  const { timeline } = forecast;
  const points = balancePagePoints(timeline, period, chart.mode);
  const selected = period.from === chart.period.from ? chart.selected : null;
  const marks = balanceMarks(period, chart.mode);
  return { points, marks, period, last: timeline.last, selected };
}
