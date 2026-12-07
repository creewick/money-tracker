import { budgetCardOperations } from '../summary/budgetCardOperations';
import { earlierMonthsWithData } from '../summary/earlierMonthsWithData';
import type { CalendarFacts } from './CalendarFacts';
import type { OverviewInput } from './OverviewInput';
import type { SpendFacts } from './SpendFacts';
import { spendsOf } from './spendsOf';
import { total } from './total';
import { usualSpent } from './usualSpent';

export function findSpendFacts(input: OverviewInput, calendar: CalendarFacts): SpendFacts {
  const spends = spendsOf(input);
  const monthSpends = spends.filter((s) => s.date.startsWith(calendar.month));
  const operations = budgetCardOperations(input.ledger);
  const usualMonths = earlierMonthsWithData(operations, calendar.month);
  const usualByNow = usualSpent(spends, usualMonths, calendar.seenDays);
  const usualMonth = usualSpent(spends, usualMonths, Infinity);
  return { spends, monthSpends, spent: total(monthSpends), usualMonths, usualByNow, usualMonth };
}
