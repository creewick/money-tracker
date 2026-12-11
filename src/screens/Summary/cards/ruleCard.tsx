import { bindScreen } from '../../../app/bindScreen';
import { RuleRings } from '../../../charts/RuleRings';
import { LIST_ORDER } from '../../../domain/rule/LIST_ORDER';
import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import { ruleVerdict } from '../../../domain/rule/ruleVerdict';
import type { CardVariant } from '../../../ui/GlassCard/CardVariant';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { ruleShareLines } from '../../../ui/ruleShareLines';
import { ShareLines } from '../../../ui/ShareLines/ShareLines';
import { ruleHue } from './ruleHue';
import { ruleOf } from './ruleOf';
import { RuleRows } from './RuleRows';
import { RulePercents } from './RulePercents';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: '50/30/20' } as const;

function smallOf(rule: RuleBreakdown): CardVariant {
  return { children: <RulePercents rule={rule} /> };
}

function largeOf(rule: RuleBreakdown): CardVariant {
  const children = <RuleRows rule={rule} kinds={LIST_ORDER} />;
  return { children, foot: ruleVerdict(rule).sub, side: true };
}

function ruleParts(rule: RuleBreakdown): GlassCardProps {
  return {
    hue: ruleHue(rule.percents),
    children: <ShareLines lines={ruleShareLines(rule)} />,
    art: <RuleRings percents={rule.percents} />,
    foot: ruleVerdict(rule).sub,
    small: smallOf(rule),
    large: largeOf(rule),
  };
}

export function ruleCard(input: SummaryInput): GlassCardProps {
  const onOpen = bindScreen(input.open, { name: 'rule' });
  return { ...LOOK, ...ruleParts(ruleOf(input)), onOpen };
}
