type Entry = readonly [key: string, value: number];

export function sumBy<T>(items: readonly T[], entryOf: (item: T) => Entry): Map<string, number> {
  const sums = new Map<string, number>();
  for (const [key, value] of items.map(entryOf)) sums.set(key, (sums.get(key) ?? 0) + value);
  return sums;
}
