import { storage } from '../app/storage';
import { loadLedgerData } from '../data/loadLedgerData';
import { showToast } from '../ui/Toast/showToast';
import { accountsState } from './accountsState';
import { errorMessage } from './errorMessage';
import { ledgerDataState } from './ledgerDataState';

export async function loadLedgerState(): Promise<void> {
  try {
    ledgerDataState.set(await loadLedgerData(storage, accountsState.get()));
  } catch (error) {
    showToast(`Не удалось загрузить операции: ${errorMessage(error)}`);
  }
}
