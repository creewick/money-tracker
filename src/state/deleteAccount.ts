import { storage } from '../app/storage';
import { deleteAccountData } from '../data/deleteAccountData';
import { saveAccounts } from '../data/saveAccounts';
import type { Account } from '../domain/accounts/Account';
import { isDemoAccount } from '../domain/demo/isDemoAccount';
import { accountsSaveQueue } from './accountsSaveQueue';
import { accountsState } from './accountsState';
import { loadLedgerState } from './loadLedgerState';

export async function deleteAccount(account: Account): Promise<void> {
  if (isDemoAccount(account.id)) return;
  const accounts = accountsState.get().filter((a) => a.id !== account.id);
  accountsState.set(accounts);
  accountsSaveQueue.push(() => saveAccounts(storage, accounts));
  await deleteAccountData(storage, account.id);
  await loadLedgerState();
}
