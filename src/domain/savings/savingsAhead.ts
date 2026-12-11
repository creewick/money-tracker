import { monthOf } from '../dates/monthOf';
import { monthsBetween } from '../ledger/monthsBetween';
import type { Ledger } from '../summary/Ledger';
import { depositTotalOn } from './depositTotalOn';
import { firstDepositMonth } from './firstDepositMonth';
import { monthlyStep } from './monthlyStep';
import { savingsAtMonthEnds } from './savingsAtMonthEnds';

function stepOf(ledger: Ledger, today: string): number {
  const first = firstDepositMonth(ledger, today);
  return monthlyStep(savingsAtMonthEnds(ledger, monthsBetween(`${first}-01`, today), today));
}

type Growth = { now: number; step: number; current: string };

function projected({ now, step, current }: Growth, month: string): number | null {
  if (month <= current) return null;
  const distance = monthsBetween(`${current}-01`, `${month}-01`).length - 1;
  return Math.max(0, Math.round(now + step * distance));
}

export function savingsAhead(
  ledger: Ledger,
  months: readonly string[],
  today: string,
): (number | null)[] {
  const now = depositTotalOn(ledger, today);
  if (now === null) return months.map(() => null);
  const growth = { now, step: stepOf(ledger, today), current: monthOf(today) };
  return months.map((month) => projected(growth, month));
}
