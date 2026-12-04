import type { WebApp } from '@twa-dev/types';
import { getWebApp } from './getWebApp';
import { isInsideTelegram } from './isInsideTelegram';

export function telegramApp(version: string): WebApp | null {
  const app = getWebApp();
  if (app === null || !isInsideTelegram(app)) return null;
  return app.isVersionAtLeast(version) ? app : null;
}
