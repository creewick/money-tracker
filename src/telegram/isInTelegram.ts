import { getWebApp } from './getWebApp';

export function isInTelegram(): boolean {
  const app = getWebApp();
  return app !== null && app.platform !== 'unknown';
}
