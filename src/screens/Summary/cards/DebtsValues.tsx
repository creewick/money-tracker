import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { ColumnView } from '../../../ui/Columns/ColumnView';
import styles from './DebtsValues.module.css';

export function DebtsValues({ items }: { items: readonly ColumnItem[] }): React.JSX.Element {
  const views = items.map((item) => <ColumnView key={item.key} item={item} />);
  return <div className={styles.values}>{views}</div>;
}
