import type { BalanceForecast } from '../../domain/balance/BalanceForecast';
import { TWO_COLUMNS_QUERY } from '../../ui/TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../../ui/useMediaQuery';
import type { BalanceViewProps } from './BalanceViewProps';
import { useBalanceChartState } from './useBalanceChartState';

export function useBalanceView(forecast: BalanceForecast): BalanceViewProps {
  const chart = useBalanceChartState(forecast.timeline);
  return { forecast, chart, wide: useMediaQuery(TWO_COLUMNS_QUERY) };
}
