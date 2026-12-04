type Spread = { shares: ReadonlyMap<string, number>; total: number; fallback: string };

export function spreadByShares(
  totals: Map<string, number>,
  { shares, total, fallback }: Spread,
): void {
  if (total <= 0) return;
  const parts = shares.size > 0 ? [...shares] : [[fallback, 1] as const];
  for (const [id, share] of parts) totals.set(id, (totals.get(id) ?? 0) + total * share);
}
