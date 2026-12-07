import { loadOverview } from '../data/loadOverview';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { overviewState } from './overviewState';

export async function loadOverviewState(store: KeyValueStore): Promise<void> {
  try {
    overviewState.set(await loadOverview(store));
  } catch (error) {
    showToast(`Не удалось загрузить обзор: ${errorMessage(error)}`);
  }
}
