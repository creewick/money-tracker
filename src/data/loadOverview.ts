import type { OverviewMemory } from '../domain/overview/OverviewMemory';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedOverviewSchema } from '../storage/schemas/storedOverviewSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadOverview(store: KeyValueStore): Promise<OverviewMemory | null> {
  const stored = await readJson(store, STORAGE_KEYS.overview, storedOverviewSchema);
  if (stored === null) return null;
  const { date, stamp, id, variant, shown, variants } = stored;
  return { date, stamp, id, variant, shown, variants };
}
