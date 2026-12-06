import type { ArcSpan } from './ArcSpan';
import { RULE_RINGS } from './RULE_RINGS';
import type { RingSector } from './RingSector';

const HALF = 2;

export function trimmedArc({ from, to, corner }: RingSector, radius: number): ArcSpan {
  const trim = Math.asin(Math.min(1, (RULE_RINGS.gap / HALF + corner) / radius));
  return { from: from + trim, to: to - trim };
}
