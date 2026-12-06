const LIFT_SCALE = 1.04;

export function liftTransform({ dx, dy }: { dx: number; dy: number }): string {
  return `translate(${String(dx)}px, ${String(dy)}px) scale(${String(LIFT_SCALE)})`;
}
