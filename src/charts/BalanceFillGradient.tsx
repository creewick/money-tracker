import type { ChartBox } from './ChartBox';
import styles from './charts.module.css';

const AXIS = { gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 0 } as const;

type Props = { id: string; height: ChartBox['height'] };

export function BalanceFillGradient({ id, height }: Props): React.JSX.Element {
  const top = <stop key="top" offset={0} className={styles.fillTop} />;
  const bottom = <stop key="bottom" offset={1} className={styles.fillBottom} />;
  return (
    <linearGradient id={id} {...AXIS} y2={height}>
      {[top, bottom]}
    </linearGradient>
  );
}
