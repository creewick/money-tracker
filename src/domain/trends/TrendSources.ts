import type { Purchase } from './Purchase';
import type { TrendsFrame } from './TrendsFrame';

export type TrendSources = {
  purchases: readonly Purchase[];
  incomes: readonly Purchase[];
  frame: TrendsFrame;
  regular: ReadonlySet<string>;
};
