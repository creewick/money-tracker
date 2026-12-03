import { ValueWithUnit } from '../ValueWithUnit';
import type { ColumnItem } from './ColumnItem';
import { ColumnLabel } from './ColumnLabel';
import styles from './Columns.module.css';

export function ColumnView({ item }: { item: ColumnItem }): React.JSX.Element {
  return (
    <div className={styles.column} data-dim={item.dim === true}>
      <ColumnLabel item={item} />
      <span className={styles.value}>
        {<ValueWithUnit value={item.value} unit={item.unit} unitClass={styles.unit} />}
      </span>
    </div>
  );
}
