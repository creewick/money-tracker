import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveClosedTips(
  store: KeyValueStore,
  closed: readonly string[],
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.tips, { v: VERSION, closed });
}
