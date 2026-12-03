import type { CloudStorage } from '@twa-dev/types';
import { describe, expect, it } from 'vitest';
import { createCloudStore } from './createCloudStore';

function fakeCloudStorage(
  items = new Map<string, string>(),
  failWith: string | null = null,
): CloudStorage {
  const reply = <T>(
    callback: ((error: string | null, result?: T) => unknown) | undefined,
    result: T,
  ) => {
    queueMicrotask(() => callback?.(failWith, failWith === null ? result : undefined));
  };
  return {
    setItem: (key, value, callback) => {
      items.set(key, value);
      reply(callback, true);
    },
    getItem: (key, callback) => {
      reply(callback, items.get(key) ?? '');
    },
    getItems: (keys, callback) => {
      reply(callback, Object.fromEntries(keys.map((key) => [key, items.get(key) ?? ''])));
    },
    getKeys: (callback) => {
      reply(callback, [...items.keys()]);
    },
    removeItem: (key, callback) => {
      items.delete(key);
      reply(callback, true);
    },
    removeItems: (keys, callback) => {
      keys.forEach((key) => items.delete(key));
      reply(callback, true);
    },
  };
}

describe('createCloudStore', () => {
  it('reads back what was written', async () => {
    const store = createCloudStore(fakeCloudStorage());
    await store.set('plans', '[]');
    expect(await store.get(['plans'])).toEqual({ plans: '[]' });
  });

  it('treats empty values from Telegram as missing keys', async () => {
    const store = createCloudStore(fakeCloudStorage());
    expect(await store.get(['missing'])).toEqual({});
  });

  it('lists and removes keys', async () => {
    const store = createCloudStore(
      fakeCloudStorage(
        new Map([
          ['a', '1'],
          ['b', '2'],
        ]),
      ),
    );
    await store.remove(['a']);
    expect(await store.keys()).toEqual(['b']);
  });

  it('rejects with the error Telegram reports', async () => {
    const store = createCloudStore(fakeCloudStorage(new Map(), 'STORAGE_KEY_INVALID'));
    await expect(store.keys()).rejects.toThrow('STORAGE_KEY_INVALID');
  });
});
