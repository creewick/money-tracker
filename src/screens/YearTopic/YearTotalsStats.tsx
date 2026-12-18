import { bindScreen } from '../../app/bindScreen';
import { StatCell } from '../IncomeExpense/StatCell';
import type { YearData } from '../Year/YearData';
import type { YearFigures } from '../Year/YearFigures';
import { yearTotalsCells } from './yearTotalsCells';
import styles from '../IncomeExpense/IncomeExpense.module.css';

type Props = { figures: YearFigures; data: YearData };

const TOPICS = { income: 'income', expense: 'expenses' } as const;

export function YearTotalsStats({ figures, data }: Props): React.JSX.Element {
  const { open, year } = data;
  const cells = yearTotalsCells(figures).map((cell) => {
    const topic = cell.kind === 'income' || cell.kind === 'expense' ? TOPICS[cell.kind] : null;
    const onOpen =
      topic === null ? undefined : bindScreen(open, { name: 'yearTopic', topic, year });
    return <StatCell key={cell.label} data={cell} onOpen={onOpen} />;
  });
  return <div className={styles.stats}>{cells}</div>;
}
