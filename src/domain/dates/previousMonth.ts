import { addDays } from './addDays';
import { monthOf } from './monthOf';

export function previousMonth(month: string): string {
  return monthOf(addDays(`${month}-01`, -1));
}
