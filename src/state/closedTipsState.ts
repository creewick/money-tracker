import { createValueStore } from './createValueStore';

export const closedTipsState = createValueStore<readonly string[] | null>(null);
