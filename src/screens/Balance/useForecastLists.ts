import { useMemo } from 'react';
import type { CategoryForecast } from '../../domain/forecast/CategoryForecast';
import { forecastCategories } from '../../domain/forecast/forecastCategories';
import type { BalanceViewProps } from './BalanceViewProps';

export function useForecastLists({ forecast, chart }: BalanceViewProps): CategoryForecast {
  const { operations, model, kinds, timeline } = forecast;
  const span = chart.period;
  return useMemo(
    () => forecastCategories({ operations, model, span, last: timeline.last, kinds }),
    [operations, model, span, timeline.last, kinds],
  );
}
