import { addDays } from './addDays';

const DAYS_IN_WEEK = 7;
const SUNDAY = 7;

export function weekDates(today: string): string[] {
  const weekday = new Date(`${today}T00:00:00Z`).getUTCDay() || SUNDAY;
  const monday = addDays(today, 1 - weekday);
  return Array.from({ length: DAYS_IN_WEEK }, (_, index) => addDays(monday, index));
}
