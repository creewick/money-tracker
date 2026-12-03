import type { WebApp } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';
import { chromeColor } from './chromeColor';

export function applyChromeColors(app: WebApp): void {
  const color = chromeColor(app);
  app.setHeaderColor(color);
  app.setBackgroundColor(color);
  if (app.isVersionAtLeast(API_VERSIONS.bottomBarColor)) app.setBottomBarColor(color);
}
