import type { CalendarFacts } from './CalendarFacts';
import type { MoneyFacts } from './MoneyFacts';
import type { OverviewInput } from './OverviewInput';
import type { SpendFacts } from './SpendFacts';

export type Facts = OverviewInput & CalendarFacts & SpendFacts & MoneyFacts;
