const TENTHS = 10;

export function roundToTenth(value: number): number {
  return Math.round(value * TENTHS) / TENTHS;
}
