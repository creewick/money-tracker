import { dateParts } from '../dates/dateParts';
import { MONTHS_NOMINATIVE } from '../format/MONTHS_NOMINATIVE';
import { MONTHS_SHORT } from '../format/MONTHS_SHORT';
import type { BucketMark } from '../periods/BucketMark';
import type { MonthSpan } from './MonthSpan';

export function monthMarks(months: readonly string[], span: MonthSpan): BucketMark[] {
  return months.map((month) => {
    const index = dateParts(`${month}-01`).month - 1;
    const text = span === 'half' ? MONTHS_SHORT[index] : MONTHS_NOMINATIVE[index]?.charAt(0);
    return { text: text ?? '', centered: true };
  });
}
