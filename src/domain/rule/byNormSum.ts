import { normGap } from './normGap';
import { RULE_NAMES } from './RULE_NAMES';
import type { RuleBreakdown } from './RuleBreakdown';
import type { RuleKind } from './RuleKind';

export function byNormSum(rule: RuleBreakdown, kind: RuleKind, more: boolean): string {
  return `${RULE_NAMES[kind]} на ${normGap(rule, kind)} ${more ? 'больше' : 'меньше'} нормы`;
}
