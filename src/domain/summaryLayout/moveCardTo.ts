import { moveId } from '../ordering/moveId';
import { arrangeIds } from './arrangeIds';
import type { CardMove } from './CardMove';
import type { SummaryLayout } from './SummaryLayout';

export function moveCardTo(
  layout: SummaryLayout,
  ids: readonly string[],
  move: CardMove,
): SummaryLayout {
  const order = arrangeIds(ids, layout);
  if (!order.includes(move.from) || !order.includes(move.to)) return layout;
  return { ...layout, order: moveId(order, move) };
}
