import { loadOverrides } from '../data/loadOverrides';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { overridesState } from './overridesState';

export async function loadOverridesState(store: KeyValueStore): Promise<void> {
  try {
    overridesState.set(await loadOverrides(store));
  } catch (error) {
    showToast(`Не удалось загрузить изменения операций: ${errorMessage(error)}`);
  }
}
