import { storage } from '../app/storage';
import { saveOverview } from '../data/saveOverview';
import type { OverviewMemory } from '../domain/overview/OverviewMemory';
import { overviewSaveQueue } from './overviewSaveQueue';
import { overviewState } from './overviewState';

export function updateOverview(memory: OverviewMemory): void {
  overviewState.set(memory);
  overviewSaveQueue.push(() => saveOverview(storage, memory));
}
