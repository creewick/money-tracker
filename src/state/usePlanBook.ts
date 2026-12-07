import type { PlanBook } from '../domain/plans/PlanBook';
import { hiddenRecurringState } from './hiddenRecurringState';
import { usePlans } from './usePlans';
import { useValueStore } from './useValueStore';

export function usePlanBook(): PlanBook {
  return { plans: usePlans(), hidden: useValueStore(hiddenRecurringState) };
}
