import { getWebApp } from '../telegram/getWebApp';
import { supportsCloudStorage } from '../telegram/supportsCloudStorage';
import { createCloudStore } from './createCloudStore';
import { createLocalStore } from './createLocalStore';
import type { KeyValueStore } from './KeyValueStore';
import { withLimits } from './withLimits';

const LOCAL_PREFIX = 'money-tracker:';

export function createStore(): KeyValueStore {
  const app = getWebApp();
  if (supportsCloudStorage(app)) return withLimits(createCloudStore(app.CloudStorage));
  return withLimits(createLocalStore(window.localStorage, LOCAL_PREFIX));
}
