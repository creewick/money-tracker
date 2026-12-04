import { createValueStore } from './createValueStore';

export const hiddenRecurringState = createValueStore<readonly string[]>([]);
