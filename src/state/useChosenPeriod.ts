import type { Period } from '../domain/period/Period';
import { periodState } from './periodState';
import { useValueStore } from './useValueStore';

export function useChosenPeriod(): Period | null {
  return useValueStore(periodState);
}
