import { beforeEach, describe, expect, it } from 'vitest';
import { createLocalStore } from './createLocalStore';
import { withLimits } from './withLimits';

const KEY_COUNT = 1024;

describe('withLimits', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('passes valid writes through', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    await store.set('settings', 'x');
    expect(await store.get(['settings'])).toEqual({ settings: 'x' });
  });

  it('rejects an invalid key on every operation', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    await expect(store.set('app/settings', 'x')).rejects.toMatchObject({ code: 'invalid-key' });
    await expect(store.get(['app/settings'])).rejects.toMatchObject({ code: 'invalid-key' });
    await expect(store.remove(['app/settings'])).rejects.toMatchObject({ code: 'invalid-key' });
  });

  it('rejects a value that Telegram would not store', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    await expect(store.set('big', 'x'.repeat(4097))).rejects.toMatchObject({
      code: 'value-too-long',
    });
  });

  describe('when the storage holds the maximum number of keys', () => {
    beforeEach(() => {
      Array.from({ length: KEY_COUNT }, (_, index) => {
        localStorage.setItem(`p:k${String(index)}`, 'x');
      });
    });

    it('rejects a new key', async () => {
      const store = withLimits(createLocalStore(localStorage, 'p:'));
      await expect(store.set('extra', 'x')).rejects.toMatchObject({ code: 'too-many-keys' });
    });

    it('still overwrites an existing key', async () => {
      const store = withLimits(createLocalStore(localStorage, 'p:'));
      await store.set('k0', 'y');
      expect(await store.get(['k0'])).toEqual({ k0: 'y' });
    });
  });
});
