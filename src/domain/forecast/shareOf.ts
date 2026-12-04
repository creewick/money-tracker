export function shareOf(sums: ReadonlyMap<string, number>): Map<string, number> {
  const positive = [...sums].filter(([, value]) => value > 0);
  const total = positive.reduce((sum, [, value]) => sum + value, 0);
  if (total <= 0) return new Map();
  return new Map(positive.map(([key, value]) => [key, value / total]));
}
