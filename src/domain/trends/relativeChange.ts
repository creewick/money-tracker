export function relativeChange(current: number, usual: number): number {
  return usual === 0 ? 1 : current / usual - 1;
}
