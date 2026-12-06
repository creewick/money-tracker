import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { SegmentOption } from '../../ui/Segmented/SegmentOption';

export const SPAN_OPTIONS: readonly SegmentOption<MonthSpan>[] = [
  { value: 'half', label: '6М' },
  { value: 'year', label: 'Г' },
];
