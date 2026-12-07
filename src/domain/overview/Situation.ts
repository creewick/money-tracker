import type { Facts } from './Facts';
import type { Match } from './Match';

export type Situation = {
  id: string;
  weight: number;
  needsFresh?: boolean;
  find: (facts: Facts) => Match | null;
};
