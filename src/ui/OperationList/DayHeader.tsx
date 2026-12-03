import type { DayGroup } from '../../domain/search/DayGroup';
import { formatDayHeader } from '../../domain/format/formatDayHeader';
import { formatMoney } from '../../domain/format/formatMoney';
import styles from './OperationList.module.css';

export function DayHeader({ group, today }: { group: DayGroup; today: string }): React.JSX.Element {
  const spent = group.records.reduce((sum, r) => sum + Math.min(0, r.operation.amount), 0);
  return (
    <div className={styles.day}>
      <span>{formatDayHeader(group.date, today)}</span>
      <span>{spent < 0 ? formatMoney(-spent) : ''}</span>
    </div>
  );
}
