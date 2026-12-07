export function sortByIds<T extends { id: string }>(
  items: readonly T[],
  order: readonly string[],
): T[] {
  const places = new Map(order.map((id, index) => [id, index]));
  const place = (item: T): number => places.get(item.id) ?? order.length;
  return [...items].sort((a, b) => place(a) - place(b));
}
