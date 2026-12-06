export function passedAngle(previous: number, current: number, mark: number): boolean {
  return (previous - mark) * (current - mark) <= 0;
}
