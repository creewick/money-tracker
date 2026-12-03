import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSerialQueue } from './createSerialQueue';
import { fromCallback } from './fromCallback';

describe('CloudStorage calls', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('fails with a clear message when Telegram never answers', async () => {
    vi.useFakeTimers();
    const pending = fromCallback('запись «k»', () => undefined);
    vi.advanceTimersByTime(15_000);
    await expect(pending).rejects.toThrow('Telegram не ответил на запись «k» за 15 с');
  });

  it('runs one call at a time, in order, and carries on after a failure', async () => {
    const serial = createSerialQueue();
    const order: string[] = [];
    const step =
      (name: string, fail = false) =>
      () =>
        new Promise<void>((resolve, reject) => {
          order.push(`start ${name}`);
          setTimeout(() => {
            order.push(`end ${name}`);
            if (fail) reject(new Error(name));
            else resolve();
          }, 1);
        });
    const results = await Promise.allSettled([
      serial(step('a')),
      serial(step('b', true)),
      serial(step('c')),
    ]);
    expect(order).toEqual(['start a', 'end a', 'start b', 'end b', 'start c', 'end c']);
    expect(results.map((r) => r.status)).toEqual(['fulfilled', 'rejected', 'fulfilled']);
  });
});
