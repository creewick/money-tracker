import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { lastMonths } from '../dates/lastMonths';
import { monthOf } from '../dates/monthOf';
import type { CardMonth } from '../ledger/CardMonth';
import { DEMO_MONEY } from './DEMO_MONEY';
import { demoCardMonth } from './demoCardMonth';
import { demoOperations } from './demoOperations';

export function demoCardMonths(today: string): Map<string, CardMonth> {
  let opening: number = DEMO_MONEY.cardStart;
  const entries = lastMonths(monthOf(today), DEMO_MONEY.months).map((month, index) => {
    const card = demoMonth({ month, index, today }, opening);
    opening = card.sources[0]?.closing ?? opening;
    return [month, card] as const;
  });
  return new Map(entries);
}

type MonthInput = { month: string; index: number; today: string };

function demoMonth({ month, index, today }: MonthInput, opening: number): CardMonth {
  const to = [lastDayOfMonth(month), today].sort()[0] ?? today;
  const all = demoOperations(month, index);
  const past = all.filter((operation) => operation.date <= to);
  return demoCardMonth({ from: `${month}-01`, to, opening }, past);
}
