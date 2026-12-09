import { TRENDS } from './TRENDS';

export function weekdaySubject(weekday: number): string {
  return `${TRENDS.weekdayPrefix}${String(weekday)}`;
}
