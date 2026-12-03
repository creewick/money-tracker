import { DONUT_SHAPE } from './DONUT_SHAPE';
import { donutCircle } from './donutCircle';
import styles from './charts.module.css';

const SWEEP_WIDTH = DONUT_SHAPE.stroke + 2;
const MASK_BOX = {
  maskUnits: 'userSpaceOnUse',
  x: 0,
  y: 0,
  width: DONUT_SHAPE.size,
  height: DONUT_SHAPE.size,
} as const;

export function DonutSweepMask({ id }: { id: string }): React.JSX.Element {
  const ring = (
    <circle className={styles.donutSweep} {...donutCircle()} strokeWidth={SWEEP_WIDTH} />
  );
  return (
    <mask id={id} {...MASK_BOX}>
      {ring}
    </mask>
  );
}
