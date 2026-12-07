import type { Facts } from './Facts';
import { findCalendarFacts } from './findCalendarFacts';
import { findMoneyFacts } from './findMoneyFacts';
import { findSpendFacts } from './findSpendFacts';
import type { OverviewInput } from './OverviewInput';

export function factsOf(input: OverviewInput): Facts {
  const calendar = findCalendarFacts(input);
  const spending = findSpendFacts(input, calendar);
  return { ...input, ...calendar, ...spending, ...findMoneyFacts(input, calendar.month) };
}
