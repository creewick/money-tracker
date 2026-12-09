import { dateParts } from '../../domain/dates/dateParts';
import { MONTHS_NOMINATIVE } from '../../domain/format/MONTHS_NOMINATIVE';

export function monthLabel(month: string): string {
  return MONTHS_NOMINATIVE[dateParts(`${month}-01`).month - 1] ?? '';
}
