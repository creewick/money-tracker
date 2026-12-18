import { formatAmount } from '../../domain/format/formatAmount';
import { StatCell } from '../IncomeExpense/StatCell';
import styles from '../IncomeExpense/IncomeExpense.module.css';

const BASE = { color: 'var(--label-2)', kind: null, sub: '' } as const;

type Props = { label: string; total: number; per: number; perLabel: string };

function cell(label: string, value: number): React.JSX.Element {
  return <StatCell data={{ ...BASE, label, value: formatAmount(value) }} onOpen={undefined} />;
}

export function FoodPerDayCell(props: Props): React.JSX.Element {
  return (
    <div className={styles.stats}>
      {cell(props.label, props.total)}
      {cell(props.perLabel, props.per)}
    </div>
  );
}
