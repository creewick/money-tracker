import type { MonthTotals } from './MonthTotals';

const PERCENT = 100;

export function keptPercent({ income, expenses }: MonthTotals): number | null {
  if (income <= 0) return null;
  return Math.round(((income - expenses) / income) * PERCENT);
}
