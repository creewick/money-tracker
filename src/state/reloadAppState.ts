import { storage } from '../app/storage';
import { readSnapshot } from '../storage/readSnapshot';
import { sealPlainValues } from '../storage/sealPlainValues';
import { loadStateFrom } from './loadStateFrom';
import { snapshotCache } from './snapshotCache';

export async function reloadAppState(): Promise<void> {
  const read = await readSnapshot(storage);
  const sealed = await sealPlainValues(storage, read);
  const fresh = sealed > 0 ? await readSnapshot(storage) : read;
  snapshotCache.write(fresh);
  await loadStateFrom(fresh);
}
