import { hiddenRecurringState } from './hiddenRecurringState';
import { plansState } from './plansState';
import { useValueStore } from './useValueStore';
import type { PlanBook } from '../domain/plans/PlanBook';

export function usePlanBook(): PlanBook {
  return { plans: useValueStore(plansState), hidden: useValueStore(hiddenRecurringState) };
}
