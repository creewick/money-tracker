import { RULE_RINGS } from './RULE_RINGS';
import { ringSectorPath } from './ringSectorPath';
import type { ShapePath } from './ShapePath';

const HALF = 2;
const CORNER_ROOM = 0.3;

export function ringShape(from: number, span: number, outer: number): ShapePath {
  const thick = (outer - RULE_RINGS.inner) / HALF - CORNER_ROOM;
  const corner = Math.max(RULE_RINGS.minCorner, Math.min(RULE_RINGS.corner, thick));
  const sector = { from, to: from + span, inner: RULE_RINGS.inner, outer, corner };
  return { d: ringSectorPath(sector), width: HALF * corner };
}
