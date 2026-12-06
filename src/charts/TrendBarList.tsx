import { TREND_BARS } from './TREND_BARS';
import type { TrendBarRect } from './TrendBarRect';

type Props = { bars: readonly TrendBarRect[] };

export function TrendBarList({ bars }: Props): React.JSX.Element {
  const last = bars.length - 1;
  const rect = (bar: TrendBarRect, index: number): React.JSX.Element => (
    <rect key={bar.x} {...bar} rx={TREND_BARS.radius} data-current={index === last} />
  );
  return <>{bars.map(rect)}</>;
}
