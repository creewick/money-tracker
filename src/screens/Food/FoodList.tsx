import { RuleListHead } from '../Rule/RuleListHead';
import styles from '../Rule/Rule.module.css';
import { FoodListGroup } from './FoodListGroup';
import type { FoodListItemProps } from './FoodListItemProps';

export function FoodList({ first, ...props }: FoodListItemProps): React.JSX.Element {
  return (
    <section className={styles.part}>
      {first ? <RuleListHead /> : null}
      <FoodListGroup {...props} />
    </section>
  );
}
