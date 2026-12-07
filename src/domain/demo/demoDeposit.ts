import { lastMonths } from '../dates/lastMonths';
import { monthOf } from '../dates/monthOf';
import type { DepositHistory } from '../ledger/DepositHistory';
import { DEMO_MONEY } from './DEMO_MONEY';

export function demoDeposit(today: string): DepositHistory {
  const dates = lastMonths(monthOf(today), DEMO_MONEY.months).map((month) => `${month}-01`);
  const step = DEMO_MONEY.depositMonthly + DEMO_MONEY.interestMonthly;
  return {
    balances: dates.map((date, i) => ({ date, value: DEMO_MONEY.depositStart + step * i })),
    interest: dates.map((date) => ({ date, value: DEMO_MONEY.interestMonthly })),
  };
}
