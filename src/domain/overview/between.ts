export function between<Item extends { date: string }>(
  items: readonly Item[],
  from: string,
  to: string,
): Item[] {
  return items.filter((item) => item.date >= from && item.date <= to);
}
