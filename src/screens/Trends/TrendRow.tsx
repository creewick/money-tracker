import { cx } from '../../ui/cx';
import { TrendBarFill } from './TrendBarFill';
import type { TrendRowData } from './TrendRowData';
import { TrendRowAmount } from './TrendRowAmount';
import styles from './TrendFigures.module.css';

export function TrendRow({ row }: { row: TrendRowData }): React.JSX.Element {
  return (
    <div className={cx(styles.row, row.current && styles.current)}>
      <TrendBarFill share={row.share} />
      <TrendRowAmount row={row} />
      <span className={styles.label}>{row.label}</span>
    </div>
  );
}
