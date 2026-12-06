import type { ColumnItem } from './ColumnItem';
import { ColumnView } from './ColumnView';
import styles from './Columns.module.css';

const MAX_COLUMNS = 3;

type Props = { items: readonly ColumnItem[]; max?: number };

export function Columns({ items, max = MAX_COLUMNS }: Props): React.JSX.Element {
  return (
    <div className={styles.columns} style={{ '--n': Math.min(items.length, max) }}>
      {items.map((item) => (
        <ColumnView key={item.key} item={item} />
      ))}
    </div>
  );
}
