import { deviations } from './deviations';
import type { Deviation } from './Deviation';
import type { RuleShares } from './RuleShares';

export function worstDeviation(percents: RuleShares): Deviation | null {
  const sorted = deviations(percents).sort((a, b) => b.distance - a.distance);
  return sorted[0] ?? null;
}
