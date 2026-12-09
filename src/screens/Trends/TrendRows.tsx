import type { Trend } from '../../domain/trends/Trend';
import { TrendRow } from './TrendRow';
import { buildTrendRows } from './buildTrendRows';
import styles from './TrendFigures.module.css';

export function TrendRows({ trend }: { trend: Trend }): React.JSX.Element {
  const rows = buildTrendRows(trend).map((row) => <TrendRow key={row.key} row={row} />);
  return <div className={styles.rows}>{rows}</div>;
}
