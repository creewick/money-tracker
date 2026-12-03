import type { WebApp } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';

/** Свайп вниз по контенту не сворачивает приложение (нужно для листов и прокрутки) */
export function disableSwipeToClose(app: WebApp): void {
  if (app.isVersionAtLeast(API_VERSIONS.verticalSwipes)) app.disableVerticalSwipes();
}
