import type { BalancePoint } from '../balance/BalancePoint';
import { addMonths } from '../dates/addMonths';
import { daysBetween } from '../dates/daysBetween';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { depositTotalOn } from './depositTotalOn';
import { SAVINGS_FORECAST } from './SAVINGS_FORECAST';
import type { SavingsBasis } from './SavingsBasis';

function forecastPoint({ ledger, today, perDay }: SavingsBasis, date: string): BalancePoint | null {
  const horizon = lastDayOfMonth(addMonths(monthOf(today), SAVINGS_FORECAST.monthsAhead));
  const now = depositTotalOn(ledger, today);
  if (now === null || date > horizon) return null;
  return { date, value: now + perDay * daysBetween(today, date), forecast: true };
}

export function savingsPointOn(basis: SavingsBasis, date: string): BalancePoint | null {
  if (date > basis.today) return forecastPoint(basis, date);
  const value = depositTotalOn(basis.ledger, date);
  return value === null ? null : { date, value, forecast: false };
}
