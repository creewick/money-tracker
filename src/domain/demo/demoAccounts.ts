import type { Account } from '../accounts/Account';
import type { CardMonth } from '../ledger/CardMonth';
import type { DepositHistory } from '../ledger/DepositHistory';
import { DEMO_ACCOUNTS } from './DEMO_ACCOUNTS';

type Data = { months: ReadonlyMap<string, CardMonth>; history: DepositHistory };

export function demoAccounts(today: string, { months, history }: Data): Account[] {
  const { card, deposit } = DEMO_ACCOUNTS;
  const closing = [...months.values()].at(-1)?.sources[0]?.closing ?? 0;
  const cardNow = { ...card, balance: { date: today, value: closing } };
  return [cardNow, { ...deposit, balance: history.balances.at(-1) ?? null }];
}
