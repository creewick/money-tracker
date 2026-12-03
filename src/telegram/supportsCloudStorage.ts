import type { WebApp } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';

export function supportsCloudStorage(app: WebApp | null): app is WebApp {
  return (
    app !== null && app.platform !== 'unknown' && app.isVersionAtLeast(API_VERSIONS.cloudStorage)
  );
}
