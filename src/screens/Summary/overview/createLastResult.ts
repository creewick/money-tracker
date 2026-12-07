import { isSameKey } from './isSameKey';

type LastResult<T> = {
  latest: () => T | null;
  isFresh: (key: readonly unknown[]) => boolean;
  keep: (key: readonly unknown[], value: T) => void;
};

export function createLastResult<T>(): LastResult<T> {
  let last: { key: readonly unknown[]; value: T } | null = null;
  return {
    latest: () => last?.value ?? null,
    isFresh: (key) => last !== null && isSameKey(last.key, key),
    keep: (key, value) => {
      last = { key, value };
    },
  };
}
