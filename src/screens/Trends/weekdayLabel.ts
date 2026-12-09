import type { Trend } from '../../domain/trends/Trend';
import { weekdayOfSubject } from '../../domain/trends/weekdayOfSubject';
import { WEEKDAY_SHORT } from './WEEKDAY_TEXTS';

export function weekdayLabel({ categoryId, cutDay }: Trend, genitiveMonth: string): string {
  const name = WEEKDAY_SHORT[weekdayOfSubject(categoryId) ?? 0] ?? '';
  return `${name}, ${String(cutDay)}${genitiveMonth}`;
}
