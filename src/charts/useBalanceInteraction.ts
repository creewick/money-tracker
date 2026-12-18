import type { MouseEvent } from 'react';
import type { BalanceTarget } from './BalanceTarget';
import { pickBalanceAt } from './pickBalanceAt';
import { usePickInteraction } from './usePickInteraction';

export function useBalanceInteraction(target: BalanceTarget): (event: MouseEvent) => void {
  return usePickInteraction({
    ref: target.ref,
    pickAt: (clientX, final) => {
      pickBalanceAt(target, clientX, final);
    },
  });
}
