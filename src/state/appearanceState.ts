import { DEFAULT_APPEARANCE } from '../domain/appearance/DEFAULT_APPEARANCE';
import type { Appearance } from '../domain/appearance/Appearance';
import { createValueStore } from './createValueStore';

export const appearanceState = createValueStore<Appearance>(DEFAULT_APPEARANCE);
