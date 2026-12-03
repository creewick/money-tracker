import { storage } from '../app/storage';
import { saveAccounts } from '../data/saveAccounts';
import type { Account } from '../domain/accounts/Account';
import { upsertAccount } from '../domain/accounts/upsertAccount';
import { accountsSaveQueue } from './accountsSaveQueue';
import { accountsState } from './accountsState';

export function saveAccount(account: Account): void {
  const accounts = upsertAccount(accountsState.get(), account);
  accountsState.set(accounts);
  accountsSaveQueue.push(() => saveAccounts(storage, accounts));
}
