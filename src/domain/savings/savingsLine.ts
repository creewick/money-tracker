import type { MonthBalanceLine } from '../balance/MonthBalanceLine';
import { monthOf } from '../dates/monthOf';
import type { Ledger } from '../summary/Ledger';
import { monthsAfter } from './monthsAfter';
import { savingsAhead } from './savingsAhead';
import { savingsAtMonthEnds } from './savingsAtMonthEnds';

type Point = { month: string; current: string; ahead: readonly number[]; fact: number | null };

function forecastPoint({ month, current, ahead, fact }: Point): number | null {
  if (month === current) return fact;
  return month > current ? (ahead[monthsAfter(current, month) - 1] ?? null) : null;
}

type Months = readonly string[];

export function savingsLine(ledger: Ledger, months: Months, today: string): MonthBalanceLine {
  const input = { current: monthOf(today), ahead: savingsAhead(ledger, today) };
  const fact = savingsAtMonthEnds(ledger, months, today);
  const at = (month: string, i: number): number | null =>
    forecastPoint({ ...input, month, fact: fact[i] ?? null });
  return { fact, forecast: months.map(at) };
}
