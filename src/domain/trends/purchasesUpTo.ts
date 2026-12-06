import type { Purchase } from './Purchase';

export function purchasesUpTo(
  purchases: readonly Purchase[],
  month: string,
  day: number,
): Purchase[] {
  return purchases.filter((p) => p.month === month && p.day <= day);
}
