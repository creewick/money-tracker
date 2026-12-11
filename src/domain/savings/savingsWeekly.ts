import type { MonthBalanceLine } from '../balance/MonthBalanceLine';
import type { Ledger } from '../summary/Ledger';
import { depositTotalOn } from './depositTotalOn';
import { SAVINGS_WEEKS } from './SAVINGS_WEEKS';
import { weeklyDates } from './weeklyDates';
import { weeklyStep } from './weeklyStep';

function projected(fact: readonly (number | null)[], index: number): number | null {
  const { back } = SAVINGS_WEEKS;
  const now = fact[back] ?? null;
  if (index < back || now === null) return null;
  return now + weeklyStep(fact.slice(0, back + 1)) * (index - back);
}

export function savingsWeekly(ledger: Ledger, today: string): MonthBalanceLine {
  const dates = weeklyDates(today);
  const fact = dates.map((date) => (date > today ? null : depositTotalOn(ledger, date)));
  return { fact, forecast: dates.map((_, index) => projected(fact, index)) };
}
