import type { Ledger } from '../summary/Ledger';
import { depositTotalOn } from './depositTotalOn';
import { SAVINGS_WEEKS } from './SAVINGS_WEEKS';
import type { SavingsBasis } from './SavingsBasis';
import { weeklyDates } from './weeklyDates';
import { weeklyStep } from './weeklyStep';

export function buildSavingsBasis(ledger: Ledger, today: string): SavingsBasis {
  const past = weeklyDates(today).map((date) => depositTotalOn(ledger, date));
  return { ledger, today, perDay: weeklyStep(past) / SAVINGS_WEEKS.daysInWeek };
}
