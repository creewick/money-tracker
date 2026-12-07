import type { DragState } from './DragState';

export type DragTracking = {
  ghost: HTMLElement;
  drag: DragState;
  onOver: (id: string) => void;
  onDrop: () => void;
};
