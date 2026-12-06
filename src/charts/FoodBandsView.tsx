import { foodBands } from './foodBands';
import { gaugeBand } from './gaugeBand';
import styles from './charts.module.css';

type Props = { angle: number; delivery: number };

export function FoodBandsView({ angle, delivery }: Props): React.JSX.Element {
  const bands = foodBands(angle, delivery);
  return (
    <>
      <path className={styles.gaugeDelivery} d={gaugeBand(bands.delivery)} />
      <path className={styles.gaugeRestaurants} d={gaugeBand(bands.restaurants)} />
    </>
  );
}
