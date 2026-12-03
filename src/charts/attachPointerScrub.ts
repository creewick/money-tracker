import type { HoldScrub } from './HoldScrub';

export function attachPointerScrub(element: HTMLElement | null, scrub: HoldScrub): () => void {
  if (element === null) return () => undefined;
  element.addEventListener('pointerdown', scrub.onPointerDown);
  element.addEventListener('pointermove', scrub.onPointerMove);
  return () => {
    element.removeEventListener('pointerdown', scrub.onPointerDown);
    element.removeEventListener('pointermove', scrub.onPointerMove);
  };
}
