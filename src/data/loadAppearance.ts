import { DEFAULT_APPEARANCE } from '../domain/appearance/DEFAULT_APPEARANCE';
import type { Appearance } from '../domain/appearance/Appearance';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedAppearanceSchema } from '../storage/schemas/storedAppearanceSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadAppearance(store: KeyValueStore): Promise<Appearance> {
  const stored = await readJson(store, STORAGE_KEYS.appearance, storedAppearanceSchema);
  return stored === null
    ? DEFAULT_APPEARANCE
    : { reduceTransparency: stored.reduceTransparency, reduceMotion: stored.reduceMotion };
}
