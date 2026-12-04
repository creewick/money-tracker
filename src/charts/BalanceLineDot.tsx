import { BALANCE_LINE } from './BALANCE_LINE';
import type { Point } from './Point';
import styles from './charts.module.css';

type Props = { dot: Point & { share: number } };

export function BalanceLineDot({ dot }: Props): React.JSX.Element {
  const place = { cx: dot.x, cy: dot.y, r: BALANCE_LINE.dot };
  return <circle className={styles.dot} {...place} style={{ '--dot-at': dot.share }} />;
}
