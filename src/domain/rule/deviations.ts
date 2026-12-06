import { RULE_NORMS } from './RULE_NORMS';
import type { Deviation } from './Deviation';
import type { RuleShares } from './RuleShares';

export function deviations({ need, want, save }: RuleShares): Deviation[] {
  return [
    { kind: 'need', title: 'Много на нужды', distance: need - RULE_NORMS.need, more: true },
    { kind: 'want', title: 'Много на желания', distance: want - RULE_NORMS.want, more: true },
    { kind: 'save', title: 'Мало сбережений', distance: RULE_NORMS.save - save, more: false },
  ];
}
