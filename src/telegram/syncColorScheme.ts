import type { WebApp } from '@twa-dev/types';
import { applyChromeColors } from './applyChromeColors';

export function syncColorScheme(app: WebApp): void {
  const apply = (): void => {
    document.documentElement.dataset.theme = app.colorScheme;
    applyChromeColors(app);
  };
  apply();
  app.onEvent('themeChanged', apply);
}
