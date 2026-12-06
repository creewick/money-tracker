import { cx } from '../ui/cx';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugePoint } from './gaugePoint';
import styles from './charts.module.css';

type Props = { angle: number; usual?: boolean };

export function FoodMark({ angle, usual = false }: Props): React.JSX.Element {
  const { x, y } = gaugePoint(angle);
  const r = usual ? GAUGE_SHAPE.usualMarkRadius : GAUGE_SHAPE.markRadius;
  const side = angle < 0 ? styles.markDelivery : styles.markGroceries;
  return <circle className={cx(side, usual && styles.markUsual)} cx={x} cy={y} r={r} />;
}
