import { formatMoney } from '../format/formatMoney';
import { RULE_NAMES } from './RULE_NAMES';
import { RULE_NORMS } from './RULE_NORMS';
import type { RuleBreakdown } from './RuleBreakdown';
import type { RuleKind } from './RuleKind';

const PERCENT = 100;

export function byNormSum(rule: RuleBreakdown, kind: RuleKind, more: boolean): string {
  const norm = (rule.base * RULE_NORMS[kind]) / PERCENT;
  const gap = formatMoney(Math.abs(rule.amounts[kind] - norm));
  return `${RULE_NAMES[kind]} на ${gap} ${more ? 'больше' : 'меньше'} нормы`;
}
