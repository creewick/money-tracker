import type { BarChartGeometry } from './BarChartGeometry';
import { MonthBarAt } from './MonthBarAt';
import type { MonthBarChartData } from './MonthBarChartData';
import { MonthBarHatch } from './MonthBarHatch';

type Props = { data: MonthBarChartData; geo: BarChartGeometry; hatch: string };

export function MonthBars({ data, geo, hatch }: Props): React.JSX.Element {
  const shared = { data, geo, hatch };
  const slots = data.bars.map((_, index) => <MonthBarAt key={index} index={index} {...shared} />);
  return (
    <>
      <MonthBarHatch id={hatch} color={data.color} />
      <g style={{ '--baseline': `${String(geo.y(0))}px` }}>{slots}</g>
    </>
  );
}
