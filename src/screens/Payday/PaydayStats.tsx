import type { Payday } from '../../domain/payday/Payday';
import { BalanceStat } from './BalanceStat';
import { SalaryStat } from './SalaryStat';
import styles from './Payday.module.css';

export function PaydayStats({ payday }: { payday: Payday }): React.JSX.Element {
  return (
    <div className={styles.stats}>
      <BalanceStat eve={payday.eveBalance} />
      <SalaryStat amount={payday.amount} />
    </div>
  );
}
