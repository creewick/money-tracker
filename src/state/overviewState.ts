import type { OverviewMemory } from '../domain/overview/OverviewMemory';
import { createValueStore } from './createValueStore';

export const overviewState = createValueStore<OverviewMemory | null>(null);
