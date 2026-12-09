import type { DebtSide } from '../../domain/debts/DebtSide';
import styles from './Debts.module.css';

const PERCENT = 100;

type Props = { share: number; side: DebtSide };

export function DebtBar({ share, side }: Props): React.JSX.Element {
  const width = `${String(share * PERCENT)}%`;
  return (
    <span className={styles.bar} data-side={side} aria-hidden="true">
      <i className={styles.fill} style={{ width }} />
    </span>
  );
}
