import type { CloudStorage } from '@twa-dev/types';
import { createSerialQueue } from './createSerialQueue';
import { fromCallback } from './fromCallback';
import type { KeyValueStore } from './KeyValueStore';
import { withoutEmptyValues } from './withoutEmptyValues';

export function createCloudStore(cloud: CloudStorage): KeyValueStore {
  const serial = createSerialQueue();
  return {
    get: (keys) => serial(() => cloudGet(cloud, keys)),
    set: (key, value) => serial(() => cloudSet(cloud, key, value)),
    remove: (keys) => serial(() => cloudRemove(cloud, keys)),
    keys: () => serial(() => cloudKeys(cloud)),
  };
}

async function cloudGet(
  cloud: CloudStorage,
  keys: readonly string[],
): Promise<Record<string, string>> {
  const items = await fromCallback<Record<string, string>>('чтение', (done) => {
    cloud.getItems([...keys], done);
  });
  return withoutEmptyValues(items ?? {});
}

async function cloudSet(cloud: CloudStorage, key: string, value: string): Promise<void> {
  await fromCallback<boolean>(`запись «${key}»`, (done) => {
    cloud.setItem(key, value, done);
  });
}

async function cloudRemove(cloud: CloudStorage, keys: readonly string[]): Promise<void> {
  await fromCallback<boolean>('удаление', (done) => {
    cloud.removeItems([...keys], done);
  });
}

async function cloudKeys(cloud: CloudStorage): Promise<string[]> {
  const keys = await fromCallback<string[]>('список ключей', (done) => {
    cloud.getKeys(done);
  });
  return keys ?? [];
}
