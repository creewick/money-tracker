import type { Spend } from './Spend';

export type SpendFacts = {
  spends: readonly Spend[];
  monthSpends: readonly Spend[];
  spent: number;
  usualMonths: readonly string[];
  usualByNow: number | null;
  usualMonth: number | null;
};
