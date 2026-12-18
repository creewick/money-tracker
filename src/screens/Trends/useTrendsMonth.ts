import { useChosenPeriod } from '../../state/useChosenPeriod';

export function useTrendsMonth(): string | null {
  const chosen = useChosenPeriod();
  return chosen?.kind === 'month' ? chosen.id : null;
}
