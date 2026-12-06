import { HeroGauge } from './HeroGauge';
import type { IncomeExpenseView } from './IncomeExpenseView';
import { KeptPercent } from './KeptPercent';
import styles from './IncomeExpense.module.css';

export function IncomeExpenseHero({ view }: { view: IncomeExpenseView }): React.JSX.Element {
  return (
    <section className={styles.hero}>
      <div className={styles.ring}>
        <HeroGauge {...view} />
        <KeptPercent totals={view.totals} />
      </div>
    </section>
  );
}
