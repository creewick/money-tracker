import { useMemo } from 'react';
import type { ScheduleInput } from '../domain/plans/ScheduleInput';
import { scheduleInputOf } from '../domain/plans/scheduleInputOf';
import { localToday } from './localToday';
import { useBalanceForecast } from './useBalanceForecast';
import { usePlans } from './usePlans';

export function useScheduleInput(): ScheduleInput {
  const forecast = useBalanceForecast();
  const plans = usePlans();
  return useMemo(() => scheduleInputOf(forecast, plans, localToday()), [forecast, plans]);
}
