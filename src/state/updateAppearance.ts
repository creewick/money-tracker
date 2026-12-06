import { storage } from '../app/storage';
import { saveAppearance } from '../data/saveAppearance';
import type { Appearance } from '../domain/appearance/Appearance';
import { appearanceSaveQueue } from './appearanceSaveQueue';
import { appearanceState } from './appearanceState';

export function updateAppearance(next: Appearance): void {
  appearanceState.set(next);
  appearanceSaveQueue.push(() => saveAppearance(storage, next));
}
