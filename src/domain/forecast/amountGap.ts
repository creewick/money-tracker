export function amountGap(expected: number, actual: number): number {
  return Math.abs(Math.abs(actual) - Math.abs(expected)) / Math.abs(expected);
}
