import { cx } from '../ui/cx';
import { foodSideOf } from './foodSideOf';
import type { GaugeRun } from './GaugeRun';
import { revealDelayStyle } from './revealDelayStyle';
import { usualMarkPlace } from './usualMarkPlace';
import styles from './gauge.module.css';

type Props = { angle: number; run: GaugeRun };

export function FoodUsualDot({ angle, run }: Props): React.JSX.Element {
  const color = foodSideOf(angle) === 'delivery' ? styles.markDelivery : styles.markGroceries;
  const className = cx(color, styles.markUsual, styles.forecastMark);
  const style = revealDelayStyle(run, angle);
  return <circle className={className} style={style} {...usualMarkPlace(angle)} />;
}
