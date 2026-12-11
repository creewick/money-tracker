const PERCENT = 100;

export function foodShareText(amount: number, base: number): string {
  return `${String(base > 0 ? Math.round((amount / base) * PERCENT) : 0)}%`;
}
