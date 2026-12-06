import type { CategoryAmount } from '../summary/CategoryAmount';
import type { RuleShares } from './RuleShares';

export type RuleBreakdown = {
  base: number;
  amounts: RuleShares;
  percents: RuleShares;
  needRows: readonly CategoryAmount[];
  wantRows: readonly CategoryAmount[];
  put: number;
  took: number;
};
