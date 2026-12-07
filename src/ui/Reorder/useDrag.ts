import { useState } from 'react';
import type { IdMove } from '../../domain/ordering/IdMove';
import type { Drag } from './Drag';
import type { DragState } from './DragState';

export function useDrag(move: (move: IdMove) => void): Drag {
  const [drag, setDrag] = useState<DragState | null>(null);
  const over = (to: string): void => {
    if (drag !== null) move({ from: drag.id, to });
  };
  const drop = (): void => {
    setDrag(null);
  };
  return { drag, start: setDrag, over, drop };
}
