const BOTTOM = 30;
const STEP = 7.5;
const LEFT = 3;

type Props = { index: number; height: number; color: string };

export function ChartArtBar({ index, height, color }: Props): React.JSX.Element {
  const at = { x: LEFT + index * STEP, y: BOTTOM - height };
  return <rect {...at} width="5.5" height={height} rx="1.4" fill={color} />;
}
