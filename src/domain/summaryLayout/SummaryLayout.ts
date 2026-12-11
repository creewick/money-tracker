import type { CardSize } from './CardSize';

export type SummaryLayout = {
  order: readonly string[];
  hidden: readonly string[];
  sizes: Readonly<Record<string, CardSize>>;
};
