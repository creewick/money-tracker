import { BALANCE_LINE } from './BALANCE_LINE';
import type { ChartBox } from './ChartBox';
import type { Point } from './Point';
import styles from './charts.module.css';

const MARGIN = 10;

type Props = { id: string; dot: Point & { share: number }; box: ChartBox };

function maskArea({ width, height }: ChartBox): ChartBox & { x: number; y: number } {
  return { x: -MARGIN, y: -MARGIN, width: width + 2 * MARGIN, height: height + 2 * MARGIN };
}

export function BalanceDotCut({ id, dot, box }: Props): React.JSX.Element {
  const circle = { className: styles.cut, cx: dot.x, cy: dot.y, r: BALANCE_LINE.cut };
  const full = maskArea(box);
  return (
    <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" {...full}>
      <rect {...full} fill="#fff" />
      <circle {...circle} fill="#000" style={{ '--dot-at': dot.share }} />
    </mask>
  );
}
