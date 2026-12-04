import type { BalancePoint } from '../../domain/balance/BalancePoint';
import { formatAmount } from '../../domain/format/formatAmount';
import styles from './Balance.module.css';

const APPROX = '≈ ';
const UNKNOWN = '—';

export function BalanceFigure({ point }: { point: BalancePoint | null }): React.JSX.Element {
  if (point === null) return <span className={styles.value}>{UNKNOWN}</span>;
  return (
    <span className={styles.value}>
      {point.forecast ? APPROX : ''}
      {formatAmount(point.value)}
      <span className={styles.unit}>₸</span>
    </span>
  );
}
