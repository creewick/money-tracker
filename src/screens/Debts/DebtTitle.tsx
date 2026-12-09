import { DebtChevron } from './DebtChevron';
import styles from './Debts.module.css';

export function DebtTitle({ title }: { title: string }): React.JSX.Element {
  return (
    <span className={styles.title}>
      {title}
      <DebtChevron />
    </span>
  );
}
