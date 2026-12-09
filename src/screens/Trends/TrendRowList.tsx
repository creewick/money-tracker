import { TrendRow } from './TrendRow';
import type { TrendRowData } from './TrendRowData';
import styles from './TrendFigures.module.css';

export function TrendRowList({ rows }: { rows: readonly TrendRowData[] }): React.JSX.Element {
  const items = rows.map((row) => <TrendRow key={row.key} row={row} />);
  return <div className={styles.rows}>{items}</div>;
}
