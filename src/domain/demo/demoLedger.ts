import type { Ledger } from '../summary/Ledger';
import { DEMO_ACCOUNTS } from './DEMO_ACCOUNTS';
import { demoAccounts } from './demoAccounts';
import { demoCardMonths } from './demoCardMonths';
import { demoDeposit } from './demoDeposit';

export function demoLedger(today: string): Ledger {
  const months = demoCardMonths(today);
  const history = demoDeposit(today);
  const accounts = demoAccounts(today, { months, history });
  const cardMonths = new Map([[DEMO_ACCOUNTS.card.id, months]]);
  return { accounts, cardMonths, deposits: new Map([[DEMO_ACCOUNTS.deposit.id, history]]) };
}
