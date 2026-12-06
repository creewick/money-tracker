import { RING_ORDER } from '../domain/rule/RING_ORDER';
import { RULE_NORMS } from '../domain/rule/RULE_NORMS';
import { RULE_RINGS } from './RULE_RINGS';
import { ringSpan } from './ringSpan';

const HALF_TURN = 180;
const START = (RULE_RINGS.startDegrees * Math.PI) / HALF_TURN;

export function ringStart(index: number): number {
  return RING_ORDER.slice(0, index).reduce((sum, k) => sum + ringSpan(RULE_NORMS[k]), START);
}
