import type { DatedValue } from '../dates/DatedValue';
import { datesBetween } from '../dates/datesBetween';
import { valueOn } from '../dates/valueOn';
import { roundMoney } from '../money/roundMoney';
import { accountSeries } from '../summary/accountSeries';
import { budgetAccounts } from '../summary/budgetAccounts';
import type { Ledger } from '../summary/Ledger';

type Series = readonly DatedValue[];

export function balanceHistory(ledger: Ledger, last: string): Map<string, number> {
  const series = budgetAccounts(ledger).map((account) => accountSeries(ledger, account));
  const known = series.filter((s) => s.length > 0);
  const first = known.map((s) => s[0]?.date ?? last).reduce((a, b) => (b < a ? b : a), last);
  return new Map(datesBetween(first, last).map((date) => [date, totalOn(known, date)]));
}

function totalOn(series: readonly Series[], date: string): number {
  return roundMoney(series.reduce((sum, s) => sum + (valueOn(s, date) ?? 0), 0));
}
