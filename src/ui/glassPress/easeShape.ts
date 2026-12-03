import { GLASS_PRESS } from './GLASS_PRESS';
import type { PressShape } from './PressShape';

const ease = (from: number, to: number): number => from + (to - from) * GLASS_PRESS.easing;

export function easeShape([sx, sy, tx, ty]: PressShape, target: PressShape): PressShape {
  return [ease(sx, target[0]), ease(sy, target[1]), ease(tx, target[2]), ease(ty, target[3])];
}
