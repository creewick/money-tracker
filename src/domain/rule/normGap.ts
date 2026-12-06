import { formatMoney } from '../format/formatMoney';
import { RULE_NORMS } from './RULE_NORMS';
import type { RuleBreakdown } from './RuleBreakdown';
import type { RuleKind } from './RuleKind';

const PERCENT = 100;

export function normGap(rule: RuleBreakdown, kind: RuleKind): string {
  const norm = (rule.base * RULE_NORMS[kind]) / PERCENT;
  return formatMoney(Math.abs(rule.amounts[kind] - norm));
}
