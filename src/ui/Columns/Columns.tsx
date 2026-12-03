import type { ColumnItem } from './ColumnItem';
import { ColumnView } from './ColumnView';
import styles from './Columns.module.css';

const MAX_COLUMNS = 3;

export function Columns({ items }: { items: readonly ColumnItem[] }): React.JSX.Element {
  return (
    <div className={styles.columns} style={{ '--n': Math.min(items.length, MAX_COLUMNS) }}>
      {items.map((item) => (
        <ColumnView key={item.key} item={item} />
      ))}
    </div>
  );
}
