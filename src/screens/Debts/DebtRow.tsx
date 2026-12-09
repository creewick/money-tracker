import { DebtRowMain } from './DebtRowMain';
import type { DebtRowProps } from './DebtRowProps';
import { ScheduleDebtButton } from './ScheduleDebtButton';
import styles from './Debts.module.css';

export function DebtRow(props: DebtRowProps): React.JSX.Element {
  return (
    <div className={styles.row}>
      <ScheduleDebtButton debt={props.debt} side={props.side} />
      <DebtRowMain {...props} />
    </div>
  );
}
