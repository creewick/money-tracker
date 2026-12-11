import { EMPTY_SUMMARY_LAYOUT } from '../domain/summaryLayout/EMPTY_SUMMARY_LAYOUT';
import type { SummaryLayout } from '../domain/summaryLayout/SummaryLayout';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedSummaryLayoutSchema } from '../storage/schemas/storedSummaryLayoutSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadSummaryLayout(store: KeyValueStore): Promise<SummaryLayout> {
  const stored = await readJson(store, STORAGE_KEYS.summaryLayout, storedSummaryLayoutSchema);
  return stored === null
    ? EMPTY_SUMMARY_LAYOUT
    : { order: stored.order, hidden: stored.hidden, sizes: stored.sizes };
}
