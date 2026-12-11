import type { BucketMark } from '../domain/periods/BucketMark';

export type MonthLineChartData = {
  fact: readonly (number | null)[];
  forecast: readonly (number | null)[];
  marks: readonly (BucketMark | null)[];
  selected: number | null;
};
