import type { ReactNode } from 'react';
import { calendarWeeks } from '../../../domain/plans/calendarWeeks';
import { MINI_CALENDAR } from './MINI_CALENDAR';
import styles from './PlannedCard.module.css';

type Props = { month: string; children: ReactNode };

export function MiniCalendarSvg({ month, children }: Props): React.JSX.Element {
  const viewBox = MINI_CALENDAR.viewBox(calendarWeeks(month).length);
  const svg = { className: styles.calendar, viewBox, 'aria-hidden': true } as const;
  return <svg {...svg}>{children}</svg>;
}
