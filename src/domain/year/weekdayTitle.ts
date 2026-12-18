import { WEEKDAYS_FULL } from '../format/WEEKDAYS_FULL';

export function weekdayTitle(index: number): string {
  const name = WEEKDAYS_FULL[index] ?? '';
  return name.charAt(0).toUpperCase() + name.slice(1);
}
