import type { Payday } from './Payday';
import { PAYDAY_RULES } from './PAYDAY_RULES';

export function paydayRingShare({ days, cycle }: Payday): number {
  return Math.max(PAYDAY_RULES.minRingShare, Math.min(1, days / cycle));
}
