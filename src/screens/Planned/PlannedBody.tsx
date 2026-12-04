import { monthSchedule } from '../../domain/plans/monthSchedule';
import { LaterSection } from './LaterSection';
import { PlannedMonthSection } from './PlannedMonthSection';
import type { PlannedProps } from './PlannedProps';

export function PlannedBody({ input, view }: PlannedProps): React.JSX.Element {
  const month = monthSchedule(input, view.month);
  const items = view.day === null ? month : month.filter((item) => item.date === view.day);
  return (
    <>
      <PlannedMonthSection view={view} items={items} input={input} />
      <LaterSection input={input} />
    </>
  );
}
