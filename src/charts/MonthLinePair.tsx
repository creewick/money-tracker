import { BalanceLineSeries } from './BalanceLineSeries';
import type { BarChartGeometry } from './BarChartGeometry';
import type { MonthLineChartData } from './MonthLineChartData';
import { monthLineSeries } from './monthLineSeries';

type Props = { data: MonthLineChartData; geo: BarChartGeometry; fill: string };

export function MonthLinePair({ data, geo, fill }: Props): React.JSX.Element {
  const forecast = monthLineSeries(data.forecast, geo);
  return (
    <>
      <BalanceLineSeries series={forecast} fill={fill} forecast />
      <BalanceLineSeries series={monthLineSeries(data.fact, geo)} fill={fill} />
    </>
  );
}
