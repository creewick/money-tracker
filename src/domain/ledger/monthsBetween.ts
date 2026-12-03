import { datesBetween } from '../dates/datesBetween';
import { monthOf } from '../dates/monthOf';

export function monthsBetween(from: string, to: string): string[] {
  return [...new Set(datesBetween(from, to).map(monthOf))];
}
