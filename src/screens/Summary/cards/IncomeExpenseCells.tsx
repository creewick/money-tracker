import type { IncomeExpenseView } from '../../IncomeExpense/IncomeExpenseView';
import { StatBody } from '../../IncomeExpense/StatBody';
import { statCells } from '../../IncomeExpense/statCells';
import styles from './IncomeExpenseCells.module.css';

export function IncomeExpenseCells({ view }: { view: IncomeExpenseView }): React.JSX.Element {
  const cells = statCells(view).map((data) => (
    <div key={data.label} className={styles.cell}>
      <StatBody data={data} chevron={false} />
    </div>
  ));
  return <div className={styles.cells}>{cells}</div>;
}
