import type { KeyValueStore } from '../storage/KeyValueStore';
import { loadAppearanceState } from './loadAppearanceState';
import { loadFoodState } from './loadFoodState';
import { loadSummaryState } from './loadSummaryState';
import { loadTipsState } from './loadTipsState';

export async function loadViewState(store: KeyValueStore): Promise<void> {
  await loadSummaryState(store);
  await loadAppearanceState(store);
  await loadTipsState(store);
  await loadFoodState(store);
}
