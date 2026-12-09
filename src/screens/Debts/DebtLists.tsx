import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtTotals } from '../../domain/debts/DebtTotals';
import { splitDebts } from '../../domain/debts/splitDebts';
import { DebtList } from './DebtList';
import styles from './Debts.module.css';

type Props = { debts: readonly DebtBalance[]; totals: DebtTotals };

export function DebtLists({ debts, totals }: Props): React.JSX.Element {
  const sides = splitDebts(debts);
  const scale = Math.max(totals.youOwe, totals.owedToYou);
  return (
    <section className={styles.lists}>
      <DebtList title="Вы должны" side="youOwe" debts={sides.youOwe} scale={scale} />
      <DebtList title="Вам должны" side="owedToYou" debts={sides.owedToYou} scale={scale} />
    </section>
  );
}
