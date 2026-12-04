import type { ScheduleInput } from '../../domain/plans/ScheduleInput';
import type { ScheduleItem } from '../../domain/plans/ScheduleItem';
import { ScheduleRow } from './ScheduleRow';
import styles from './Planned.module.css';

type Props = { items: readonly ScheduleItem[]; input: ScheduleInput };

export function ScheduleList({ items, input }: Props): React.JSX.Element | null {
  if (items.length === 0) return null;
  return (
    <div className={styles.group}>
      {items.map((item) => (
        <ScheduleRow key={rowKey(item)} item={item} input={input} />
      ))}
    </div>
  );
}

function rowKey(item: ScheduleItem): string {
  return `${item.source === 'plan' ? item.plan.id : item.merchantKey}|${item.date}`;
}
