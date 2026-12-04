import { calendarCells } from '../../../domain/plans/calendarCells';
import { monthSchedule } from '../../../domain/plans/monthSchedule';
import { scheduleDays } from '../../../domain/plans/scheduleDays';
import { MiniCalendarDay } from './MiniCalendarDay';
import { MiniCalendarSvg } from './MiniCalendarSvg';
import type { PlannedCardProps } from './PlannedCardProps';

export function MiniCalendar({ input, month }: PlannedCardProps): React.JSX.Element {
  const flows = scheduleDays(monthSchedule(input, month));
  const { today } = input;
  const rects = calendarCells(month).map((c, index) => (
    <MiniCalendarDay key={c.date} {...c} index={index} today={today} flow={flows.get(c.date)} />
  ));
  return <MiniCalendarSvg month={month}>{rects}</MiniCalendarSvg>;
}
