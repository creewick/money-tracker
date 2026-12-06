import { normGap } from './normGap';
import { RULE_NAMES } from './RULE_NAMES';
import type { RuleBreakdown } from './RuleBreakdown';
import { RULE_TOLERANCE } from './RULE_TOLERANCE';
import { ruleVerdict } from './ruleVerdict';
import type { RuleKind } from './RuleKind';
import { worstDeviation } from './worstDeviation';

type Headline = { title: string; subtitle: string };
type Side = { kind: RuleKind; more: boolean };

export function ruleHeadline(rule: RuleBreakdown): Headline {
  const verdict = ruleVerdict(rule);
  if (!verdict.sumOnly) return { title: verdict.title, subtitle: verdict.sub };
  const { kind, more } = normSide(rule);
  const title = `${RULE_NAMES[kind]} ${more ? 'больше' : 'меньше'} нормы`;
  return { title, subtitle: `на ${normGap(rule, kind)}` };
}

function normSide(rule: RuleBreakdown): Side {
  const worst = worstDeviation(rule.percents);
  return worst !== null && worst.distance > RULE_TOLERANCE ? worst : { kind: 'save', more: true };
}
