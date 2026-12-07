import { moveCardTo } from '../../../domain/summaryLayout/moveCardTo';
import { updateSummaryLayout } from '../../../state/updateSummaryLayout';
import type { Drag } from '../../../ui/Reorder/Drag';
import { useDrag } from '../../../ui/Reorder/useDrag';

export function useCardDrag(ids: readonly string[]): Drag {
  return useDrag((move) => {
    updateSummaryLayout((layout) => moveCardTo(layout, ids, move));
  });
}
