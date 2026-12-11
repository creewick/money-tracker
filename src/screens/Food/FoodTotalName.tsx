import { RuleChevron } from '../Rule/RuleChevron';
import styles from '../Rule/Rule.module.css';

export function FoodTotalName({ title }: { title: string }): React.JSX.Element {
  return (
    <span className={styles.totalName}>
      <span className={styles.totalLabel}>{title}</span>
      <RuleChevron />
    </span>
  );
}
