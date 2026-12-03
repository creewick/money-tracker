import { addDays } from '../dates/addDays';
import { addMonths } from '../dates/addMonths';
import { monthOf } from '../dates/monthOf';
import type { ChartMode } from './ChartMode';
import { MONTHS_IN_MODE } from './MONTHS_IN_MODE';

const LAST_WEEKDAY = 6;

export function periodEnd(start: string, mode: ChartMode): string {
  if (mode === 'week') return addDays(start, LAST_WEEKDAY);
  return addDays(`${addMonths(monthOf(start), MONTHS_IN_MODE[mode])}-01`, -1);
}
