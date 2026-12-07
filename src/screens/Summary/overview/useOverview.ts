import { useEffect } from 'react';
import { chooseOverview } from '../../../domain/overview/chooseOverview';
import type { OverviewText } from '../../../domain/overview/OverviewText';
import { overviewState } from '../../../state/overviewState';
import { updateOverview } from '../../../state/updateOverview';
import { useValueStore } from '../../../state/useValueStore';
import { usePreparedOverview } from './usePreparedOverview';

export function useOverview(): OverviewText | null {
  const prepared = usePreparedOverview();
  const memory = useValueStore(overviewState);
  const chosen = prepared && chooseOverview(prepared.candidates, { memory, ...prepared });
  useEffect(() => {
    if (chosen && chosen.memory !== memory) updateOverview(chosen.memory);
  }, [chosen, memory]);
  return chosen?.text ?? null;
}
