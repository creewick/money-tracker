import { cardIdAt } from './cardIdAt';
import type { DragTracking } from './DragTracking';
import { liftTransform } from './liftTransform';

export function dragMover({ ghost, drag, onOver }: Omit<DragTracking, 'onDrop'>): EventListener {
  return (event) => {
    if (!(event instanceof PointerEvent)) return;
    const move = { dx: event.clientX - drag.grab.x, dy: event.clientY - drag.grab.y };
    ghost.style.setProperty('transform', liftTransform(move));
    const over = cardIdAt(event.clientX, event.clientY);
    if (over !== null && over !== drag.id) onOver(over);
  };
}
