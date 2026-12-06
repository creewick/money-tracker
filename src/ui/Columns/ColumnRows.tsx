import type { ColumnItem } from './ColumnItem';
import { ColumnRow } from './ColumnRow';
import styles from './Columns.module.css';

export function ColumnRows({ items }: { items: readonly ColumnItem[] }): React.JSX.Element {
  return (
    <div className={styles.rows}>
      {items.map((item) => (
        <ColumnRow key={item.key} item={item} />
      ))}
    </div>
  );
}
