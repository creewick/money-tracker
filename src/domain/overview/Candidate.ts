import type { OverviewText } from './OverviewText';

export type Candidate = {
  id: string;
  weight: number;
  strength: number;
  variants: readonly (OverviewText | null)[];
};
