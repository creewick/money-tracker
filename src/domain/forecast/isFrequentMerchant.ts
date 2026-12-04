import { monthOf } from '../dates/monthOf';
import { FORECAST } from './FORECAST';
import type { ForecastOperation } from './ForecastOperation';
import { median } from './median';

export function isFrequentMerchant(
  ops: readonly ForecastOperation[],
  full: readonly string[],
): boolean {
  const counts = full.map((month) => ops.filter((o) => monthOf(o.date) === month).length);
  return median(counts) > FORECAST.maxMonthlyOperations;
}
