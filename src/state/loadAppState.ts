import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { loadStateFrom } from './loadStateFrom';
import { reloadAppState } from './reloadAppState';
import { snapshotCache } from './snapshotCache';

export async function loadAppState(): Promise<void> {
  const cached = snapshotCache.read();
  if (cached !== null) await loadStateFrom(cached);
  try {
    await reloadAppState();
  } catch (error) {
    showToast(`Не удалось загрузить данные: ${errorMessage(error)}`);
  }
}
