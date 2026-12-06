import type { BarChartGeometry } from './BarChartGeometry';
import type { MonthBarChartData } from './MonthBarChartData';
import { MonthBarShape } from './MonthBarShape';

type Props = { index: number; data: MonthBarChartData; geo: BarChartGeometry; hatch: string };

export function MonthBarAt({ index, data, geo, hatch }: Props): React.JSX.Element | null {
  const bar = data.bars[index];
  if (bar === null || bar === undefined) return null;
  const dim = data.selected !== null && data.selected !== index;
  const look = { color: data.color, hatch: `url(#${hatch})`, dim };
  return <MonthBarShape index={index} bar={bar} geo={geo} look={look} />;
}
