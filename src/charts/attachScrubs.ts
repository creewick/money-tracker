import { attachHoldScrub } from './attachHoldScrub';
import { attachPointerScrub } from './attachPointerScrub';
import type { HoldScrub } from './HoldScrub';

export function attachScrubs(element: HTMLElement | null, scrub: HoldScrub): () => void {
  const detachHold = attachHoldScrub(element, scrub);
  const detachPointer = attachPointerScrub(element, scrub);
  return () => {
    detachHold();
    detachPointer();
  };
}
