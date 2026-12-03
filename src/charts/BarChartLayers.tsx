import { BarChartBars } from './BarChartBars';
import { BarChartGrid } from './BarChartGrid';
import { BarChartHighlight } from './BarChartHighlight';
import type { BarChartLayer } from './BarChartLayer';
import { BarChartMarks } from './BarChartMarks';

export function BarChartLayers(layer: BarChartLayer): React.JSX.Element {
  return (
    <>
      <BarChartGrid geo={layer.geo} />
      <BarChartBars {...layer} />
      <BarChartMarks {...layer} />
      <BarChartHighlight {...layer} />
    </>
  );
}
