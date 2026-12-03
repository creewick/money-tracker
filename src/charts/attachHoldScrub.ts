import type { HoldScrub } from './HoldScrub';

type TouchType = 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel';
type Listener = [type: TouchType, handler: (event: TouchEvent) => void];

export function attachHoldScrub(element: HTMLElement | null, scrub: HoldScrub): () => void {
  if (element === null) return () => undefined;
  const listeners = scrubListeners(scrub);
  listeners.forEach(([type, handler]) => {
    element.addEventListener(type, handler, { passive: type !== 'touchmove' });
  });
  return () => {
    detach(element, listeners);
  };
}

function detach(element: HTMLElement, listeners: readonly Listener[]): void {
  listeners.forEach(([type, handler]) => {
    element.removeEventListener(type, handler);
  });
}

function scrubListeners(scrub: HoldScrub): Listener[] {
  return [
    ['touchstart', scrub.onStart],
    ['touchmove', scrub.onMove],
    ['touchend', scrub.onEnd],
    ['touchcancel', scrub.onEnd],
  ];
}
