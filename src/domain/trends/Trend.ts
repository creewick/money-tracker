export type TrendKind = 'spending' | 'count' | 'check';

export type Trend = {
  kind: TrendKind;
  categoryId: string;
  month: string;
  values: readonly number[];
  current: number;
  usual: number;
  change: number;
  steady: boolean;
};
