import type { IdMove } from './IdMove';

export function moveId(order: readonly string[], { from, to }: IdMove): string[] {
  if (!order.includes(from) || !order.includes(to)) return [...order];
  const rest = order.filter((id) => id !== from);
  rest.splice(order.indexOf(to), 0, from);
  return rest;
}
