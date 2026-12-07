import type { OverviewMemory } from '../domain/overview/OverviewMemory';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveOverview(store: KeyValueStore, memory: OverviewMemory): Promise<void> {
  await writeJson(store, STORAGE_KEYS.overview, { v: VERSION, ...memory });
}
