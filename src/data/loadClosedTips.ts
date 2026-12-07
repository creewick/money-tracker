import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedTipsSchema } from '../storage/schemas/storedTipsSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadClosedTips(store: KeyValueStore): Promise<readonly string[]> {
  const stored = await readJson(store, STORAGE_KEYS.tips, storedTipsSchema);
  return stored?.closed ?? [];
}
