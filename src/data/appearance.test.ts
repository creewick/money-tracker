import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_APPEARANCE } from '../domain/appearance/DEFAULT_APPEARANCE';
import { createLocalStore } from '../storage/createLocalStore';
import { withLimits } from '../storage/withLimits';
import { loadAppearance } from './loadAppearance';
import { saveAppearance } from './saveAppearance';

const store = withLimits(createLocalStore(localStorage, 'p:'));

describe('appearance', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('без сохранённого значения — по умолчанию', async () => {
    expect(await loadAppearance(store)).toEqual(DEFAULT_APPEARANCE);
  });

  it('сохранённое значение читается обратно', async () => {
    await saveAppearance(store, { reduceTransparency: true, reduceMotion: true });
    expect(await loadAppearance(store)).toEqual({ reduceTransparency: true, reduceMotion: true });
  });
});
