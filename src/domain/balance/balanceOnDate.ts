import type { DatedValue } from '../dates/DatedValue';
import { roundMoney } from '../money/roundMoney';
import type { BalanceTimeline } from './BalanceTimeline';

export function balanceOnDate({ history }: BalanceTimeline, date: string): DatedValue | null {
  const value = history.get(date);
  return value === undefined ? null : { date, value: roundMoney(value) };
}
