import type { ColumnItem } from './ColumnItem';
import { ColumnView } from './ColumnView';
import styles from './Columns.module.css';

const MAX_COLUMNS = 3;

type Props = { items: readonly ColumnItem[]; max?: number; compact?: boolean };

export function Columns({ items, max = MAX_COLUMNS, compact }: Props): React.JSX.Element {
  const style = { '--n': Math.min(items.length, max) };
  return (
    <div className={styles.columns} style={style} data-compact={compact}>
      {items.map((item) => (
        <ColumnView key={item.key} item={item} />
      ))}
    </div>
  );
}
