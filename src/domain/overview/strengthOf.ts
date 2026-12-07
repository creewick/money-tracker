import { OVERVIEW_RULES } from './OVERVIEW_RULES';

export function strengthOf(value: number, threshold: number): number {
  const { strengthSlope, maxStrength } = OVERVIEW_RULES;
  const raw = 1 + (value / threshold - 1) * strengthSlope;
  return Math.min(maxStrength, Math.max(1, raw));
}
