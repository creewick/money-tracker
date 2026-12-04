import { paydayTitle } from '../../domain/payday/paydayTitle';
import { paydayWhen } from '../../domain/payday/paydayWhen';
import { PaydayHeroRing } from './PaydayHeroRing';
import type { PaydayView } from './PaydayView';
import styles from './Payday.module.css';

export function PaydayHero({ payday, today }: PaydayView): React.JSX.Element {
  return (
    <section className={styles.hero}>
      <PaydayHeroRing payday={payday} />
      <h2 className={styles.title}>{paydayTitle(payday.days)}</h2>
      <p className={styles.when}>{paydayWhen(payday, today)}</p>
    </section>
  );
}
