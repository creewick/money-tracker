import { findPayday } from '../payday/findPayday';
import { paydayInputOf } from '../payday/paydayInputOf';
import { upcomingItems } from '../plans/upcomingItems';
import { depositTotalOn } from '../savings/depositTotalOn';
import { budgetCardOperations } from '../summary/budgetCardOperations';
import { sumMonthTotals } from '../summary/sumMonthTotals';
import { totalBalance } from '../summary/totalBalance';
import type { MoneyFacts } from './MoneyFacts';
import type { OverviewInput } from './OverviewInput';
import { projectedTotals } from './projectedTotals';

export function findMoneyFacts(input: OverviewInput, month: string): MoneyFacts {
  const { ledger, categories, today } = input;
  const totals = sumMonthTotals(budgetCardOperations(ledger), categories, month);
  const projected = projectedTotals(input, totals);
  const balance = totalBalance(ledger)?.value ?? null;
  const savings = depositTotalOn(ledger, today);
  return { income: totals.income, projected, balance, savings, ...scheduleFacts(input, month) };
}

function scheduleFacts({ forecast, today }: OverviewInput, month: string) {
  if (forecast === null) return { payday: null, upcoming: [] };
  const input = paydayInputOf(forecast, today);
  return { payday: findPayday(input), upcoming: upcomingItems(input.schedule, month) };
}
