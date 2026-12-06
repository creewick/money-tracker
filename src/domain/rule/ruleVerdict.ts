import { byNormSum } from './byNormSum';
import { deviationVerdict } from './deviationVerdict';
import type { RuleBreakdown } from './RuleBreakdown';
import { RULE_TOLERANCE, SAVINGS_PRAISE_PERCENT } from './RULE_TOLERANCE';
import type { VerdictText } from './VerdictText';
import { worstDeviation } from './worstDeviation';

const NO_DATA = { title: 'Нет данных', sub: 'За этот месяц нет операций', sumOnly: false };
const IN_RULE = { title: 'Всё по правилу', sub: 'Траты и накопления в пределах нормы' };

export function ruleVerdict(rule: RuleBreakdown): VerdictText {
  if (rule.base === 0) return NO_DATA;
  const worst = worstDeviation(rule.percents);
  if (worst !== null && worst.distance > RULE_TOLERANCE) return deviationVerdict(rule, worst);
  if (rule.percents.save < SAVINGS_PRAISE_PERCENT) return { ...IN_RULE, sumOnly: false };
  return { title: 'Много сбережений', sub: byNormSum(rule, 'save', true), sumOnly: true };
}
