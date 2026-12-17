import { beforeEach, describe, expect, it } from 'vitest';
import * as z from 'zod/mini';
import { createLocalStore } from './createLocalStore';
import type { KeyValueStore } from './KeyValueStore';
import { readParts } from './readParts';
import { readJson } from './readJson';
import { withLimits } from './withLimits';
import { writeChunked } from './writeChunked';

const createTestStore = (): KeyValueStore => withLimits(createLocalStore(localStorage, 'p:'));

function failingAfter(store: KeyValueStore, writes: number): KeyValueStore {
  let left = writes;
  return {
    ...store,
    set: (key, value) => {
      left -= 1;
      return left < 0 ? Promise.reject(new Error('закрыли приложение')) : store.set(key, value);
    },
  };
}

async function readChunked(store: KeyValueStore, key: string): Promise<string | null> {
  return (await readParts(store, key))?.join('') ?? null;
}

describe('chunked values', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('splits a long value into parts that fit Telegram limits and reads it back', async () => {
    const store = createTestStore();
    const text = 'x'.repeat(10_000);
    await writeChunked(store, 'big', text);
    expect((await store.keys()).sort()).toEqual(['big', 'big_a0', 'big_a1', 'big_a2']);
    expect(await readChunked(store, 'big')).toBe(text);
  });

  it('writes every new value next to the old one and then drops the old parts', async () => {
    const store = createTestStore();
    await writeChunked(store, 'v', 'x'.repeat(9000));
    await writeChunked(store, 'v', 'short');
    expect((await store.keys()).sort()).toEqual(['v', 'v_b0']);
    expect(await readChunked(store, 'v')).toBe('short');
    await writeChunked(store, 'v', 'again');
    expect((await store.keys()).sort()).toEqual(['v', 'v_a0']);
  });

  it('keeps the old value whole when a write is cut short', async () => {
    const store = createTestStore();
    const old = 'o'.repeat(9000);
    await writeChunked(store, 'v', old);
    await expect(writeChunked(failingAfter(store, 1), 'v', 'n'.repeat(5000))).rejects.toThrow();
    expect(await readChunked(store, 'v')).toBe(old);
  });

  it('reads values written in the old format', async () => {
    const store = createTestStore();
    await store.set('v', '2');
    await store.set('v_0', 'ab');
    await store.set('v_1', 'cd');
    expect(await readChunked(store, 'v')).toBe('abcd');
    await writeChunked(store, 'v', 'new');
    expect((await store.keys()).sort()).toEqual(['v', 'v_a0']);
  });

  it('never mixes two writes of the same key', async () => {
    const store = createTestStore();
    const first = 'a'.repeat(9000);
    const second = 'b'.repeat(5000);
    await Promise.all([writeChunked(store, 'v', first), writeChunked(store, 'v', second)]);
    expect(await readChunked(store, 'v')).toBe(second);
    expect((await store.keys()).sort()).toEqual(['v', 'v_b0', 'v_b1']);
  });

  it('recovers a value torn by an old interrupted write', async () => {
    const store = createTestStore();
    const value = JSON.stringify({ name: 'x'.repeat(4090) });
    await store.set('v', '3');
    await store.set('v_0', value.slice(0, 4096));
    await store.set('v_1', value.slice(4096));
    await store.set('v_2', '","tail":"left from the previous value"}');
    expect(await readJson(store, 'v', z.object({ name: z.string() }))).toEqual(JSON.parse(value));
  });

  it('returns null for a value never written', async () => {
    expect(await readChunked(createTestStore(), 'missing')).toBeNull();
  });

  it('refuses to glue together a value with a missing part', async () => {
    const store = createTestStore();
    await writeChunked(store, 'v', 'x'.repeat(9000));
    await store.remove(['v_a1']);
    await expect(readChunked(store, 'v')).rejects.toThrow('Повреждены');
  });
});
