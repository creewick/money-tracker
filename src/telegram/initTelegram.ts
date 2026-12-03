import { getWebApp } from './getWebApp';

export function initTelegram(): void {
  const app = getWebApp();
  if (app === null) return;
  app.ready();
  app.expand();
}
