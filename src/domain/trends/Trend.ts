export type TrendKind = 'spending' | 'count' | 'check' | 'income' | 'savings' | 'weekday';

export type Trend = {
  kind: TrendKind;
  categoryId: string;
  month: string;
  cutDay: number;
  values: readonly number[];
  current: number;
  usual: number;
  change: number;
  steady: boolean;
  impact: number;
  counted?: readonly string[];
};
