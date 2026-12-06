import { bindScreen } from '../../app/bindScreen';
import { useNavigation } from '../../app/useNavigation';
import { StatCell } from './StatCell';
import { statCells } from './statCells';
import type { IncomeExpenseView } from './IncomeExpenseView';
import styles from './IncomeExpense.module.css';

export function IncomeExpenseStats({ view }: { view: IncomeExpenseView }): React.JSX.Element {
  const { open } = useNavigation();
  const cells = statCells(view).map((data) => {
    const onOpen =
      data.kind === null ? undefined : bindScreen(open, { name: 'months', kind: data.kind });
    return <StatCell key={data.label} data={data} onOpen={onOpen} />;
  });
  return <div className={styles.stats}>{cells}</div>;
}
