import { calendarWeeks } from '../../domain/plans/calendarWeeks';
import { monthSchedule } from '../../domain/plans/monthSchedule';
import { scheduleDays } from '../../domain/plans/scheduleDays';
import { CalendarDay } from './CalendarDay';
import type { PlannedProps } from './PlannedProps';
import { WeekdayHeaders } from './WeekdayHeaders';
import styles from './Planned.module.css';

type Props = PlannedProps & { month: string };

export function CalendarMonth(props: Props): React.JSX.Element {
  const flows = scheduleDays(monthSchedule(props.input, props.month));
  const cells = calendarWeeks(props.month).flat();
  const days = cells.map((date, i) => {
    const key = date ?? `gap${String(i)}`;
    return <CalendarDay key={key} {...props} date={date} flow={flows.get(date ?? '')} />;
  });
  return <div className={styles.calendar}>{[<WeekdayHeaders key="head" />, ...days]}</div>;
}
