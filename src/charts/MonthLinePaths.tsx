import type { BarChartGeometry } from './BarChartGeometry';
import { MonthLineGradient } from './MonthLineGradient';
import type { MonthLineChartData } from './MonthLineChartData';
import { MonthLinePair } from './MonthLinePair';
import { useSvgId } from './useSvgId';

type Props = { data: MonthLineChartData; geo: BarChartGeometry };

export function MonthLinePaths({ data, geo }: Props): React.JSX.Element {
  const id = useSvgId('savings');
  return (
    <>
      <MonthLineGradient id={id} height={geo.baseline} />
      <MonthLinePair data={data} geo={geo} fill={`url(#${id})`} />
    </>
  );
}
