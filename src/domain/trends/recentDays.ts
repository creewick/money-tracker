import { addDays } from '../dates/addDays';
import { TRENDS } from './TRENDS';

export function recentDays(lastDate: string): string[] {
  return Array.from({ length: TRENDS.weekdayDays }, (_, i) => addDays(lastDate, -(i + 1)));
}
