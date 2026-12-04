import type { ValueCipher } from './ValueCipher';

export type KeyValueStore = {
  get: (keys: readonly string[]) => Promise<Record<string, string>>;
  set: (key: string, value: string) => Promise<void>;
  remove: (keys: readonly string[]) => Promise<void>;
  keys: () => Promise<string[]>;
  cipher?: ValueCipher;
};
