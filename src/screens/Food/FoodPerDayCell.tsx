import { formatAmount } from '../../domain/format/formatAmount';
import { formatMonthName } from '../../domain/format/formatMonthName';
import { StatCell } from '../IncomeExpense/StatCell';
import styles from '../IncomeExpense/IncomeExpense.module.css';

const BASE = { color: 'var(--label-2)', kind: null, sub: '' } as const;

type Props = { month: string; total: number; perDay: number };

function cell(label: string, value: number): React.JSX.Element {
  return <StatCell data={{ ...BASE, label, value: formatAmount(value) }} onOpen={undefined} />;
}

export function FoodPerDayCell({ month, total, perDay }: Props): React.JSX.Element {
  return (
    <div className={styles.stats}>
      {cell(formatMonthName(month), total)}
      {cell('В день', perDay)}
    </div>
  );
}
