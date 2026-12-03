import type { ChartMode } from '../../domain/periods/ChartMode';
import type { SegmentOption } from '../../ui/Segmented/SegmentOption';

export const MODE_OPTIONS: readonly SegmentOption<ChartMode>[] = [
  { value: 'week', label: 'Н' },
  { value: 'month', label: 'М' },
  { value: 'quarter', label: '3М' },
  { value: 'half', label: '6М' },
  { value: 'year', label: 'Г' },
];
