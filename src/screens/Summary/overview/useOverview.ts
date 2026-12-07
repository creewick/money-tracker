import { useEffect, useMemo } from 'react';
import { chooseOverview } from '../../../domain/overview/chooseOverview';
import type { OverviewText } from '../../../domain/overview/OverviewText';
import { overviewState } from '../../../state/overviewState';
import { updateOverview } from '../../../state/updateOverview';
import { useValueStore } from '../../../state/useValueStore';
import { prepareOverview } from './prepareOverview';
import { useOverviewInput } from './useOverviewInput';

export function useOverview(): OverviewText | null {
  const input = useOverviewInput();
  const memory = useValueStore(overviewState);
  const prepared = useMemo(() => prepareOverview(input), [input]);
  const chosen = chooseOverview(prepared.candidates, { memory, ...prepared });
  useEffect(() => {
    if (chosen && chosen.memory !== memory) updateOverview(chosen.memory);
  }, [chosen, memory]);
  return chosen?.text ?? null;
}
