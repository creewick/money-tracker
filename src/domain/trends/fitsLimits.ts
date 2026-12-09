import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

export function fitsLimits(picked: readonly Trend[], trend: Trend): boolean {
  const sameKind = picked.filter((p) => p.kind === trend.kind).length;
  const limit = trend.kind === 'spending' ? TRENDS.maxSpending : TRENDS.maxPerKind;
  const secondSteady = trend.steady && picked.some((p) => p.steady);
  return sameKind < limit && !secondSteady;
}
