import type { CategoryForecastRow } from './CategoryForecastRow';
import type { FlowKind } from './FlowKind';

export type CategoryForecastList = {
  kind: FlowKind;
  rows: readonly CategoryForecastRow[];
  fact: number;
  total: number;
};
