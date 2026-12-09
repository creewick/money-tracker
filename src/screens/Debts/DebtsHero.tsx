import { Donut } from '../../charts/Donut';
import type { DebtTotals } from '../../domain/debts/DebtTotals';
import { debtsDonutParts } from '../../ui/debtsDonutParts';
import { DebtsCenter } from './DebtsCenter';
import styles from './Debts.module.css';

export function DebtsHero({ totals }: { totals: DebtTotals }): React.JSX.Element {
  return (
    <section className={styles.hero}>
      <div className={styles.ring}>
        <Donut parts={debtsDonutParts(totals)} />
        <DebtsCenter totals={totals} />
      </div>
    </section>
  );
}
