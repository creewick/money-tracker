import type { KeyValueStore } from './KeyValueStore';

export async function readPartCount(store: KeyValueStore, key: string): Promise<number> {
  const raw = (await store.get([key]))[key];
  const count = Number(raw ?? '0');
  return Number.isInteger(count) && count > 0 ? count : 0;
}
