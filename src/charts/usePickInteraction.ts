import type { MouseEvent, RefObject } from 'react';
import { useHoldScrub } from './useHoldScrub';

type Props = { ref: RefObject<HTMLDivElement | null>; pickAt: (x: number, final: boolean) => void };

export function usePickInteraction({ ref, pickAt }: Props): (event: MouseEvent) => void {
  const scrub = useHoldScrub(ref, (x) => {
    pickAt(x, false);
  });
  return (event) => {
    if (!scrub.takeClickGuard()) pickAt(event.clientX, true);
  };
}
