import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';

export function ruleAmounts(rule: RuleBreakdown): number[] {
  const rows = [...rule.needRows, ...rule.wantRows].map((row) => row.amount);
  return [...rows, rule.amounts.need, rule.amounts.want, rule.put, rule.took];
}
