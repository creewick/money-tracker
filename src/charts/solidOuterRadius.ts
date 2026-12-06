import { RULE_RINGS } from './RULE_RINGS';

export function solidOuterRadius(ratio: number): number {
  const filled = Math.min(1, ratio);
  const over = ratio > 1 ? 1 - Math.exp(-(ratio - 1) * RULE_RINGS.spillGrowth) : 0;
  const body = Math.max(RULE_RINGS.minSolid, (RULE_RINGS.outer - RULE_RINGS.inner) * filled);
  return RULE_RINGS.inner + body + RULE_RINGS.spill * over;
}
