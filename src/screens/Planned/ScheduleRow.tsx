import { scheduleItemNote } from '../../domain/plans/scheduleItemNote';
import type { ScheduleInput } from '../../domain/plans/ScheduleInput';
import type { ScheduleItem } from '../../domain/plans/ScheduleItem';
import { PlannedRow } from './PlannedRow';
import { useOpenScheduleItem } from './useOpenScheduleItem';

type Props = { item: ScheduleItem; input: ScheduleInput };

export function ScheduleRow({ item, input }: Props): React.JSX.Element {
  const name = item.source === 'plan' ? item.plan.name : item.name;
  const approximate = item.source === 'history' ? item.varies : item.plan.averaged;
  const row = { name, note: scheduleItemNote(item, input), amount: item.amount, approximate };
  const onClick = useOpenScheduleItem(item, input.last);
  return <PlannedRow {...row} categoryId={item.categoryId} onClick={onClick} />;
}
