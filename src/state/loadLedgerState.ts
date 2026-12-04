import { storage } from '../app/storage';
import { loadLedgerData } from '../data/loadLedgerData';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readSnapshot } from '../storage/readSnapshot';
import { showToast } from '../ui/Toast/showToast';
import { accountsState } from './accountsState';
import { errorMessage } from './errorMessage';
import { ledgerDataState } from './ledgerDataState';
import { snapshotStore } from './snapshotStore';

export async function loadLedgerState(store?: KeyValueStore): Promise<void> {
  try {
    const source = store ?? snapshotStore(await readSnapshot(storage));
    ledgerDataState.set(await loadLedgerData(source, accountsState.get()));
  } catch (error) {
    showToast(`Не удалось загрузить операции: ${errorMessage(error)}`);
  }
}
