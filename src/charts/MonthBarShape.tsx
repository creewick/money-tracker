import type { MonthBar } from '../domain/monthly/MonthBar';
import type { BarChartGeometry } from './BarChartGeometry';
import { MonthBarPart } from './MonthBarPart';
import { partLooks } from './partLooks';
import { slotCenter } from './slotCenter';

type Props = {
  index: number;
  bar: MonthBar;
  geo: BarChartGeometry;
  look: { color: string; hatch: string; dim: boolean };
};

export function MonthBarShape({ index, bar, geo, look }: Props): React.JSX.Element {
  const x = slotCenter(geo, index) - geo.barWidth / 2;
  const { fact, rest } = partLooks(bar, look);
  return (
    <>
      <MonthBarPart geo={geo} x={x} range={[0, bar.value]} look={fact} />
      <MonthBarPart geo={geo} x={x} range={[bar.value, bar.value + bar.rest]} look={rest} />
    </>
  );
}
