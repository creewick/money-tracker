import { loadAccounts } from '../data/loadAccounts';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { accountsState } from './accountsState';
import { errorMessage } from './errorMessage';

export async function loadAccountsState(store: KeyValueStore): Promise<void> {
  try {
    accountsState.set(await loadAccounts(store));
  } catch (error) {
    showToast(`Не удалось загрузить счета: ${errorMessage(error)}`);
  }
}
