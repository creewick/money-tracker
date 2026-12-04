import type { BalanceForecast } from '../domain/balance/BalanceForecast';
import { buildBalanceForecast } from '../domain/balance/buildBalanceForecast';
import { localToday } from './localToday';
import type { useForecastSource } from './useForecastSource';

export function forecastOf(source: ReturnType<typeof useForecastSource>): BalanceForecast | null {
  const { ledger } = source;
  return ledger === null ? null : buildBalanceForecast({ ...source, ledger, today: localToday() });
}
