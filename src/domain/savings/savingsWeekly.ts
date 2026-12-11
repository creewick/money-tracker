import type { MonthBalanceLine } from '../balance/MonthBalanceLine';
import type { Ledger } from '../summary/Ledger';
import { depositTotalOn } from './depositTotalOn';
import { weeklyDates } from './weeklyDates';

export function savingsWeekly(ledger: Ledger, today: string): MonthBalanceLine {
  const fact = weeklyDates(today).map((date) => depositTotalOn(ledger, date));
  return { fact, forecast: [] };
}
