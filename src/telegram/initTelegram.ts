import { applyChromeColors } from './applyChromeColors';
import { disableSwipeToClose } from './disableSwipeToClose';
import { enterFullscreen } from './enterFullscreen';
import { getWebApp } from './getWebApp';

export function initTelegram(): void {
  const app = getWebApp();
  if (app === null) return;
  app.ready();
  app.expand();
  applyChromeColors(app);
  disableSwipeToClose(app);
  enterFullscreen(app);
}
