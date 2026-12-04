import type { BalancePoint } from '../../domain/balance/BalancePoint';
import { BalanceFigure } from './BalanceFigure';
import styles from './Balance.module.css';

type Props = { label: string; point: BalancePoint | null; caption: string };

export function BalanceReadout({ label, point, caption }: Props): React.JSX.Element {
  return (
    <>
      <span className={styles.label}>{label}</span>
      <BalanceFigure point={point} />
      <span className={styles.range}>{caption}</span>
    </>
  );
}
