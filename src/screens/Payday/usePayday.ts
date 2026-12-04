import { findPayday } from '../../domain/payday/findPayday';
import { paydayInputOf } from '../../domain/payday/paydayInputOf';
import { localToday } from '../../state/localToday';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import type { PaydayView } from './PaydayView';

export function usePayday(): PaydayView | null {
  const forecast = useBalanceForecast();
  const today = localToday();
  const payday = forecast === null ? null : findPayday(paydayInputOf(forecast, today));
  return payday === null ? null : { payday, today };
}
