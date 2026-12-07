import { storage } from '../app/storage';
import { saveAccounts } from '../data/saveAccounts';
import type { IdMove } from '../domain/ordering/IdMove';
import { sortByIds } from '../domain/ordering/sortByIds';
import { moveId } from '../domain/ordering/moveId';
import { accountsSaveQueue } from './accountsSaveQueue';
import { accountsState } from './accountsState';

export function moveAccount(move: IdMove): void {
  const ids = accountsState.get().map(({ id }) => id);
  const accounts = sortByIds(accountsState.get(), moveId(ids, move));
  accountsState.set(accounts);
  accountsSaveQueue.push(() => saveAccounts(storage, accounts));
}
