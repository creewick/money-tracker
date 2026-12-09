import { dateParts } from '../../domain/dates/dateParts';
import { MONTHS_GENITIVE } from '../../domain/format/MONTHS_GENITIVE';
import { NBSP } from '../../domain/format/NBSP';
import type { Trend } from '../../domain/trends/Trend';
import { weekdayOfSubject } from '../../domain/trends/weekdayOfSubject';
import { WEEKDAY_SHORT } from './WEEKDAY_TEXTS';

export function weekdayLabel({ categoryId, cutDay, month }: Trend): string {
  const name = WEEKDAY_SHORT[weekdayOfSubject(categoryId) ?? 0] ?? '';
  const genitive = MONTHS_GENITIVE[dateParts(`${month}-01`).month - 1] ?? '';
  return `${name}, ${String(cutDay)}${NBSP}${genitive}`;
}
