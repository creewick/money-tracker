import { datesBetween } from './datesBetween';
import { monthOf } from './monthOf';

export function monthDatesUpTo(month: string, lastDate: string): string[] {
  const end = monthOf(lastDate) === month ? lastDate : `${month}-31`;
  return datesBetween(`${month}-01`, end).filter((date) => monthOf(date) === month);
}
