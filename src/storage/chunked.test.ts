import { beforeEach, describe, expect, it } from 'vitest';
import { createLocalStore } from './createLocalStore';
import { readChunked } from './readChunked';
import { withLimits } from './withLimits';
import { writeChunked } from './writeChunked';

describe('chunked values', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('splits a long value into parts that fit Telegram limits and reads it back', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    const text = 'x'.repeat(10_000);
    await writeChunked(store, 'big', text);
    expect(await store.keys()).toEqual(expect.arrayContaining(['big', 'big_0', 'big_1', 'big_2']));
    expect(await readChunked(store, 'big')).toBe(text);
  });

  it('removes parts left over from a longer value', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    await writeChunked(store, 'v', 'x'.repeat(9000));
    await writeChunked(store, 'v', 'short');
    expect((await store.keys()).sort()).toEqual(['v', 'v_0']);
    expect(await readChunked(store, 'v')).toBe('short');
  });

  it('returns null for a value never written', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    expect(await readChunked(store, 'missing')).toBeNull();
  });

  it('refuses to glue together a value with a missing part', async () => {
    const store = withLimits(createLocalStore(localStorage, 'p:'));
    await writeChunked(store, 'v', 'x'.repeat(9000));
    await store.remove(['v_1']);
    await expect(readChunked(store, 'v')).rejects.toThrow('Повреждены');
  });
});
