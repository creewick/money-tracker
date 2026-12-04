import type { BalanceForecast } from '../../domain/balance/BalanceForecast';
import type { BalanceChartState } from './BalanceChartState';

export type BalanceViewProps = {
  forecast: BalanceForecast;
  chart: BalanceChartState;
  wide: boolean;
};
