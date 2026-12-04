import { addMonths } from '../dates/addMonths';
import { monthOf } from '../dates/monthOf';

const MONTHS_BACK = 3;
const MONTHS_AHEAD = 6;

export function plannedMonths(today: string): string[] {
  const count = MONTHS_BACK + MONTHS_AHEAD + 1;
  return Array.from({ length: count }, (_, i) => addMonths(monthOf(today), i - MONTHS_BACK));
}
