import type { SummaryLayout } from '../domain/summaryLayout/SummaryLayout';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveSummaryLayout(
  store: KeyValueStore,
  layout: SummaryLayout,
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.summaryLayout, { v: VERSION, ...layout });
}
