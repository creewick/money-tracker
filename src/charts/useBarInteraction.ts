import type { MouseEvent } from 'react';
import type { BarTarget } from './BarTarget';
import { pickBarAt } from './pickBarAt';
import { usePickInteraction } from './usePickInteraction';

export function useBarInteraction(target: BarTarget): (event: MouseEvent) => void {
  return usePickInteraction({
    ref: target.ref,
    pickAt: (clientX, final) => {
      pickBarAt(target, clientX, final);
    },
  });
}
