import { RING_ORDER } from '../domain/rule/RING_ORDER';
import { RULE_NORMS } from '../domain/rule/RULE_NORMS';
import type { RuleKind } from '../domain/rule/RuleKind';
import { MIN_VISIBLE_RATIO } from './MIN_VISIBLE_RATIO';
import { RULE_RINGS } from './RULE_RINGS';
import type { RingPart } from './RingPart';
import { ringShape } from './ringShape';
import { ringSpan } from './ringSpan';
import { ringStart } from './ringStart';
import { solidOuterRadius } from './solidOuterRadius';

export function ringPartOf(kind: RuleKind, index: number, percent: number): RingPart {
  const [from, span] = [ringStart(index), ringSpan(RULE_NORMS[kind])];
  const ratio = percent / RULE_NORMS[kind];
  const pale = ringShape(from, span, RULE_RINGS.outer);
  const solid = ratio > MIN_VISIBLE_RATIO ? ringShape(from, span, solidOuterRadius(ratio)) : null;
  return { kind, order: RING_ORDER.length - 1 - index, pale, solid };
}
