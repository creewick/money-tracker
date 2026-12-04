import type { Plan } from '../domain/plans/Plan';
import { createValueStore } from './createValueStore';

export const plansState = createValueStore<readonly Plan[]>([]);
