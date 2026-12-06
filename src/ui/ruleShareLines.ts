import { LIST_ORDER } from '../domain/rule/LIST_ORDER';
import { RULE_NAMES } from '../domain/rule/RULE_NAMES';
import type { RuleBreakdown } from '../domain/rule/RuleBreakdown';
import { RULE_COLORS } from './RULE_COLORS';
import type { ShareLine } from './ShareLines/ShareLine';

export function ruleShareLines(rule: RuleBreakdown): ShareLine[] {
  return LIST_ORDER.map((kind) => ({
    key: kind,
    percent: Math.round(rule.percents[kind]),
    label: RULE_NAMES[kind].toLowerCase(),
    color: RULE_COLORS[kind].solid,
  }));
}
