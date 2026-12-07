import { FoodBandsView } from './FoodBandsView';
import { GAUGE_DIAL } from './GAUGE_DIAL';
import styles from './gauge.module.css';

export function FoodArcs({ delivery }: { delivery: number }): React.JSX.Element {
  return (
    <>
      <path className={styles.groceries} d={GAUGE_DIAL} />
      <FoodBandsView delivery={delivery} />
    </>
  );
}
