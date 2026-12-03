import { storage } from '../app/storage';
import { loadLedgerData } from '../data/loadLedgerData';
import { lastMonths } from '../domain/dates/lastMonths';
import { monthOf } from '../domain/dates/monthOf';
import { showToast } from '../ui/Toast/showToast';
import { accountsState } from './accountsState';
import { errorMessage } from './errorMessage';
import { ledgerDataState } from './ledgerDataState';
import { localToday } from './localToday';

const MONTHS_LOADED = 2;

export async function loadLedgerState(): Promise<void> {
  const months = lastMonths(monthOf(localToday()), MONTHS_LOADED);
  try {
    ledgerDataState.set(await loadLedgerData(storage, { accounts: accountsState.get(), months }));
  } catch (error) {
    showToast(`Не удалось загрузить операции: ${errorMessage(error)}`);
  }
}
