import { useMemo } from 'react';
import { demoPlans } from '../domain/demo/demoPlans';
import type { Plan } from '../domain/plans/Plan';
import { localToday } from './localToday';
import { plansState } from './plansState';
import { useDemoLedger } from './useDemoLedger';
import { useValueStore } from './useValueStore';

export function usePlans(): readonly Plan[] {
  const own = useValueStore(plansState);
  const demo = useDemoLedger() !== null;
  const today = localToday();
  return useMemo(() => (demo ? [...demoPlans(today), ...own] : own), [demo, today, own]);
}
