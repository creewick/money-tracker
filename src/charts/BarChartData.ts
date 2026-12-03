import type { BucketMark } from '../domain/periods/BucketMark';

export type BarChartData = {
  values: readonly number[];
  marks: readonly (BucketMark | null)[];
  wideBars: boolean;
  selected: number | null;
};
