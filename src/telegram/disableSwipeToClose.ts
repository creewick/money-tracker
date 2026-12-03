import type { WebApp } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';

export function disableSwipeToClose(app: WebApp): void {
  if (app.isVersionAtLeast(API_VERSIONS.verticalSwipes)) app.disableVerticalSwipes();
}
