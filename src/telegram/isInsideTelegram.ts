import type { WebApp } from '@twa-dev/types';

export function isInsideTelegram(app: WebApp): boolean {
  return app.initData !== '';
}
