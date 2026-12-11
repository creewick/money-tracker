import { monthsBetween } from '../ledger/monthsBetween';
import type { Ledger } from '../summary/Ledger';
import { firstDepositMonth } from './firstDepositMonth';
import { forecastSavings } from './forecastSavings';
import { SAVINGS_FORECAST } from './SAVINGS_FORECAST';
import { savingsAtMonthEnds } from './savingsAtMonthEnds';

export function savingsAhead(ledger: Ledger, today: string): number[] {
  const first = firstDepositMonth(ledger, today);
  const history = savingsAtMonthEnds(ledger, monthsBetween(`${first}-01`, today), today);
  return forecastSavings(history, SAVINGS_FORECAST.monthsAhead);
}
