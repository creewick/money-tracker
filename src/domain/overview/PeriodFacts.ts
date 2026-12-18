import type { MonthTotals } from '../summary/MonthTotals';
import type { PeriodShift } from './PeriodShift';

export type PeriodFacts = {
  totals: MonthTotals;
  previous: { totals: MonthTotals; label: string };
  top: { name: string; percent: number } | null;
  shift: PeriodShift | null;
};
