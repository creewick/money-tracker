import type { BucketMark } from '../domain/periods/BucketMark';
import type { MonthBar } from '../domain/monthly/MonthBar';

export type MonthBarChartData = {
  bars: readonly (MonthBar | null)[];
  marks: readonly (BucketMark | null)[];
  color: string;
  selected: number | null;
};
