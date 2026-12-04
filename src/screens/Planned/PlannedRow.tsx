import type { PlannedRowProps } from './PlannedRowProps';
import { PlannedRowButton } from './PlannedRowButton';
import styles from './Planned.module.css';

export function PlannedRow(props: PlannedRowProps): React.JSX.Element {
  return (
    <div className={styles.row}>{[<PlannedRowButton key="b" {...props} />, props.action]}</div>
  );
}
