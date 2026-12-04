import { PaydayRing } from '../../charts/PaydayRing';
import type { Payday } from '../../domain/payday/Payday';
import { paydayRingShare } from '../../domain/payday/paydayRingShare';
import { PaydayDays } from './PaydayDays';
import styles from './Payday.module.css';

export function PaydayHeroRing({ payday }: { payday: Payday }): React.JSX.Element {
  return (
    <div className={styles.ring}>
      <PaydayRing share={paydayRingShare(payday)} />
      <PaydayDays days={payday.days} />
    </div>
  );
}
