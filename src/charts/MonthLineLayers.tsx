import { BarChartGrid } from './BarChartGrid';
import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';
import type { MonthLineChartData } from './MonthLineChartData';
import { MonthLinePaths } from './MonthLinePaths';
import { MonthLineTop } from './MonthLineTop';

type Props = { data: MonthLineChartData; base: BarChartData; geo: BarChartGeometry };

export function MonthLineLayers({ data, base, geo }: Props): React.JSX.Element {
  return (
    <>
      <BarChartGrid geo={geo} />
      <MonthLinePaths data={data} geo={geo} />
      <MonthLineTop {...{ data, base, geo }} />
    </>
  );
}
