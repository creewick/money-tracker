import { dateParts } from '../../domain/dates/dateParts';
import type { DayFlow } from '../../domain/plans/scheduleDays';
import { dayState } from './dayState';
import { pickDay } from './pickDay';
import type { PlannedProps } from './PlannedProps';
import styles from './Planned.module.css';

type Props = PlannedProps & { date: string | null; flow: DayFlow | undefined };

export function CalendarDay({ date, flow, input, view, onView }: Props): React.JSX.Element {
  if (date === null) return <span />;
  const onClick = pickDay({ view, onView, date });
  const state = dayState({ input, view, date, flow });
  return (
    <button type="button" className={styles.day} onClick={onClick} {...state}>
      {dateParts(date).day}
    </button>
  );
}
