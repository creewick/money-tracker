import { beforeEach, describe, expect, it } from 'vitest';
import { createLocalStore } from './createLocalStore';

describe('createLocalStore', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('reads back what was written', async () => {
    const store = createLocalStore(localStorage, 'p:');
    await store.set('settings', '{"a":1}');
    expect(await store.get(['settings'])).toEqual({ settings: '{"a":1}' });
  });

  it('leaves missing keys out', async () => {
    const store = createLocalStore(localStorage, 'p:');
    expect(await store.get(['missing'])).toEqual({});
  });

  it('lists and removes only its own keys', async () => {
    localStorage.setItem('other', 'x');
    const store = createLocalStore(localStorage, 'p:');
    await store.set('a', '1');
    await store.set('b', '2');
    await store.remove(['a']);
    expect(await store.keys()).toEqual(['b']);
    expect(localStorage.getItem('other')).toBe('x');
  });
});
