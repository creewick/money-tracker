import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';
import { MonthBarLayers } from './MonthBarLayers';
import type { MonthBarChartData } from './MonthBarChartData';
import { svgBox } from './svgBox';
import { useHatchId } from './useHatchId';

type Props = { data: MonthBarChartData; base: BarChartData; geo: BarChartGeometry };

export function MonthBarSvg({ data, base, geo }: Props): React.JSX.Element {
  const hatch = useHatchId();
  return (
    <svg {...svgBox(geo)} aria-hidden="true">
      <MonthBarLayers {...{ data, base, geo, hatch }} />
    </svg>
  );
}
