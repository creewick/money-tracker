import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { yearOf } from '../dates/yearOf';
import { formatDayMonth } from '../format/formatDayMonth';
import { formatMonthName } from '../format/formatMonthName';
import type { PeriodSearchChip } from './PeriodSearchChip';

export function periodChip(date: string, wholeMonth: boolean): PeriodSearchChip {
  if (wholeMonth) return monthChip(monthOf(date));
  return {
    kind: 'period',
    id: date,
    label: `${formatDayMonth(date)} ${yearOf(date)}`,
    from: date,
    to: date,
  };
}

function monthChip(month: string): PeriodSearchChip {
  const label = `${formatMonthName(month)} ${yearOf(month)}`;
  return { kind: 'period', id: month, label, from: `${month}-01`, to: lastDayOfMonth(month) };
}
