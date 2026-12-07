import type { Payday } from '../payday/Payday';
import type { ScheduleItem } from '../plans/ScheduleItem';
import type { MonthTotals } from '../summary/MonthTotals';

export type MoneyFacts = {
  income: number;
  projected: MonthTotals | null;
  balance: number | null;
  savings: number | null;
  payday: Payday | null;
  upcoming: readonly ScheduleItem[];
};
