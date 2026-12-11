import { CHART_BOX } from './CHART_BOX';
import styles from './charts.module.css';

const AXIS = {
  gradientUnits: 'userSpaceOnUse',
  x1: 0,
  y1: 0,
  x2: 0,
  y2: CHART_BOX.height,
} as const;

export function BalanceFillGradient({ id }: { id: string }): React.JSX.Element {
  const top = <stop key="top" offset={0} className={styles.fillTop} />;
  const bottom = <stop key="bottom" offset={1} className={styles.fillBottom} />;
  return (
    <linearGradient id={id} {...AXIS}>
      {[top, bottom]}
    </linearGradient>
  );
}
