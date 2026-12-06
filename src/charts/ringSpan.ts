const WHOLE = 100;

export function ringSpan(norm: number): number {
  return (norm / WHOLE) * 2 * Math.PI;
}
