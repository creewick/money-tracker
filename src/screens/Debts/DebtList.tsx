import { totalAmount } from '../../domain/debts/totalAmount';
import { useToggle } from '../../ui/useToggle';
import type { DebtListProps } from './DebtListProps';
import { DebtListHead } from './DebtListHead';
import { DebtRows } from './DebtRows';
import styles from './Debts.module.css';

export function DebtList(props: DebtListProps): React.JSX.Element {
  const { on, toggle } = useToggle();
  const head = { ...props, total: totalAmount(props.debts), onToggle: toggle };
  return (
    <div className={styles.group} data-open={on}>
      <DebtListHead {...head} />
      <DebtRows {...props} />
    </div>
  );
}
