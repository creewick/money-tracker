import type { DateSpan } from '../analytics/DateSpan';
import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import { weekdayIndex } from '../dates/weekdayIndex';
import { MONTHS_NOMINATIVE } from '../format/MONTHS_NOMINATIVE';
import { MONTHS_SHORT } from '../format/MONTHS_SHORT';
import type { BucketMark } from './BucketMark';
import type { ChartMode } from './ChartMode';

const WEEK_LETTERS = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'] as const;

type Mark = BucketMark | null;
type Marker = (bucket: DateSpan, previous: DateSpan | undefined) => Mark;

const MARKERS: Record<ChartMode, Marker> = {
  week: ({ from }) => ({ text: WEEK_LETTERS[weekdayIndex(from)] ?? '', centered: true }),
  month: ({ from }) =>
    weekdayIndex(from) === 0 ? { text: String(dateParts(from).day), centered: false } : null,
  quarter: monthStartMark,
  half: monthStartMark,
  year: ({ from }) => ({
    text: (MONTHS_NOMINATIVE[dateParts(from).month - 1] ?? '').charAt(0),
    centered: true,
  }),
};

export function bucketMarks(buckets: readonly DateSpan[], mode: ChartMode): Mark[] {
  return buckets.map((bucket, index) => MARKERS[mode](bucket, buckets[index - 1]));
}

function monthStartMark(bucket: DateSpan, previous: DateSpan | undefined): Mark {
  if (previous !== undefined && monthOf(previous.from) === monthOf(bucket.from)) return null;
  return { text: MONTHS_SHORT[dateParts(bucket.from).month - 1] ?? '', centered: false };
}
