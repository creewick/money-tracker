import { arrangeIds } from './arrangeIds';
import type { CardMove } from './CardMove';
import type { SummaryLayout } from './SummaryLayout';

function withMoved(order: readonly string[], { from, to }: CardMove): string[] {
  const rest = order.filter((id) => id !== from);
  rest.splice(order.indexOf(to), 0, from);
  return rest;
}

export function moveCardTo(
  layout: SummaryLayout,
  ids: readonly string[],
  move: CardMove,
): SummaryLayout {
  const order = arrangeIds(ids, layout);
  if (!order.includes(move.from) || !order.includes(move.to)) return layout;
  return { ...layout, order: withMoved(order, move) };
}
