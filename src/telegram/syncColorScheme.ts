import type { WebApp } from '@twa-dev/types';

export function syncColorScheme(app: WebApp): void {
  const apply = (): void => {
    document.documentElement.dataset.theme = app.colorScheme;
  };
  apply();
  app.onEvent('themeChanged', apply);
}
