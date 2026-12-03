import type { WebApp } from '@twa-dev/types';

type ChromeColor = Parameters<WebApp['setHeaderColor']>[0];

const LIGHT_CHROME: ChromeColor = 'secondary_bg_color';
const DARK_CHROME: ChromeColor = '#000000';

export function chromeColor(app: WebApp): ChromeColor {
  return app.colorScheme === 'dark' ? DARK_CHROME : LIGHT_CHROME;
}
