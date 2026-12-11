import { bindScreen } from '../../../app/bindScreen';
import { RuleRings } from '../../../charts/RuleRings';
import { ruleVerdict } from '../../../domain/rule/ruleVerdict';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { ruleShareLines } from '../../../ui/ruleShareLines';
import { ShareLines } from '../../../ui/ShareLines/ShareLines';
import { ruleHue } from './ruleHue';
import { ruleOf } from './ruleOf';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: '50/30/20' } as const;

export function ruleCard(input: SummaryInput): GlassCardProps {
  const rule = ruleOf(input);
  const parts = {
    hue: ruleHue(rule.percents),
    children: <ShareLines lines={ruleShareLines(rule)} />,
    foot: ruleVerdict(rule).sub,
  };
  const art = <RuleRings percents={rule.percents} />;
  return { ...LOOK, ...parts, art, onOpen: bindScreen(input.open, { name: 'rule' }) };
}
