import type { Payday } from '../../../domain/payday/Payday';
import { paydayFoot } from './paydayFoot';
import styles from './PaydayValue.module.css';

export function PaydayVerdict({ payday }: { payday: Payday }): React.JSX.Element | null {
  const verdict = paydayFoot(payday);
  return verdict === undefined ? null : <span className={styles.verdict}>{verdict}</span>;
}
