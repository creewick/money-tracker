export type DragState = {
  id: string;
  rect: { left: number; top: number; width: number; height: number };
  grab: { x: number; y: number };
};
