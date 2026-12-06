import type { ColumnItem } from './ColumnItem';
import styles from './Columns.module.css';

export function ColumnLabel({ item }: { item: ColumnItem }): React.JSX.Element {
  return (
    <span className={styles.label} data-tinted={item.tint !== undefined} style={item.tint}>
      {item.label}
    </span>
  );
}
