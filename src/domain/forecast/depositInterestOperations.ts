import type { Account } from '../accounts/Account';
import { budgetAccounts } from '../summary/budgetAccounts';
import type { Ledger } from '../summary/Ledger';
import type { ForecastOperation } from './ForecastOperation';

const INTEREST = 'interest';

export function depositInterestOperations(ledger: Ledger): ForecastOperation[] {
  return budgetAccounts(ledger, 'deposit').flatMap((account) => interestOf(account, ledger));
}

function interestOf(account: Account, ledger: Ledger): ForecastOperation[] {
  const paid = ledger.deposits.get(account.id)?.interest ?? [];
  const ids = { categoryId: INTEREST, merchantKey: `${INTEREST}_${account.id}` };
  const base = { ...ids, name: `Проценты · ${account.name}`, kind: 'income' } as const;
  return paid.map(({ date, value }) => ({ ...base, date, amount: value }));
}
