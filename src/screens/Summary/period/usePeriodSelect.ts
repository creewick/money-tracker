import { useCallback } from 'react';
import type { Period } from '../../../domain/period/Period';
import { choosePeriodAt } from './choosePeriodAt';

export function usePeriodSelect(periods: readonly Period[]): (index: number) => void {
  return useCallback(
    (index: number) => {
      choosePeriodAt(periods, index);
    },
    [periods],
  );
}
