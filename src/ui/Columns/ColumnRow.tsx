import { ValueWithUnit } from '../ValueWithUnit';
import type { ColumnItem } from './ColumnItem';
import { ColumnLabel } from './ColumnLabel';
import styles from './Columns.module.css';

export function ColumnRow({ item }: { item: ColumnItem }): React.JSX.Element {
  return (
    <div className={styles.row}>
      <ColumnLabel item={item} />
      <span className={styles.rowValue}>
        <ValueWithUnit value={item.value} unit={item.unit} unitClass={styles.unit} />
      </span>
    </div>
  );
}
