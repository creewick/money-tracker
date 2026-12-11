import styles from '../Rule/Rule.module.css';
import { FoodCategoryRows } from './FoodCategoryRows';
import type { FoodListProps } from './FoodListProps';

export function FoodListBody(props: FoodListProps): React.JSX.Element {
  return (
    <div className={styles.groupBody}>
      <div>
        <FoodCategoryRows {...props} />
      </div>
    </div>
  );
}
