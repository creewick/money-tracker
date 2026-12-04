import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { formatMonthName } from '../../domain/format/formatMonthName';
import type { ScheduleItem } from '../../domain/plans/ScheduleItem';
import { PlannedSums } from './PlannedSums';
import type { PlannedView } from './PlannedView';
import styles from './Planned.module.css';

type Props = { view: PlannedView; items: readonly ScheduleItem[] };

export function PlannedHead({ view, items }: Props): React.JSX.Element {
  const title = view.day === null ? formatMonthName(view.month) : formatDayMonth(view.day);
  return (
    <div className={styles.head}>
      <h2 className={styles.headTitle}>{title}</h2>
      <PlannedSums items={items} />
    </div>
  );
}
