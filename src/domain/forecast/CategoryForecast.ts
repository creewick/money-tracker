import type { CategoryForecastList } from './CategoryForecastList';

export type CategoryForecast = { past: boolean; lists: readonly CategoryForecastList[] };
