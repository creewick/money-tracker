import type { Account } from '../accounts/Account';
import type { DatedValue } from '../dates/DatedValue';
import type { StatementOperation } from '../statement/StatementOperation';
import type { Ledger } from '../summary/Ledger';
import { INTEREST_KEY_PREFIX } from './INTEREST_KEY_PREFIX';
import type { OperationRecord } from './OperationRecord';

const INTEREST = 'interest';

/** Проценты, которые банк начислил на депозиты, — как операции дохода. */
export function interestRecords(ledger: Ledger): OperationRecord[] {
  const deposits = ledger.accounts.filter((account) => account.kind === 'deposit');
  return deposits.flatMap((account) => accountInterest(account, ledger));
}

function accountInterest(account: Account, ledger: Ledger): OperationRecord[] {
  const paid = ledger.deposits.get(account.id)?.interest ?? [];
  const ids = {
    accountId: account.id,
    categoryId: INTEREST,
    merchantKey: `${INTEREST}:${account.id}`,
  };
  return paid.map((value) => ({ ...ids, operation: interestOperation(account, value) }));
}

function interestOperation(account: Account, { date, value }: DatedValue): StatementOperation {
  const merchant = `Проценты · ${account.name}`;
  const key = `${INTEREST_KEY_PREFIX}${date}`;
  return { key, date, amount: value, type: 'other', merchant, note: '', category: INTEREST };
}
