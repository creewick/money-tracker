import { useToggle } from '../../ui/useToggle';
import styles from '../Rule/Rule.module.css';
import { FoodListBody } from './FoodListBody';
import type { FoodListProps } from './FoodListProps';
import { FoodTotalRow } from './FoodTotalRow';

export function FoodListGroup(props: FoodListProps): React.JSX.Element {
  const { on, toggle } = useToggle();
  return (
    <div className={styles.group} data-open={on}>
      <FoodTotalRow list={props.list} base={props.base} onToggle={toggle} />
      <FoodListBody {...props} />
    </div>
  );
}
