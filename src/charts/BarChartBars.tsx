import type { BarChartLayer } from './BarChartLayer';
import { BarShape } from './BarShape';

const VISIBLE_FROM = 0.5;

export function BarChartBars({ data, geo }: BarChartLayer): React.JSX.Element {
  const bars = data.values.map((value, index) =>
    value < VISIBLE_FROM ? null : (
      <BarShape key={index} index={index} value={value} layer={{ data, geo }} />
    ),
  );
  return <g style={{ '--baseline': `${String(geo.baseline)}px` }}>{bars}</g>;
}
