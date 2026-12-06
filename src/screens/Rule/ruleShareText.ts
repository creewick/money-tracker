import { RULE_NORMS } from '../../domain/rule/RULE_NORMS';
import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';

export function ruleShareText(kind: RuleKind, rule: RuleBreakdown): string {
  return `${String(Math.round(rule.percents[kind]))} / ${String(RULE_NORMS[kind])}%`;
}
