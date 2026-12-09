export function debtShare(amount: number, scale: number): number {
  return scale === 0 ? 0 : Math.min(1, amount / scale);
}
