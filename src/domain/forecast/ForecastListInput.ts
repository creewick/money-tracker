import type { CategoryKind } from '../categories/CategoryKind';
import type { FlowKind } from './FlowKind';

type Sums = ReadonlyMap<string, number>;

export type ForecastListInput = {
  kind: FlowKind;
  fact: Sums;
  rest: Sums;
  kinds: ReadonlyMap<string, CategoryKind>;
};
