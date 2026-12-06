import { RING_ORDER } from '../domain/rule/RING_ORDER';
import type { RuleShares } from '../domain/rule/RuleShares';
import type { RingPart } from './RingPart';
import { ringPartOf } from './ringPartOf';

export function ruleRingParts(percents: RuleShares): RingPart[] {
  return RING_ORDER.map((kind, index) => ringPartOf(kind, index, percents[kind]));
}
