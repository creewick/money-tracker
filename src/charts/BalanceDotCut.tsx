import { BALANCE_LINE } from './BALANCE_LINE';
import { CHART_BOX } from './CHART_BOX';
import type { Point } from './Point';
import styles from './charts.module.css';

const MARGIN = 10;
const SIZE = { width: CHART_BOX.width + 2 * MARGIN, height: CHART_BOX.height + 2 * MARGIN };
const FULL = { x: -MARGIN, y: -MARGIN, ...SIZE };

type Props = { id: string; dot: Point & { share: number } };

export function BalanceDotCut({ id, dot }: Props): React.JSX.Element {
  const circle = { className: styles.cut, cx: dot.x, cy: dot.y, r: BALANCE_LINE.cut };
  return (
    <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" {...FULL}>
      <rect {...FULL} fill="#fff" />
      <circle {...circle} fill="#000" style={{ '--dot-at': dot.share }} />
    </mask>
  );
}
