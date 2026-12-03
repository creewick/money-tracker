import { disableSwipeToClose } from './disableSwipeToClose';
import { enterFullscreen } from './enterFullscreen';
import { getWebApp } from './getWebApp';
import { syncColorScheme } from './syncColorScheme';

export function initTelegram(): void {
  const app = getWebApp();
  if (app === null) return;
  app.ready();
  app.expand();
  syncColorScheme(app);
  disableSwipeToClose(app);
  enterFullscreen(app);
}
