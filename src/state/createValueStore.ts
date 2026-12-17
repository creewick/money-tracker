import { notificationBatch } from './notificationBatch';
import type { ValueStore } from './ValueStore';

export function createValueStore<T>(initial: T): ValueStore<T> {
  let value = initial;
  const listeners = new Set<() => void>();
  const set = (next: T): void => {
    value = next;
    notificationBatch.notify(listeners);
  };
  return { get: () => value, set, subscribe: (listener) => subscribeTo(listeners, listener) };
}

function subscribeTo(listeners: Set<() => void>, listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
