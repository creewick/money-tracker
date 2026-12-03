import { addDays } from './addDays';
import { monthOf } from './monthOf';

const INTO_NEXT_MONTH = 32;

export function lastDayOfMonth(month: string): string {
  return addDays(`${monthOf(addDays(`${month}-01`, INTO_NEXT_MONTH))}-01`, -1);
}
