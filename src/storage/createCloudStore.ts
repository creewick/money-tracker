import type { CloudStorage } from '@twa-dev/types';
import { fromCallback } from './fromCallback';
import type { KeyValueStore } from './KeyValueStore';
import { withoutEmptyValues } from './withoutEmptyValues';

export function createCloudStore(cloud: CloudStorage): KeyValueStore {
  return {
    get: (keys) => cloudGet(cloud, keys),
    set: (key, value) => cloudSet(cloud, key, value),
    remove: (keys) => cloudRemove(cloud, keys),
    keys: () => cloudKeys(cloud),
  };
}

async function cloudGet(
  cloud: CloudStorage,
  keys: readonly string[],
): Promise<Record<string, string>> {
  const items = await fromCallback<Record<string, string>>((done) => {
    cloud.getItems([...keys], done);
  });
  return withoutEmptyValues(items ?? {});
}

async function cloudSet(cloud: CloudStorage, key: string, value: string): Promise<void> {
  await fromCallback<boolean>((done) => {
    cloud.setItem(key, value, done);
  });
}

async function cloudRemove(cloud: CloudStorage, keys: readonly string[]): Promise<void> {
  await fromCallback<boolean>((done) => {
    cloud.removeItems([...keys], done);
  });
}

async function cloudKeys(cloud: CloudStorage): Promise<string[]> {
  const keys = await fromCallback<string[]>((done) => {
    cloud.getKeys(done);
  });
  return keys ?? [];
}
