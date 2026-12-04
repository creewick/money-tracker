import { calendarWeeks } from './calendarWeeks';

export type CalendarCell = { date: string; row: number; column: number };

export function calendarCells(month: string): CalendarCell[] {
  return calendarWeeks(month).flatMap((week, row) =>
    week.flatMap((date, column) => (date === null ? [] : [{ date, row, column }])),
  );
}
