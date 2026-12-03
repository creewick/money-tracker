export function resist(distance: number, strength: number): number {
  return (distance * strength) / (Math.abs(distance) + strength);
}
