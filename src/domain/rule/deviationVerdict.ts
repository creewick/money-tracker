import { byNormSum } from './byNormSum';
import type { Deviation } from './Deviation';
import type { RuleBreakdown } from './RuleBreakdown';
import type { VerdictText } from './VerdictText';

const DRAWN = 'С депозита снято больше, чем отложено';

export function deviationVerdict(rule: RuleBreakdown, worst: Deviation): VerdictText {
  const { kind, title, more } = worst;
  if (kind === 'save' && rule.took > rule.put) return { title, sub: DRAWN, sumOnly: false };
  return { title, sub: byNormSum(rule, kind, more), sumOnly: true };
}
