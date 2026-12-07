import type { DragState } from './DragState';

export type Drag = {
  drag: DragState | null;
  start: (drag: DragState) => void;
  over: (id: string) => void;
  drop: () => void;
};
