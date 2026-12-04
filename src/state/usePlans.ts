import type { Plan } from '../domain/plans/Plan';
import { plansState } from './plansState';
import { useValueStore } from './useValueStore';

export function usePlans(): readonly Plan[] {
  return useValueStore(plansState);
}
