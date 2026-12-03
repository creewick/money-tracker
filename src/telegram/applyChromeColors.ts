import type { WebApp } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';
import { CHROME_COLOR } from './chromeColor';

/** Шапка и фон Telegram в цвет приложения: видны, когда полноэкранный режим недоступен */
export function applyChromeColors(app: WebApp): void {
  app.setHeaderColor(CHROME_COLOR);
  app.setBackgroundColor(CHROME_COLOR);
  if (app.isVersionAtLeast(API_VERSIONS.bottomBarColor)) app.setBottomBarColor(CHROME_COLOR);
}
