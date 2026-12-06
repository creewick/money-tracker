import { GAUGE_DIAL } from './GAUGE_DIAL';
import { GAUGE_END_CAP } from './GAUGE_END_CAP';
import { foodBands } from './foodBands';
import styles from './gauge.module.css';

const CAP_CLASS = { delivery: styles.capDelivery, restaurants: styles.capRestaurants } as const;

export function FoodBandsView({ delivery }: { delivery: number }): React.JSX.Element {
  const cap = CAP_CLASS[foodBands(delivery).cap];
  return (
    <>
      <path className={styles.delivery} d={GAUGE_DIAL} />
      <path className={styles.restaurants} d={GAUGE_DIAL} />
      <path className={cap} d={GAUGE_END_CAP} />
    </>
  );
}
