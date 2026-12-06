import type { PressFire } from '../../../ui/LongPress/PressFire';
import type { DragState } from './DragState';

export function dragStartOf(id: string, element: HTMLElement, press: PressFire): DragState {
  if (element.hasPointerCapture(press.pointerId)) element.releasePointerCapture(press.pointerId);
  const { left, top, width, height } = element.getBoundingClientRect();
  return { id, rect: { left, top, width, height }, grab: { x: press.x, y: press.y } };
}
