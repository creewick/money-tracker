import { storage } from '../app/storage';
import { readSnapshot } from '../storage/readSnapshot';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { loadStateFrom } from './loadStateFrom';
import { snapshotCache } from './snapshotCache';

export async function loadAppState(): Promise<void> {
  const cached = snapshotCache.read();
  if (cached !== null) await loadStateFrom(cached);
  try {
    await refreshFromStorage();
  } catch (error) {
    showToast(`Не удалось загрузить данные: ${errorMessage(error)}`);
  }
}

async function refreshFromStorage(): Promise<void> {
  const fresh = await readSnapshot(storage);
  snapshotCache.write(fresh);
  await loadStateFrom(fresh);
}
