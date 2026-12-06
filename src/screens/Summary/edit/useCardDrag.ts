import { useState } from 'react';
import { moveCardTo } from '../../../domain/summaryLayout/moveCardTo';
import { updateSummaryLayout } from '../../../state/updateSummaryLayout';
import type { DragState } from './DragState';

export type CardDrag = {
  drag: DragState | null;
  start: (drag: DragState) => void;
  over: (id: string) => void;
  drop: () => void;
};

function mover(ids: readonly string[], drag: DragState | null): (to: string) => void {
  return (to) => {
    if (drag === null) return;
    updateSummaryLayout((layout) => moveCardTo(layout, ids, { from: drag.id, to }));
  };
}

export function useCardDrag(ids: readonly string[]): CardDrag {
  const [drag, setDrag] = useState<DragState | null>(null);
  const drop = (): void => {
    setDrag(null);
  };
  return { drag, start: setDrag, over: mover(ids, drag), drop };
}
