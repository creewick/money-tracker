import type { PressShape } from './PressShape';

export function approachShape(from: PressShape, to: PressShape, share: number): PressShape {
  const step = (a: number, b: number): number => a + (b - a) * share;
  const [sx, sy, tx, ty] = from;
  return [step(sx, to[0]), step(sy, to[1]), step(tx, to[2]), step(ty, to[3])];
}
