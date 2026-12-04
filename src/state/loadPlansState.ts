import { loadPlans } from '../data/loadPlans';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { hiddenRecurringState } from './hiddenRecurringState';
import { plansState } from './plansState';

export async function loadPlansState(store: KeyValueStore): Promise<void> {
  try {
    const book = await loadPlans(store);
    plansState.set(book.plans);
    hiddenRecurringState.set(book.hidden);
  } catch (error) {
    showToast(`Не удалось загрузить платежи: ${errorMessage(error)}`);
  }
}
