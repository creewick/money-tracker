import type { DragTracking } from './DragTracking';
import { dragMover } from './dragMover';
import { listenAll } from './listenAll';

const NOT_PASSIVE = { passive: false };

function keepStill(event: Event): void {
  event.preventDefault();
}

export function trackPointer(tracking: DragTracking): () => void {
  const drop: EventListener = () => {
    tracking.onDrop();
  };
  const touch = { type: 'touchmove', handler: keepStill, options: NOT_PASSIVE };
  const ends = ['pointerup', 'pointercancel'].map((type) => ({ type, handler: drop }));
  return listenAll([{ type: 'pointermove', handler: dragMover(tracking) }, ...ends, touch]);
}
