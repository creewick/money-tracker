import type { MonthTotals } from '../../../domain/summary/MonthTotals';

const FULL_SCALE_SHARE = 0.5;

export function gaugeShare({ income, expenses }: MonthTotals): number {
  const net = income - expenses;
  if (income <= 0) return Math.sign(net);
  return net / income / FULL_SCALE_SHARE;
}
