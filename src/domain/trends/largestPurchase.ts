import type { Purchase } from './Purchase';

export function largestPurchase(list: readonly Purchase[]): Purchase | null {
  return list.reduce<Purchase | null>(
    (best, p) => (p.amount > (best?.amount ?? 0) ? p : best),
    null,
  );
}
