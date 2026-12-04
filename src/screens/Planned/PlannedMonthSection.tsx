import type { ScheduleInput } from '../../domain/plans/ScheduleInput';
import type { ScheduleItem } from '../../domain/plans/ScheduleItem';
import { PlannedHead } from './PlannedHead';
import type { PlannedView } from './PlannedView';
import { ScheduleList } from './ScheduleList';
import styles from './Planned.module.css';

type Props = { view: PlannedView; items: readonly ScheduleItem[]; input: ScheduleInput };

export function PlannedMonthSection({ view, items, input }: Props): React.JSX.Element {
  return (
    <section className={styles.monthSection}>
      <PlannedHead view={view} items={items} />
      <ScheduleList items={items} input={input} />
    </section>
  );
}
