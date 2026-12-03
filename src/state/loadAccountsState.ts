import { storage } from '../app/storage';
import { loadAccounts } from '../data/loadAccounts';
import { showToast } from '../ui/Toast/showToast';
import { accountsState } from './accountsState';
import { errorMessage } from './errorMessage';

export async function loadAccountsState(): Promise<void> {
  try {
    accountsState.set(await loadAccounts(storage));
  } catch (error) {
    showToast(`Не удалось загрузить счета: ${errorMessage(error)}`);
  }
}
