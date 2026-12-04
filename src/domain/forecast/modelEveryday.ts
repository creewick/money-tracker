import type { DateSpan } from '../analytics/DateSpan';
import { bigPurchases } from './bigPurchases';
import type { EverydayModel } from './EverydayModel';
import type { EverydayParts } from './EverydayParts';
import { FORECAST } from './FORECAST';
import { incomeModel } from './incomeModel';
import { smallSpending } from './smallSpending';

type Months = readonly string[];
type Parts = EverydayParts;

export function modelEveryday(parts: Parts, months: Months, recent: DateSpan): EverydayModel {
  const small = smallSpending(parts.small, recent);
  const big = bigPurchases(parts.big, months);
  const income = incomeModel(parts.income, months);
  const shares = { small: small.shares, big: big.shares, income: income.shares };
  const bigPerDay = big.perMonth / FORECAST.daysInMonth;
  const incomePerDay = income.perMonth / FORECAST.daysInMonth;
  return { weekdaySpending: small.profile, shares, bigPerDay, incomePerDay };
}
