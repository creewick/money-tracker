import { formatMonthName } from '../format/formatMonthName';
import { yearOf } from '../dates/yearOf';
import type { Period } from './Period';

export function periodLabel({ kind, id }: Period, currentYear: string): string {
  if (kind === 'year') return `Итоги ${id}`;
  const year = yearOf(id);
  return year === currentYear ? formatMonthName(id) : `${formatMonthName(id)} ${year}`;
}
