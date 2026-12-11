import { BarChartHighlight } from './BarChartHighlight';
import { BarChartMarks } from './BarChartMarks';
import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';
import { MonthLineDots } from './MonthLineDots';
import type { MonthLineChartData } from './MonthLineChartData';

type Props = { data: MonthLineChartData; base: BarChartData; geo: BarChartGeometry };

export function MonthLineTop({ data, base, geo }: Props): React.JSX.Element {
  return (
    <>
      <BarChartMarks data={base} geo={geo} />
      <BarChartHighlight data={base} geo={geo} />
      <MonthLineDots data={data} geo={geo} />
    </>
  );
}
