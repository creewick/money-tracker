import { formatMoney } from '../../domain/format/formatMoney';
import type { ScheduleItem } from '../../domain/plans/ScheduleItem';
import { scheduleTotals } from '../../domain/plans/scheduleTotals';
import styles from './Planned.module.css';

export function PlannedSums({ items }: { items: readonly ScheduleItem[] }): React.JSX.Element {
  const { income, expense } = scheduleTotals(items);
  const gain =
    income > 0 ? <span key="in" data-tone="income">{`+${formatMoney(income)}`}</span> : null;
  const loss = expense > 0 ? `−${formatMoney(expense)}` : null;
  const parts = gain !== null && loss !== null ? [gain, ' · ', loss] : [gain, loss];
  return <span className={styles.sums}>{items.length === 0 ? 'Нет платежей' : parts}</span>;
}
