import { describe, expect, it, vi } from 'vitest';
import { createValueStore } from './createValueStore';
import { notificationBatch } from './notificationBatch';

describe('notificationBatch', () => {
  it('notifies a listener once after the whole task', async () => {
    const store = createValueStore(0);
    const listener = vi.fn();
    store.subscribe(listener);
    await notificationBatch.run(async () => {
      store.set(1);
      await Promise.resolve();
      store.set(2);
      expect(listener).not.toHaveBeenCalled();
    });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.get()).toBe(2);
  });

  it('releases listeners when the task fails', async () => {
    const store = createValueStore(0);
    const listener = vi.fn();
    store.subscribe(listener);
    const failed = notificationBatch.run(() => {
      store.set(1);
      return Promise.reject(new Error('TEST'));
    });
    await expect(failed).rejects.toThrow('TEST');
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
