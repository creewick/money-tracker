import type { WebApp } from '@twa-dev/types';

type ChromeColor = Parameters<WebApp['setHeaderColor']>[0];

const LIGHT_FALLBACK: ChromeColor = '#f2f2f7';
const DARK_CHROME: ChromeColor = '#000000';
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export function chromeColor(app: WebApp): ChromeColor {
  if (app.colorScheme === 'dark') return DARK_CHROME;
  const themed: unknown = app.themeParams.secondary_bg_color;
  return typeof themed === 'string' && HEX_COLOR.test(themed)
    ? `#${themed.slice(1)}`
    : LIGHT_FALLBACK;
}
