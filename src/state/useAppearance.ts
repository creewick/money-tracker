import type { Appearance } from '../domain/appearance/Appearance';
import { appearanceState } from './appearanceState';
import { useValueStore } from './useValueStore';

export function useAppearance(): Appearance {
  return useValueStore(appearanceState);
}
