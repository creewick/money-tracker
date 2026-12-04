import type { Payday } from '../../domain/payday/Payday';
import { PaydayHeroRing } from './PaydayHeroRing';
import styles from './Payday.module.css';

export function PaydayHero({ payday }: { payday: Payday }): React.JSX.Element {
  return (
    <section className={styles.hero}>
      <PaydayHeroRing payday={payday} />
    </section>
  );
}
