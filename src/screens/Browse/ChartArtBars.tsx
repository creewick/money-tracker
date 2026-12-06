import { ChartArtBar } from './ChartArtBar';

type Props = { bars: readonly { height: number }[]; color: string };

export function ChartArtBars({ bars, color }: Props): React.JSX.Element {
  const items = bars.map(({ height }, i) => (
    <ChartArtBar key={i} index={i} height={height} color={color} />
  ));
  return <>{items}</>;
}
