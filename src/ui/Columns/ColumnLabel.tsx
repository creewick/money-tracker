import type { ColumnItem } from './ColumnItem';
import styles from './Columns.module.css';

export function ColumnLabel({ item }: { item: ColumnItem }): React.JSX.Element {
  const dot =
    item.dot === undefined ? null : <i className={styles.dot} style={{ '--c': item.dot }} />;
  return (
    <span className={styles.label} data-tinted={item.tint !== undefined} style={item.tint}>
      {dot}
      {item.label}
    </span>
  );
}
