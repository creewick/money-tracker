import type { KeyValueStore } from '../storage/KeyValueStore';
import { loadOverviewState } from './loadOverviewState';
import { loadSummaryLayoutState } from './loadSummaryLayoutState';

export async function loadSummaryState(store: KeyValueStore): Promise<void> {
  await loadSummaryLayoutState(store);
  await loadOverviewState(store);
}
