import { weekdayIndex } from '../dates/weekdayIndex';
import { FORECAST } from './FORECAST';

const DAYS_IN_WEEK = 7;

type Weights = ReadonlyMap<string, number>;
type Spend = ReadonlyMap<string, number>;

export function weekdayProfile(weights: Weights, spend: Spend): number[] {
  const sums = Array.from({ length: DAYS_IN_WEEK }, () => 0);
  const counts = Array.from({ length: DAYS_IN_WEEK }, () => 0);
  for (const [day, weight] of weights) {
    sums[weekdayIndex(day)] = (sums[weekdayIndex(day)] ?? 0) + (spend.get(day) ?? 0) * weight;
    counts[weekdayIndex(day)] = (counts[weekdayIndex(day)] ?? 0) + weight;
  }
  return smoothed(sums, counts);
}

function smoothed(sums: readonly number[], counts: readonly number[]): number[] {
  const weight = counts.reduce((a, b) => a + b, 0);
  const mean = weight > 0 ? sums.reduce((a, b) => a + b, 0) / weight : 0;
  const pulled = sums.map((sum, i) =>
    Math.max(0, (sum + mean * FORECAST.weekdayPrior) / ((counts[i] ?? 0) + FORECAST.weekdayPrior)),
  );
  const average = pulled.reduce((a, b) => a + b, 0) / DAYS_IN_WEEK;
  return average > 0 ? pulled.map((value) => (value * mean) / average) : pulled;
}
