import { TRENDS } from './TRENDS';

export function weekdayOfSubject(subject: string): number | null {
  if (!subject.startsWith(TRENDS.weekdayPrefix)) return null;
  const weekday = Number(subject.slice(TRENDS.weekdayPrefix.length));
  return Number.isInteger(weekday) ? weekday : null;
}
