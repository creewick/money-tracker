import type { CategoryForecast } from '../../domain/forecast/CategoryForecast';
import type { BalanceViewProps } from './BalanceViewProps';
import type { ForecastTableShared } from './ForecastTableShared';
import { useCategoryLookup } from './useCategoryLookup';
import { useCategoryPeriodSearch } from './useCategoryPeriodSearch';

type Shared = ForecastTableShared;

export function useForecastTableShared(view: BalanceViewProps, forecast: CategoryForecast): Shared {
  const categoryOf = useCategoryLookup();
  const onOpen = useCategoryPeriodSearch(view.chart.period, view.chart.mode);
  const scale = Math.max(1, ...forecast.lists.map((list) => list.total));
  return { past: forecast.past, scale, categoryOf, onOpen };
}
