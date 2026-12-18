import { formatMonthName } from '../format/formatMonthName';
import { yearOf } from '../dates/yearOf';
import type { Period } from './Period';

export function periodLabel({ kind, id }: Period): string {
  return kind === 'year' ? `Весь ${id}` : `${formatMonthName(id)} ${yearOf(id)}`;
}
