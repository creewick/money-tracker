import { CardValue } from '../../ui/GlassCard/CardValue';
import type { TrendRowData } from './TrendRowData';
import styles from './TrendFigures.module.css';

export function TrendRowAmount({ row }: { row: TrendRowData }): React.JSX.Element {
  return (
    <CardValue unit={row.unit} dim={!row.current}>
      <span className={styles.amount}>{row.value}</span>
    </CardValue>
  );
}
