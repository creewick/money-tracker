import { formatBalanceAmount } from '../../domain/format/formatBalanceAmount';
import { PaydayStat } from './PaydayStat';
import styles from './Payday.module.css';

const LOOK = { label: 'Баланс к зарплате', color: 'var(--bal)' };

export function BalanceStat({ eve }: { eve: number | null }): React.JSX.Element {
  const value = eve === null ? '—' : formatBalanceAmount(eve);
  return (
    <div className={styles.stat}>
      {<PaydayStat {...LOOK} value={value} negative={(eve ?? 0) < 0} />}
    </div>
  );
}
