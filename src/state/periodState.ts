import type { Period } from '../domain/period/Period';
import { createValueStore } from './createValueStore';

export const periodState = createValueStore<Period | null>(null);
