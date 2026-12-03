import { addDays } from '../dates/addDays';
import { monthOf } from '../dates/monthOf';
import { weekdayIndex } from '../dates/weekdayIndex';
import type { ChartMode } from './ChartMode';
import { MONTHS_IN_MODE } from './MONTHS_IN_MODE';

export function periodStart(date: string, mode: ChartMode): string {
  if (mode === 'week') return addDays(date, -weekdayIndex(date));
  const [year = '0', month = '1'] = monthOf(date).split('-');
  const span = MONTHS_IN_MODE[mode];
  const first = Math.floor((Number(month) - 1) / span) * span + 1;
  return `${year}-${String(first).padStart(2, '0')}-01`;
}
