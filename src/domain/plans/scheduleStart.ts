import { addDays } from '../dates/addDays';

export function scheduleStart(last: string, today: string): string {
  const next = addDays(last, 1);
  return next > today ? next : today;
}
