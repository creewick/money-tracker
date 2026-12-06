import type { Appearance } from '../domain/appearance/Appearance';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveAppearance(store: KeyValueStore, appearance: Appearance): Promise<void> {
  await writeJson(store, STORAGE_KEYS.appearance, { v: VERSION, ...appearance });
}
