import { roundToTenth } from './roundToTenth';

export function monthsCovered(saved: number, monthlySpending: number): number | null {
  if (monthlySpending <= 0) return null;
  return roundToTenth(saved / monthlySpending);
}
