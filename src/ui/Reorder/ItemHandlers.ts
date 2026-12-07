import type { DragState } from './DragState';

export type ItemHandlers = { onEdit: () => void; onDragStart: (drag: DragState) => void };
