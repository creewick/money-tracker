import type { SegmentOption } from './SegmentOption';

export type SegmentedProps<T extends string> = {
  label: string;
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  compact?: boolean;
};
