import { FoodBandsView } from './FoodBandsView';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugeArc } from './gaugeArc';
import styles from './charts.module.css';

type Props = { angle: number; delivery: number };

export function FoodArcs({ angle, delivery }: Props): React.JSX.Element {
  return (
    <>
      <path className={styles.gaugeIncome} d={gaugeArc(-GAUGE_SHAPE.sweep, angle)} />
      <FoodBandsView angle={angle} delivery={delivery} />
    </>
  );
}
