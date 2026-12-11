import styles from '../Rule/Rule.module.css';
import { foodAmountWidth } from './foodAmountWidth';
import { FoodListItems } from './FoodListItems';

type Props = Parameters<typeof FoodListItems>[0];

export function FoodLists(props: Props): React.JSX.Element {
  return (
    <div className={styles.lists} style={foodAmountWidth(props.view.food)}>
      <FoodListItems {...props} />
    </div>
  );
}
