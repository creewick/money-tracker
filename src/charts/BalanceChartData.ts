import type { DateSpan } from '../domain/analytics/DateSpan';
import type { BalanceMark } from '../domain/balance/BalanceMark';
import type { BalancePoint } from '../domain/balance/BalancePoint';

export type BalanceChartData = {
  points: readonly BalancePoint[];
  marks: readonly BalanceMark[];
  period: DateSpan;
  last: string;
  selected: string | null;
};
