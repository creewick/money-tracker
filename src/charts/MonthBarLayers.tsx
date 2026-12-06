import { BarChartGrid } from './BarChartGrid';
import { BarChartHighlight } from './BarChartHighlight';
import { BarChartMarks } from './BarChartMarks';
import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';
import type { MonthBarChartData } from './MonthBarChartData';
import { MonthBars } from './MonthBars';

type Props = { data: MonthBarChartData; base: BarChartData; geo: BarChartGeometry; hatch: string };

export function MonthBarLayers({ data, base, geo, hatch }: Props): React.JSX.Element {
  return (
    <>
      <BarChartGrid geo={geo} />
      <MonthBars data={data} geo={geo} hatch={hatch} />
      <BarChartMarks data={base} geo={geo} />
      <BarChartHighlight data={base} geo={geo} />
    </>
  );
}
